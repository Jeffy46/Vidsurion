package com.jeffy.backend.dto.tmdb;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.jeffy.backend.model.tmdb.RecommendedMovie;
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
