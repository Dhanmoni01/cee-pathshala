// src/main/java/com/ceepathshala/api/video/model/Video.java

package com.ceepathshala.api.video.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "videos")
public class Video {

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