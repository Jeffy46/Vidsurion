package com.jeffy.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import com.jeffy.backend.dto.SearchResults;
import com.jeffy.backend.model.SearchResult;
import com.jeffy.backend.model.ShowDetails;

@Service
public class SearchService {
    RestClient defaultClient = RestClient.create();
    private final String TMDB_READ_KEY;

    public SearchService(@Value("${TMDB.READ.KEY}")String k){
        TMDB_READ_KEY = k;
    }
    public SearchResults searchMovies(String name){
        SearchResults movieResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/search/movie?query=" + name)
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        helper("movie", movieResults.getResults());
        
        return movieResults;
    }
    public SearchResults searchShows(String name){
        SearchResults showResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/search/tv?query=" + name)
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        helper("show", showResults.getResults());
        return showResults;
    }
    public SearchResults getPopularMovies(){
        SearchResults searchResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/movie/popular")
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class); 
        helper("movie", searchResults.getResults());
        return searchResults;
    }
    public SearchResults getPopularShows(){
        SearchResults searchResults = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/tv/popular")
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(SearchResults.class);
        helper("show", searchResults.getResults());
        return searchResults;
    }
    public ShowDetails getShowDetails(String seriesId){
        ShowDetails showDetails = defaultClient.get()
                                    .uri("https://api.themoviedb.org/3/tv/" + seriesId)
                                    .header("accept", "application/json")
                                    .header("Authorization", "Bearer " + TMDB_READ_KEY)
                                    .retrieve()
                                    .body(ShowDetails.class);
        return showDetails;
        
    }
    private void helper(String type, List<SearchResult> arr){
        for(SearchResult result: arr){
            result.setType(type);
        }
    }
}
