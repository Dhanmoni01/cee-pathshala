// src/main/java/com/ceepathshala/api/user/service/UserService.java

package com.ceepathshala.api.user.service;

import com.ceepathshala.api.batch.model.Batch;
import com.ceepathshala.api.batch.repository.BatchRepository;
import com.ceepathshala.api.common.enums.ErrorCode;
import com.ceepathshala.api.common.enums.UserRole;
import com.ceepathshala.api.common.exception.ApiException;
import com.ceepathshala.api.auth.dto.CreateStudentRequest;
import com.ceepathshala.api.user.dto.UserResponse;
import com.ceepathshala.api.user.model.User;
import com.ceepathshala.api.user.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final BatchRepository batchRepository;
    private final PasswordEncoder passwordEncoder;

    public UserService(
            UserRepository userRepository,
            BatchRepository batchRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.batchRepository = batchRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public UserResponse createStudent(CreateStudentRequest request) {
        String normalizedPhone = normalizePhone(request.phone());
        String normalizedEmail = normalizeEmail(request.email());

        if (userRepository.existsByPhone(normalizedPhone)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    ErrorCode.USER_PHONE_ALREADY_EXISTS,
                    "Phone number already registered"
            );
        }

        if (StringUtils.hasText(normalizedEmail)
                && userRepository.existsByEmailIgnoreCase(normalizedEmail)) {
            throw new ApiException(
                    HttpStatus.CONFLICT,
                    ErrorCode.USER_EMAIL_ALREADY_EXISTS,
                    "Email already registered"
            );
        }

        Batch batch = batchRepository.findById(request.batchId())
                .filter(Batch::isActive)
                .orElseThrow(() -> new ApiException(
                        HttpStatus.NOT_FOUND,
                        ErrorCode.BATCH_NOT_FOUND,
                        "Batch not found"
                ));

        User user = new User();
        user.setName(request.name().trim());
        user.setPhone(normalizedPhone);
        user.setEmail(normalizedEmail);
        user.setPasswordHash(passwordEncoder.encode(request.password()));
        user.setRole(UserRole.STUDENT);
        user.setBatchId(batch.getId());
        user.setBatchName(batch.getName());
        user.setActive(true);

        User savedUser = userRepository.save(user);

        return mapToUserResponse(savedUser);
    }

    private UserResponse mapToUserResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getName(),
                user.getPhone(),
                user.getEmail(),
                user.getRole(),
                user.getBatchId(),
                user.getBatchName(),
                user.isActive(),
                user.getCreatedAt()
        );
    }

    private String normalizePhone(String phone) {
        return phone == null ? null : phone.trim();
    }

    private String normalizeEmail(String email) {
        if (!StringUtils.hasText(email)) {
            return null;
        }

        return email.trim().toLowerCase();
    }
}