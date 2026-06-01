package com.ceepathshala.api.dashboard.dto;

import com.ceepathshala.api.common.enums.Priority;

public record RecommendationItem(
        String type,
        String title,
        String message,
        Priority priority
) {
}