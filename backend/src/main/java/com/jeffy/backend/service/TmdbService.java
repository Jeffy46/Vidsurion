package com.jeffy.backend.service;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

import org.springframework.stereotype.Service;

import com.jeffy.backend.client.TmdbClient;
import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.SearchResults;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.tmdb.SearchResult;

@Service
public class TmdbService {

    private final TmdbClient tmdbClient;

    public TmdbService(TmdbClient tmdbClient) {
        this.tmdbClient = tmdbClient;
    }

    // Merges movie and TV search results sorted by descending popularity.
    public List<SearchResult> getSearchResults(String query, int page) {
        List<SearchResult> combined = new ArrayList<>();
        combined.addAll(extractResults(tmdbClient.searchMovies(query, page)));
        combined.addAll(extractResults(tmdbClient.searchShows(query, page)));
        combined.sort(Comparator.comparingDouble(SearchResult::getPopularity).reversed());
        return combined;
    }

    // Interleaves popular movies and TV shows into a single page of results.
    public List<SearchResult> getPopularResults(int page) {
        List<SearchResult> movieList = extractResults(tmdbClient.getPopularMovies(page));
        List<SearchResult> showList = extractResults(tmdbClient.getPopularShows(page));

        List<SearchResult> interleaved = new ArrayList<>();
        int max = Math.max(movieList.size(), showList.size());
        for (int i = 0; i < max; i++) {
            if (i < movieList.size()) {
                interleaved.add(movieList.get(i));
            }
            if (i < showList.size()) {
                interleaved.add(showList.get(i));
            }
        }
        return interleaved;
    }

    // Returns a page of popular TV shows from TMDB.
    public List<SearchResult> getPopularShows(int page) {
        return extractResults(tmdbClient.getPopularShows(page));
    }

    // Returns a page of popular movies from TMDB.
    public List<SearchResult> getPopularMovies(int page) {
        return extractResults(tmdbClient.getPopularMovies(page));
    }

    // Returns detailed metadata for a TV show by TMDB ID.
    public ShowResponse getShowDetails(String id) {
        return tmdbClient.getShowDetails(id);
    }

    // Returns detailed metadata for a movie by TMDB ID.
    public MovieResponse getMovieDetails(String id) {
        return tmdbClient.getMovieDetails(id);
    }

    // Safely returns the result list from a TMDB response or an empty list when null.
    private List<SearchResult> extractResults(SearchResults response) {
        if (response == null || response.getResults() == null) {
            return Collections.emptyList();
        }
        return response.getResults();
    }
}
