// src/main/java/com/ceepathshala/api/auth/service/AuthService.java

package com.ceepathshala.api.auth.service;

import com.ceepathshala.api.auth.dto.LoggedInUserResponse;
import com.ceepathshala.api.auth.dto.LoginRequest;
import com.ceepathshala.api.auth.dto.LoginResponse;
import com.ceepathshala.api.common.enums.ErrorCode;
import com.ceepathshala.api.common.exception.ApiException;
import com.ceepathshala.api.security.JwtService;
import com.ceepathshala.api.user.model.User;
import com.ceepathshala.api.user.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import java.time.Instant;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final UserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(
            AuthenticationManager authenticationManager,
            UserRepository userRepository,
            JwtService jwtService
    ) {
        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.phone(),
                        request.password()
                )
        );

        User user = userRepository.findByPhone(request.phone())
                .orElseThrow(() -> new ApiException(
                        HttpStatus.UNAUTHORIZED,
                        ErrorCode.AUTH_INVALID_CREDENTIALS,
                        "Invalid phone or password"
                ));

        if (!user.isActive()) {
            throw new ApiException(
                    HttpStatus.FORBIDDEN,
                    ErrorCode.AUTH_ACCOUNT_INACTIVE,
                    "Account is inactive. Please contact admin."
            );
        }

        user.setLastActiveAt(Instant.now());
        userRepository.save(user);

        String token = jwtService.generateToken(user);

        LoggedInUserResponse loggedInUser = new LoggedInUserResponse(
                user.getId(),
                user.getName(),
                user.getPhone(),
                user.getEmail(),
                user.getRole(),
                user.getBatchId(),
                user.getBatchName()
        );

        return new LoginResponse(
                token,
                "Bearer",
                jwtService.getExpirationSeconds(),
                loggedInUser
        );
    }
}