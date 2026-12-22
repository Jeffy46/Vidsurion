package com.jeffy.backend.dto.tmdb;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.jeffy.backend.model.tmdb.RecommendedShow;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class RecommendationsResponse {

    private List<RecommendedShow> results;

    public List<RecommendedShow> getResults() {
        return results;
    }

    public void setResults(List<RecommendedShow> results) {
        this.results = results;
    }
}
