package com.ceepathshala.api.batch.repository;

import com.ceepathshala.api.batch.model.Batch;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BatchRepository extends MongoRepository<Batch, String> {
}