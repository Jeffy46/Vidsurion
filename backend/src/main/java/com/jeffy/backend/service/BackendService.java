package com.jeffy.backend.service;

import org.springframework.stereotype.Service;

import com.jeffy.backend.dto.SearchResults;

@Service
public class BackendService {
    private final SearchService searchService;
    public BackendService(SearchService searchService){
        this.searchService = searchService;
        System.out.println("backend search made");
    }
    public SearchResults searchByName(String name){
        return searchService.searchByName(name);
    }
    public SearchResults getPopularMovies(){
        return searchService.getPopularMovies();
    }
    public SearchResults getPopularShows(){
        return searchService.getPopularShows();
    }
}
