// src/main/java/com/ceepathshala/api/subject/repository/SubjectRepository.java

package com.ceepathshala.api.subject.repository;

import com.ceepathshala.api.subject.model.Subject;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface SubjectRepository extends MongoRepository<Subject, String> {

    List<Subject> findByActiveTrueOrderByDisplayOrderAsc();
}