package com.ceepathshala.api.dashboard.dto;

import com.ceepathshala.api.common.enums.ChapterStatus;

public record SubjectProgressItem(
        String subjectId,
        String subjectName,
        int videoProgressPercentage,
        int dppProgressPercentage,
        long completedVideos,
        long totalVideos,
        long completedDpps,
        long totalDpps,
        ChapterStatus status
) {
}