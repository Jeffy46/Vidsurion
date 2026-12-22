package com.jeffy.backend;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.List;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import com.jeffy.backend.controller.TmdbController;
import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.tmdb.SearchResult;
import com.jeffy.backend.service.TmdbService;

@ExtendWith(MockitoExtension.class)
class TmdbControllerTest {

    private MockMvc mockMvc;

    @Mock
    private TmdbService tmdbService;

    @BeforeEach
    void setUp() {
        TmdbController controller = new TmdbController(tmdbService);
        mockMvc = MockMvcBuilders.standaloneSetup(controller).build();
    }

    @Test
    void testGetPopularMoviesEndpoint() throws Exception {
        SearchResult movie = new SearchResult();
        movie.setId(101);
        movie.setTitle("Inception");
        movie.setType("movie");

        when(tmdbService.getPopularMovies(1)).thenReturn(List.of(movie));

        mockMvc.perform(get("/movie/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(101))
                .andExpect(jsonPath("$[0].title").value("Inception"));
    }

    @Test
    void testGetMovieDetailsEndpoint() throws Exception {
        MovieResponse movie = new MovieResponse();
        movie.setId(101);
        movie.setTitle("Inception");

        when(tmdbService.getMovieDetails("101")).thenReturn(movie);

        mockMvc.perform(get("/fetch/movie/101"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(101))
                .andExpect(jsonPath("$.title").value("Inception"));
    }

    @Test
    void testGetShowDetailsEndpoint() throws Exception {
        ShowResponse show = new ShowResponse();
        show.setId(202);
        show.setName("Breaking Bad");

        when(tmdbService.getShowDetails("202")).thenReturn(show);

        mockMvc.perform(get("/fetch/show/202"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(202))
                .andExpect(jsonPath("$.name").value("Breaking Bad"));
    }
}
