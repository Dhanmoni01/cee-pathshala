// src/main/java/com/ceepathshala/api/dashboard/service/StudentDashboardService.java

package com.ceepathshala.api.dashboard.service;

import com.ceepathshala.api.common.enums.ChapterStatus;
import com.ceepathshala.api.common.enums.ContentType;
import com.ceepathshala.api.common.enums.ErrorCode;
import com.ceepathshala.api.common.enums.Priority;
import com.ceepathshala.api.common.enums.ProgressStatus;
import com.ceepathshala.api.common.enums.UserRole;
import com.ceepathshala.api.common.exception.ApiException;
import com.ceepathshala.api.dashboard.dto.DashboardStudentInfo;
import com.ceepathshala.api.dashboard.dto.RecommendationItem;
import com.ceepathshala.api.dashboard.dto.StudentDashboardResponse;
import com.ceepathshala.api.dashboard.dto.StudentProgressSummary;
import com.ceepathshala.api.dashboard.dto.SubjectProgressItem;
import com.ceepathshala.api.dpp.repository.DppRepository;
import com.ceepathshala.api.note.repository.NoteRepository;
import com.ceepathshala.api.progress.repository.ContentProgressRepository;
import com.ceepathshala.api.subject.model.Subject;
import com.ceepathshala.api.subject.repository.SubjectRepository;
import com.ceepathshala.api.user.model.User;
import com.ceepathshala.api.user.repository.UserRepository;
import com.ceepathshala.api.video.repository.VideoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Service
public class StudentDashboardService {

    private final UserRepository userRepository;
    private final SubjectRepository subjectRepository;
    private final VideoRepository videoRepository;
    private final DppRepository dppRepository;
    private final NoteRepository noteRepository;
    private final ContentProgressRepository contentProgressRepository;

    public StudentDashboardService(
            UserRepository userRepository,
            SubjectRepository subjectRepository,
            VideoRepository videoRepository,
            DppRepository dppRepository,
            NoteRepository noteRepository,
            ContentProgressRepository contentProgressRepository
    ) {
        this.userRepository = userRepository;
        this.subjectRepository = subjectRepository;
        this.videoRepository = videoRepository;
        this.dppRepository = dppRepository;
        this.noteRepository = noteRepository;
        this.contentProgressRepository = contentProgressRepository;
    }

    public StudentDashboardResponse getMyDashboard() {
        User student = getLoggedInStudent();

        long totalVideos = videoRepository.countByActiveTrue();
        long completedVideos = contentProgressRepository.countByStudentIdAndContentTypeAndStatus(
                student.getId(),
                ContentType.VIDEO,
                ProgressStatus.COMPLETED
        );
        long openedVideos = contentProgressRepository.countByStudentIdAndContentTypeAndStatus(
                student.getId(),
                ContentType.VIDEO,
                ProgressStatus.OPENED
        );

        long totalDpps = dppRepository.countByActiveTrue();
        long completedDpps = contentProgressRepository.countByStudentIdAndContentTypeAndStatus(
                student.getId(),
                ContentType.DPP,
                ProgressStatus.COMPLETED
        );
        long openedDpps = contentProgressRepository.countByStudentIdAndContentTypeAndStatus(
                student.getId(),
                ContentType.DPP,
                ProgressStatus.OPENED
        );

        long totalNotes = noteRepository.countByActiveTrue();
        long openedNotes = contentProgressRepository.countByStudentIdAndContentTypeAndStatusIn(
                student.getId(),
                ContentType.NOTE,
                List.of(ProgressStatus.OPENED, ProgressStatus.COMPLETED)
        );

        long pendingVideos = Math.max(totalVideos - completedVideos, 0);
        long pendingDpps = Math.max(totalDpps - completedDpps, 0);

        int videoProgressPercentage = calculatePercentage(completedVideos, totalVideos);
        int dppProgressPercentage = calculatePercentage(completedDpps, totalDpps);
        int overallProgressPercentage = calculateOverallProgress(
                videoProgressPercentage,
                dppProgressPercentage,
                totalVideos,
                totalDpps
        );

        List<SubjectProgressItem> subjectProgress = buildSubjectProgress(student.getId());

        StudentDashboardResponse response = new StudentDashboardResponse(
                new DashboardStudentInfo(
                        student.getId(),
                        student.getName(),
                        student.getPhone(),
                        student.getBatchId(),
                        student.getBatchName()
                ),
                new StudentProgressSummary(
                        overallProgressPercentage,
                        videoProgressPercentage,
                        dppProgressPercentage,
                        totalVideos,
                        completedVideos,
                        openedVideos,
                        pendingVideos,
                        totalDpps,
                        completedDpps,
                        openedDpps,
                        pendingDpps,
                        totalNotes,
                        openedNotes,
                        resolveLastActiveAt(student)
                ),
                subjectProgress,
                buildRecommendations(pendingVideos, pendingDpps, overallProgressPercentage)
        );

        return response;
    }

    private User getLoggedInStudent() {
        String phone = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();

        User user = userRepository.findByPhone(phone)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.UNAUTHORIZED,
                        ErrorCode.AUTH_UNAUTHORIZED,
                        "Missing or invalid authentication token"
                ));

        if (user.getRole() != UserRole.STUDENT) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    ErrorCode.ACCESS_DENIED,
                    "Only students can access student dashboard"
            );
        }

        if (!user.isActive()) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    ErrorCode.AUTH_ACCOUNT_INACTIVE,
                    "Account is inactive. Please contact admin."
            );
        }

        return user;
    }

    private List<SubjectProgressItem> buildSubjectProgress(String studentId) {
        List<Subject> subjects = subjectRepository.findByActiveTrueOrderByDisplayOrderAsc();

        return subjects.stream()
                .map(subject -> {
                    long totalVideos = videoRepository.countBySubjectIdAndActiveTrue(subject.getId());
                    long completedVideos = contentProgressRepository.countByStudentIdAndContentTypeAndSubjectIdAndStatus(
                            studentId,
                            ContentType.VIDEO,
                            subject.getId(),
                            ProgressStatus.COMPLETED
                    );

                    long totalDpps = dppRepository.countBySubjectIdAndActiveTrue(subject.getId());
                    long completedDpps = contentProgressRepository.countByStudentIdAndContentTypeAndSubjectIdAndStatus(
                            studentId,
                            ContentType.DPP,
                            subject.getId(),
                            ProgressStatus.COMPLETED
                    );

                    int videoProgressPercentage = calculatePercentage(completedVideos, totalVideos);
                    int dppProgressPercentage = calculatePercentage(completedDpps, totalDpps);

                    ChapterStatus status = resolveSubjectStatus(
                            totalVideos,
                            completedVideos,
                            totalDpps,
                            completedDpps
                    );

                    return new SubjectProgressItem(
                            subject.getId(),
                            subject.getName(),
                            videoProgressPercentage,
                            dppProgressPercentage,
                            completedVideos,
                            totalVideos,
                            completedDpps,
                            totalDpps,
                            status
                    );
                })
                .toList();
    }

    private List<RecommendationItem> buildRecommendations(
            long pendingVideos,
            long pendingDpps,
            int overallProgressPercentage
    ) {
        List<RecommendationItem> recommendations = new ArrayList<>();

        if (pendingDpps > 0) {
            recommendations.add(new RecommendationItem(
                    "PENDING_DPP",
                    "Complete pending DPPs",
                    "You have " + pendingDpps + " pending DPPs. Try to complete them regularly.",
                    pendingDpps >= 5 ? Priority.HIGH : Priority.MEDIUM
            ));
        }

        if (pendingVideos > 0) {
            recommendations.add(new RecommendationItem(
                    "PENDING_VIDEO",
                    "Continue pending videos",
                    "You have " + pendingVideos + " pending videos. Resume learning from your latest chapter.",
                    pendingVideos >= 5 ? Priority.MEDIUM : Priority.LOW
            ));
        }

        if (overallProgressPercentage < 30) {
            recommendations.add(new RecommendationItem(
                    "LOW_PROGRESS",
                    "Improve study consistency",
                    "Your overall progress is low. Try to complete at least one video or DPP today.",
                    Priority.HIGH
            ));
        }

        if (recommendations.isEmpty()) {
            recommendations.add(new RecommendationItem(
                    "GOOD_PROGRESS",
                    "Great progress",
                    "You are doing well. Keep revising and practicing daily.",
                    Priority.LOW
            ));
        }

        return recommendations;
    }

    private ChapterStatus resolveSubjectStatus(
            long totalVideos,
            long completedVideos,
            long totalDpps,
            long completedDpps
    ) {
        long totalItems = totalVideos + totalDpps;
        long completedItems = completedVideos + completedDpps;

        if (totalItems == 0 || completedItems == 0) {
            return ChapterStatus.NOT_STARTED;
        }

        if (completedItems >= totalItems) {
            return ChapterStatus.COMPLETED;
        }

        return ChapterStatus.IN_PROGRESS;
    }

    private int calculatePercentage(long completed, long total) {
        if (total <= 0) {
            return 0;
        }

        return (int) Math.round((completed * 100.0) / total);
    }

    private int calculateOverallProgress(
            int videoProgressPercentage,
            int dppProgressPercentage,
            long totalVideos,
            long totalDpps
    ) {
        if (totalVideos <= 0 && totalDpps <= 0) {
            return 0;
        }

        if (totalVideos <= 0) {
            return dppProgressPercentage;
        }

        if (totalDpps <= 0) {
            return videoProgressPercentage;
        }

        return Math.round((videoProgressPercentage + dppProgressPercentage) / 2.0f);
    }

    private Instant resolveLastActiveAt(User student) {
        if (student.getLastActiveAt() != null) {
            return student.getLastActiveAt();
        }

        return contentProgressRepository.findTopByStudentIdOrderByUpdatedAtDesc(student.getId())
                .map(progress -> progress.getUpdatedAt())
                .orElse(null);
    }
}