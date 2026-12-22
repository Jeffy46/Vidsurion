package com.jeffy.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.tmdb.SearchResult;
import com.jeffy.backend.service.TmdbService;

@RestController
public class TmdbController {

    private final TmdbService tmdbService;

    public TmdbController(TmdbService tmdbService) {
        this.tmdbService = tmdbService;
    }

    // Searches both movies and TV shows sorted by popularity.
    @GetMapping("/query/{query}/{page}")
    public List<SearchResult> getSearchResults(@PathVariable("query") String query, @PathVariable("page") int page) {
        return tmdbService.getSearchResults(query, page);
    }

    // Returns an interleaved feed of popular movies and TV shows.
    @GetMapping("/popular/{page}")
    public List<SearchResult> getPopularResults(@PathVariable("page") int page) {
        return tmdbService.getPopularResults(page);
    }

    // Returns a page of popular TV shows.
    @GetMapping("/show/{page}")
    public List<SearchResult> getPopularShows(@PathVariable("page") int page) {
        return tmdbService.getPopularShows(page);
    }

    // Returns a page of popular movies.
    @GetMapping("/movie/{page}")
    public List<SearchResult> getPopularMovies(@PathVariable("page") int page) {
        return tmdbService.getPopularMovies(page);
    }

    // Returns full details for a single TV show.
    @GetMapping("/fetch/show/{id}")
    public ShowResponse getShowDetails(@PathVariable("id") String id) {
        return tmdbService.getShowDetails(id);
    }

    // Returns full details for a single movie.
    @GetMapping("/fetch/movie/{id}")
    public MovieResponse getMovieDetails(@PathVariable("id") String id) {
        return tmdbService.getMovieDetails(id);
    }
}
