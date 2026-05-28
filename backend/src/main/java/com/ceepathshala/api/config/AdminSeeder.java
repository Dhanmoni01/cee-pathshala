// src/main/java/com/ceepathshala/api/config/AdminSeeder.java

package com.ceepathshala.api.config;

import com.ceepathshala.api.common.enums.UserRole;
import com.ceepathshala.api.user.model.User;
import com.ceepathshala.api.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class AdminSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AdminSeeder(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        String adminPhone = "9999999999";

        if (userRepository.existsByPhone(adminPhone)) {
            return;
        }

        User admin = new User();
        admin.setName("CEE Pathshala Admin");
        admin.setPhone(adminPhone);
        admin.setEmail("admin@ceepathshala.com");
        admin.setPasswordHash(passwordEncoder.encode("admin123"));
        admin.setRole(UserRole.ADMIN);
        admin.setActive(true);

        userRepository.save(admin);
    }
}