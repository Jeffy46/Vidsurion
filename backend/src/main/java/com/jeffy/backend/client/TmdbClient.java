package com.jeffy.backend.client;

import java.net.URI;
import java.util.List;
import java.util.function.Function;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriBuilder;

import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.SearchResults;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.tmdb.SearchResult;

@Component
public class TmdbClient {

    private static final String TMDB_BASE_URL = "https://api.themoviedb.org/3";
    private static final String APPEND_TO_RESPONSE = "credits,videos,recommendations,watch/providers";

    private final RestClient restClient;

    public TmdbClient(@Value("${TMDB.READ.KEY:}") String tmdbReadKey) {
        this.restClient = RestClient.builder()
                .baseUrl(TMDB_BASE_URL)
                .defaultHeader(HttpHeaders.ACCEPT, MediaType.APPLICATION_JSON_VALUE)
                .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + tmdbReadKey)
                .build();
    }

    // Searches TMDB for movies matching the query on the requested page.
    public SearchResults searchMovies(String query, int page) {
        return fetchSearchResults(uri -> uri
                .path("/search/movie")
                .queryParam("query", query)
                .queryParam("page", page)
                .build(), "movie");
    }

    // Searches TMDB for TV shows matching the query on the requested page.
    public SearchResults searchShows(String query, int page) {
        return fetchSearchResults(uri -> uri
                .path("/search/tv")
                .queryParam("query", query)
                .queryParam("page", page)
                .build(), "show");
    }

    // Fetches a page of popular movies from TMDB.
    public SearchResults getPopularMovies(int page) {
        return fetchSearchResults(uri -> uri
                .path("/movie/popular")
                .queryParam("language", "en-US")
                .queryParam("page", page)
                .build(), "movie");
    }

    // Fetches a page of popular TV shows from TMDB.
    public SearchResults getPopularShows(int page) {
        return fetchSearchResults(uri -> uri
                .path("/tv/popular")
                .queryParam("language", "en-US")
                .queryParam("page", page)
                .build(), "show");
    }

    // Fetches full TV show details including credits, videos, recommendations, and watch providers.
    public ShowResponse getShowDetails(String seriesId) {
        return restClient.get()
                .uri(uri -> uri
                        .path("/tv/{id}")
                        .queryParam("language", "en-US")
                        .queryParam("append_to_response", APPEND_TO_RESPONSE)
                        .build(seriesId))
                .retrieve()
                .body(ShowResponse.class);
    }

    // Fetches full movie details including credits, videos, recommendations, and watch providers.
    public MovieResponse getMovieDetails(String movieId) {
        return restClient.get()
                .uri(uri -> uri
                        .path("/movie/{id}")
                        .queryParam("language", "en-US")
                        .queryParam("append_to_response", APPEND_TO_RESPONSE)
                        .build(movieId))
                .retrieve()
                .body(MovieResponse.class);
    }

    // Executes a TMDB list request and tags each returned item with its media type.
    private SearchResults fetchSearchResults(Function<UriBuilder, URI> uriFunction, String mediaType) {
        SearchResults results = restClient.get()
                .uri(uriFunction)
                .retrieve()
                .body(SearchResults.class);

        if (results != null) {
            populateMediaType(mediaType, results.getResults());
        }
        return results;
    }

    // Assigns the given media type to every item in the result list.
    private void populateMediaType(String type, List<SearchResult> results) {
        if (results == null) {
            return;
        }
        for (SearchResult result : results) {
            result.setType(type);
        }
    }
}
