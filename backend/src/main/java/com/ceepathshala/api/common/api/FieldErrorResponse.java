package com.ceepathshala.api.common.api;

public record FieldErrorResponse(
        String field,
        String message
) {
}