package com.jeffy.backend.dto.tmdb;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.jeffy.backend.model.tmdb.SearchResult;

public class SearchResults {
    @JsonProperty("page")
    private int page;
    @JsonProperty("results")
    private List<SearchResult> results;
    @JsonProperty("total_pages")
    private int total_pages;
    @JsonProperty("total_results")
    private int total_results;
    public SearchResults(){

    }
    public int getPage() {
        return page;
    }
    public void setPage(int page) {
        this.page = page;
    }
    public List<SearchResult> getResults() {
        return results;
    }
    public void setResults(List<SearchResult> results) {
        this.results = results;
    }
    public int getTotal_pages() {
        return total_pages;
    }
    public void setTotal_pages(int total_pages) {
        this.total_pages = total_pages;
    }
    public int getTotal_results() {
        return total_results;
    }
    public void setTotal_results(int total_results) {
        this.total_results = total_results;
    }
}
