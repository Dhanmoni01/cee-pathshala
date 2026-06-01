// src/main/java/com/ceepathshala/api/dpp/repository/DppRepository.java

package com.ceepathshala.api.dpp.repository;

import com.ceepathshala.api.dpp.model.Dpp;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface DppRepository extends MongoRepository<Dpp, String> {

    long countByActiveTrue();

    long countBySubjectIdAndActiveTrue(String subjectId);
}