package com.jeffy.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.jeffy.backend.dto.MovieResponse;
import com.jeffy.backend.dto.SearchResults;
import com.jeffy.backend.dto.ShowResponse;
import com.jeffy.backend.model.SearchResult;

@Service
public class SearchService {
    RestClient defaultClient = RestClient.create();
    private final String TMDB_READ_KEY;

    public SearchService(@Value("${TMDB.READ.KEY}") String k) {
        TMDB_READ_KEY = k;
    }

    public SearchResults searchMovies(String name, int page) {
        SearchResults movieResults = defaultClient.get()
                .uri("https://api.themoviedb.org/3/search/movie?query=" + name + "&page=" + page)
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(SearchResults.class);
        helper("movie", movieResults.getResults());

        return movieResults;
    }

    public SearchResults searchShows(String name, int page) {
        SearchResults showResults = defaultClient.get()
                .uri("https://api.themoviedb.org/3/search/tv?query=" + name + "&page=" + page)
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(SearchResults.class);
        helper("show", showResults.getResults());
        return showResults;
    }

    public SearchResults getPopularMovies(int page) {
        SearchResults searchResults = defaultClient.get()
                .uri("https://api.themoviedb.org/3/movie/popular?language=en-US" + "&page=" + page)
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(SearchResults.class);
        helper("movie", searchResults.getResults());
        return searchResults;
    }

    public SearchResults getPopularShows(int page) {
        SearchResults searchResults = defaultClient.get()
                .uri("https://api.themoviedb.org/3/tv/popular?language=en-US" + "&page=" + page)
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(SearchResults.class);
        helper("show", searchResults.getResults());
        return searchResults;
    }

    public ShowResponse getShowDetails(String seriesId) {
        ShowResponse showDetails = defaultClient.get()
                .uri("https://api.themoviedb.org/3/tv/" + seriesId
                        + "?language=en-US&append_to_response=credits,videos,recommendations,watch/providers")
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(ShowResponse.class);
        return showDetails;

    }

    public MovieResponse getMovieDetails(String movieId) {
        MovieResponse movieDetails = defaultClient.get()
                .uri("https://api.themoviedb.org/3/movie/" + movieId
                        + "?language=en-US&append_to_response=credits,videos,recommendations,watch/providers")
                .header("accept", "application/json")
                .header("Authorization", "Bearer " + TMDB_READ_KEY)
                .retrieve()
                .body(MovieResponse.class);
        return movieDetails;

    }

    private void helper(String type, List<SearchResult> arr) {
        for (SearchResult result : arr) {
            result.setType(type);
        }
    }
}
