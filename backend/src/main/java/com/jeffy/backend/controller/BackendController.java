package com.jeffy.backend.controller;

import java.util.ArrayList;
import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import com.jeffy.backend.dto.MovieResponse;
import com.jeffy.backend.dto.ShowResponse;
import com.jeffy.backend.model.SearchResult;
import com.jeffy.backend.service.BackendService;

@RestController
@CrossOrigin("*")
public class BackendController {
    private final BackendService backendService;

    public BackendController(BackendService backendService) {
        this.backendService = backendService;
        System.out.println("controler made");
    }

    @GetMapping("/query/{query}/{page}")
    public List<SearchResult> getSearchResults(@PathVariable("query") String query, @PathVariable("page") int page) {
        List<SearchResult> shows = backendService.searchShows(query, page).getResults();
        List<SearchResult> movies = backendService.searchMovies(query, page).getResults();
        List<SearchResult> res = new ArrayList<>();
        int i = 0;
        int j = 0;
        while (i < movies.size() && j < shows.size()) {
            SearchResult movie = movies.get(i);
            SearchResult show = shows.get(j);
            if (movie.getPopularity() >= show.getPopularity()) {
                res.add(movie);
                i += 1;
            } else {
                res.add(show);
                j += 1;
            }
        }
        while (i < movies.size()) {
            res.add(movies.get(i));
            i += 1;
        }
        while (j < shows.size()) {
            res.add(shows.get(j));
            j += 1;
        }
        return res;
    }

    @GetMapping("/popular/{page}")
    public List<SearchResult> getPopularResults(@PathVariable("page") int page) {
        List<SearchResult> movies = backendService.getPopularMovies(page).getResults();
        List<SearchResult> shows = backendService.getPopularShows(page).getResults();
        List<SearchResult> res = new ArrayList<>();

        int max = Math.max(movies.size(), shows.size());
        for (int i = 0; i < max; i++) {
            if (i < movies.size())
                res.add(movies.get(i));
            if (i < shows.size())
                res.add(shows.get(i));
        }
        return res;
    }

    @GetMapping("/show/{page}")
    public List<SearchResult> getPopularShows(@PathVariable("page") int page) {
        return backendService.getPopularShows(page).getResults();
    }

    @GetMapping("/movie/{page}")
    public List<SearchResult> getPopularMovies(@PathVariable("page") int page) {
        return backendService.getPopularMovies(page).getResults();
    }

    @GetMapping("/fetch/show/{id}")
    public ShowResponse getShowDetails(@PathVariable String id) {
        return backendService.getShowDetails(id);
    }

    @GetMapping("/fetch/movie/{id}")
    public MovieResponse getMovieDetails(@PathVariable String id) {
        return backendService.getMovieDetails(id);
    }
}
