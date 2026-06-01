package com.ceepathshala.api.dashboard.dto;

public record DashboardStudentInfo(
        String id,
        String name,
        String phone,
        String batchId,
        String batchName
) {
}