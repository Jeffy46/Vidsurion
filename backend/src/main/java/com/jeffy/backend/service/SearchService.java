package com.jeffy.backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.jeffy.backend.dto.SearchResults;

@Service
public class SearchService {
    RestClient defaultClient = RestClient.create();
    private final String TMDB_READ_KEY;

    public SearchService(@Value("${TMDB.READ.KEY}")String k){
        TMDB_READ_KEY = k;
    }
    public SearchResults searchByName(String name){
        SearchResults searchResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/search/movie?query=" + name)
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        return searchResults;
    }
    public SearchResults getPopularMovies(){
        SearchResults searchResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/movie/popular")
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        return searchResults;
    }
    public SearchResults getPopularShows(){
        SearchResults searchResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/tv/popular")
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        return searchResults;
    }
}
