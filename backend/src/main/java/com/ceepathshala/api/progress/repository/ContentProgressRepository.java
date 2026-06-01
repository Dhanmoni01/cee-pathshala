// src/main/java/com/ceepathshala/api/progress/repository/ContentProgressRepository.java

package com.ceepathshala.api.progress.repository;

import com.ceepathshala.api.common.enums.ContentType;
import com.ceepathshala.api.common.enums.ProgressStatus;
import com.ceepathshala.api.progress.model.ContentProgress;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.Collection;
import java.util.Optional;

public interface ContentProgressRepository extends MongoRepository<ContentProgress, String> {

    long countByStudentIdAndContentTypeAndStatus(
            String studentId,
            ContentType contentType,
            ProgressStatus status
    );

    long countByStudentIdAndContentTypeAndStatusIn(
            String studentId,
            ContentType contentType,
            Collection<ProgressStatus> statuses
    );

    long countByStudentIdAndContentTypeAndSubjectIdAndStatus(
            String studentId,
            ContentType contentType,
            String subjectId,
            ProgressStatus status
    );

    Optional<ContentProgress> findTopByStudentIdOrderByUpdatedAtDesc(String studentId);
}