// src/main/java/com/ceepathshala/api/dashboard/controller/StudentDashboardController.java

package com.ceepathshala.api.dashboard.controller;

import com.ceepathshala.api.dashboard.dto.StudentDashboardResponse;
import com.ceepathshala.api.dashboard.service.StudentDashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard/student")
public class StudentDashboardController {

    private final StudentDashboardService studentDashboardService;

    public StudentDashboardController(
            StudentDashboardService studentDashboardService
    ) {
        this.studentDashboardService = studentDashboardService;
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<StudentDashboardResponse> getMyDashboard() {
        return ResponseEntity.ok(studentDashboardService.getMyDashboard());
    }
}