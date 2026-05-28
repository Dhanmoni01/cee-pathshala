// src/main/java/com/ceepathshala/api/auth/dto/LoggedInUserResponse.java

package com.ceepathshala.api.auth.dto;

import com.ceepathshala.api.common.enums.UserRole;

public record LoggedInUserResponse(
        String id,
        String name,
        String phone,
        String email,
        UserRole role,
        String batchId,
        String batchName
) {
}