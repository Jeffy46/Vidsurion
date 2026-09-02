package com.jeffy.backend.service;

import org.springframework.stereotype.Service;

import com.jeffy.backend.dto.SearchResults;
import com.jeffy.backend.model.ShowDetails;

@Service
public class BackendService {
    private final SearchService searchService;
    public BackendService(SearchService searchService){
        this.searchService = searchService;
        System.out.println("backend search made");
    }
    public SearchResults searchMovies(String name){
        return searchService.searchMovies(name);
    }
    public SearchResults searchShows(String name){
        return searchService.searchShows(name);
    }
    public SearchResults getPopularMovies(){
        return searchService.getPopularMovies();
    }
    public SearchResults getPopularShows(){
        return searchService.getPopularShows();
    }
    public ShowDetails getShowDetails(String name){
        return searchService.getShowDetails(name);
    }
}
