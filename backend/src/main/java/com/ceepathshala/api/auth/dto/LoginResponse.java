package com.ceepathshala.api.auth.dto;

public record LoginResponse(
        String token,
        String tokenType,
        long expiresInSeconds,
        LoggedInUserResponse user
) {
}