package com.jeffy.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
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