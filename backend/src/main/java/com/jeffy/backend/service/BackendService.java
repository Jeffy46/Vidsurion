package com.jeffy.backend.service;

import org.springframework.stereotype.Service;

import com.jeffy.backend.dto.MovieResponse;
import com.jeffy.backend.dto.SearchResults;
import com.jeffy.backend.dto.ShowResponse;

@Service
public class BackendService {
    private final SearchService searchService;

    public BackendService(SearchService searchService) {
        this.searchService = searchService;
        System.out.println("backend search made");
    }

    public SearchResults searchMovies(String name, int page) {
        return searchService.searchMovies(name, page);
    }

    public SearchResults searchShows(String name, int page) {
        return searchService.searchShows(name, page);
    }

    public SearchResults getPopularMovies(int page) {
        return searchService.getPopularMovies(page);
    }

    public SearchResults getPopularShows(int page) {
        return searchService.getPopularShows(page);
    }

    public ShowResponse getShowDetails(String id) {
        return searchService.getShowDetails(id);
    }

    public MovieResponse getMovieDetails(String id) {
        return searchService.getMovieDetails(id);
    }
}
