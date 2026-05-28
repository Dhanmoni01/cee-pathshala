// src/main/java/com/ceepathshala/api/user/controller/AdminStudentController.java

package com.ceepathshala.api.user.controller;

import com.ceepathshala.api.auth.dto.CreateStudentRequest;
import com.ceepathshala.api.user.dto.UserResponse;
import com.ceepathshala.api.user.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/students")
public class AdminStudentController {

    private final UserService userService;

    public AdminStudentController(
            UserService userService
    ) {
        this.userService = userService;
    }

    @PostMapping
    public ResponseEntity<UserResponse> createStudent(
            @Valid @RequestBody CreateStudentRequest request
    ) {
        UserResponse response = userService.createStudent(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}