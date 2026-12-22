package com.jeffy.backend.dto.tmdb;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.jeffy.backend.model.tmdb.CountryWatchProviders;
import java.util.Map;

@JsonIgnoreProperties(ignoreUnknown = true)
public class WatchProvidersResponse {

    private Map<String, CountryWatchProviders> results;

    public Map<String, CountryWatchProviders> getResults() {
        return results;
    }

    public void setResults(Map<String, CountryWatchProviders> results) {
        this.results = results;
    }
}
