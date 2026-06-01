// src/main/java/com/ceepathshala/api/video/repository/VideoRepository.java

package com.ceepathshala.api.video.repository;

import com.ceepathshala.api.video.model.Video;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface VideoRepository extends MongoRepository<Video, String> {

    long countByActiveTrue();

    long countBySubjectIdAndActiveTrue(String subjectId);
}