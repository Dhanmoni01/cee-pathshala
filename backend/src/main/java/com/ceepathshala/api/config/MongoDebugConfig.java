package com.ceepathshala.api.config;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.Environment;
import org.springframework.data.mongodb.core.MongoTemplate;

@Configuration
public class MongoDebugConfig {

    @Bean
    CommandLineRunner mongoDebugRunner(
            MongoTemplate mongoTemplate,
            Environment environment
    ) {
        return args -> {
            System.out.println("=================================");
            System.out.println("Active profiles: " + String.join(", ", environment.getActiveProfiles()));
            System.out.println("Mongo URI property: " + environment.getProperty("spring.data.mongodb.uri"));
            System.out.println("Mongo database property: " + environment.getProperty("spring.data.mongodb.database"));
            System.out.println("MongoDB database used: " + mongoTemplate.getDb().getName());
            System.out.println("=================================");
        };
    }
}