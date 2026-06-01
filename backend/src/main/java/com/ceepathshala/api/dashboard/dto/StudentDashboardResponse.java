package com.ceepathshala.api.dashboard.dto;

import java.util.List;

public record StudentDashboardResponse(
        DashboardStudentInfo student,
        StudentProgressSummary summary,
        List<SubjectProgressItem> subjectProgress,
        List<RecommendationItem> recommendations
) {
}