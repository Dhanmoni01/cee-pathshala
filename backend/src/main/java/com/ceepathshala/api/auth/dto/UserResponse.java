// src/main/java/com/ceepathshala/api/user/dto/UserResponse.java

package com.ceepathshala.api.user.dto;

import com.ceepathshala.api.common.enums.UserRole;

import java.time.Instant;

public record UserResponse(
        String id,
        String name,
        String phone,
        String email,
        UserRole role,
        String batchId,
        String batchName,
        boolean isActive,
        Instant createdAt
) {
}