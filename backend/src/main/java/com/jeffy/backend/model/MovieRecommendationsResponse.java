package com.jeffy.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class MovieRecommendationsResponse {

    private List<RecommendedMovie> results;

    public List<RecommendedMovie> getResults() {
        return results;
    }

    public void setResults(List<RecommendedMovie> results) {
        this.results = results;
    }
}