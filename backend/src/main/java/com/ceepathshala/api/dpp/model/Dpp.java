// src/main/java/com/ceepathshala/api/dpp/model/Dpp.java

package com.ceepathshala.api.dpp.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "dpps")
public class Dpp {

    @Id
    private String id;

    private String subjectId;
    private String chapterId;
    private String title;
    private boolean active = true;

    public String getId() {
        return id;
    }

    public String getSubjectId() {
        return subjectId;
    }

    public String getChapterId() {
        return chapterId;
    }

    public String getTitle() {
        return title;
    }

    public boolean isActive() {
        return active;
    }
}