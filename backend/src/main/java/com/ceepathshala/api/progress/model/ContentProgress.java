// src/main/java/com/ceepathshala/api/progress/model/ContentProgress.java

package com.ceepathshala.api.progress.model;

import com.ceepathshala.api.common.enums.ContentType;
import com.ceepathshala.api.common.enums.ProgressStatus;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "content_progress")
@CompoundIndex(
        name = "student_content_unique_idx",
        def = "{'studentId': 1, 'contentType': 1, 'contentId': 1}",
        unique = true
)
public class ContentProgress {

    @Id
    private String id;

    private String studentId;
    private String subjectId;
    private String chapterId;
    private String contentId;

    private ContentType contentType;
    private ProgressStatus status = ProgressStatus.NOT_STARTED;

    private Instant openedAt;
    private Instant lastOpenedAt;
    private Instant completedAt;

    private int openCount = 0;

    @CreatedDate
    private Instant createdAt;

    @LastModifiedDate
    private Instant updatedAt;

    public String getId() {
        return id;
    }

    public String getStudentId() {
        return studentId;
    }

    public String getSubjectId() {
        return subjectId;
    }

    public String getChapterId() {
        return chapterId;
    }

    public String getContentId() {
        return contentId;
    }

    public ContentType getContentType() {
        return contentType;
    }

    public ProgressStatus getStatus() {
        return status;
    }

    public Instant getOpenedAt() {
        return openedAt;
    }

    public Instant getLastOpenedAt() {
        return lastOpenedAt;
    }

    public Instant getCompletedAt() {
        return completedAt;
    }

    public int getOpenCount() {
        return openCount;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}