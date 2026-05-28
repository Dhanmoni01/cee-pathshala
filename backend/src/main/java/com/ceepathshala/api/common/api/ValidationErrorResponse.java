package com.ceepathshala.api.common.api;

import java.time.Instant;
import java.util.List;

public record ValidationErrorResponse(
        Instant timestamp,
        int status,
        String error,
        String message,
        String path,
        String errorCode,
        List<FieldErrorResponse> fieldErrors
) {
}