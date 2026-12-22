package com.jeffy.backend.dto.tmdb;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.jeffy.backend.model.tmdb.Video;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class VideoResponse {

    private List<Video> results;

    public List<Video> getResults() {
        return results;
    }

    public void setResults(List<Video> results) {
        this.results = results;
    }
}
