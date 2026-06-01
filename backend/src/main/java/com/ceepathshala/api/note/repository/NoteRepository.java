// src/main/java/com/ceepathshala/api/note/repository/NoteRepository.java

package com.ceepathshala.api.note.repository;

import com.ceepathshala.api.note.model.Note;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface NoteRepository extends MongoRepository<Note, String> {

    long countByActiveTrue();
}