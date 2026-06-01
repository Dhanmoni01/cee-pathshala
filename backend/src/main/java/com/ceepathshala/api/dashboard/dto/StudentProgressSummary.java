package com.ceepathshala.api.dashboard.dto;

import java.time.Instant;

public record StudentProgressSummary(
        int overallProgressPercentage,
        int videoProgressPercentage,
        int dppProgressPercentage,
        long totalVideos,
        long completedVideos,
        long openedVideos,
        long pendingVideos,
        long totalDpps,
        long completedDpps,
        long openedDpps,
        long pendingDpps,
        long totalNotes,
        long openedNotes,
        Instant lastActiveAt
) {
}