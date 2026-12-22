package com.jeffy.backend;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.jeffy.backend.client.TmdbClient;
import com.jeffy.backend.dto.tmdb.SearchResults;
import com.jeffy.backend.model.tmdb.SearchResult;
import com.jeffy.backend.service.TmdbService;

@ExtendWith(MockitoExtension.class)
class TmdbServiceTest {

    @Mock
    private TmdbClient tmdbClient;

    private TmdbService tmdbService;

    @BeforeEach
    void setUp() {
        tmdbService = new TmdbService(tmdbClient);
    }

    @Test
    void testGetSearchResultsSortsByPopularityDescending() {
        SearchResult movie1 = new SearchResult();
        movie1.setId(1);
        movie1.setTitle("Movie Low Pop");
        movie1.setPopularity(10.5);

        SearchResult movie2 = new SearchResult();
        movie2.setId(2);
        movie2.setTitle("Movie High Pop");
        movie2.setPopularity(99.0);

        SearchResult show1 = new SearchResult();
        show1.setId(3);
        show1.setTitle("Show Mid Pop");
        show1.setPopularity(50.2);

        SearchResults movieResults = new SearchResults();
        movieResults.setResults(List.of(movie1, movie2));

        SearchResults showResults = new SearchResults();
        showResults.setResults(List.of(show1));

        when(tmdbClient.searchMovies("test", 1)).thenReturn(movieResults);
        when(tmdbClient.searchShows("test", 1)).thenReturn(showResults);

        List<SearchResult> results = tmdbService.getSearchResults("test", 1);

        assertEquals(3, results.size());
        assertEquals(2, results.get(0).getId());
        assertEquals(3, results.get(1).getId());
        assertEquals(1, results.get(2).getId());
    }

    @Test
    void testGetPopularResultsInterleavesMoviesAndShows() {
        SearchResult m1 = new SearchResult();
        m1.setId(10);
        SearchResult m2 = new SearchResult();
        m2.setId(20);

        SearchResult s1 = new SearchResult();
        s1.setId(100);
        SearchResult s2 = new SearchResult();
        s2.setId(200);

        SearchResults movies = new SearchResults();
        movies.setResults(List.of(m1, m2));

        SearchResults shows = new SearchResults();
        shows.setResults(List.of(s1, s2));

        when(tmdbClient.getPopularMovies(1)).thenReturn(movies);
        when(tmdbClient.getPopularShows(1)).thenReturn(shows);

        List<SearchResult> results = tmdbService.getPopularResults(1);

        assertEquals(4, results.size());
        assertEquals(10, results.get(0).getId());
        assertEquals(100, results.get(1).getId());
        assertEquals(20, results.get(2).getId());
        assertEquals(200, results.get(3).getId());
    }

    @Test
    void testGetSearchResultsHandlesNullSafely() {
        when(tmdbClient.searchMovies("test", 1)).thenReturn(null);
        when(tmdbClient.searchShows("test", 1)).thenReturn(null);

        List<SearchResult> results = tmdbService.getSearchResults("test", 1);

        assertNotNull(results);
        assertTrue(results.isEmpty());
    }
}
