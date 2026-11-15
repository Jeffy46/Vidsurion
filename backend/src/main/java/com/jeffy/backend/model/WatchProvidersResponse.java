package com.jeffy.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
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