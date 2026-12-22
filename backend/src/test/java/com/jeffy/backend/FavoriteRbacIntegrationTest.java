package com.jeffy.backend;

import static org.mockito.Mockito.when;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.oauth2Login;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.auth.User;
import com.jeffy.backend.model.favorite.Favorite;
import com.jeffy.backend.repository.FavoriteRepository;
import com.jeffy.backend.repository.UserRepository;
import com.jeffy.backend.service.TmdbService;

@SpringBootTest
@AutoConfigureMockMvc
@Transactional
class FavoriteRbacIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FavoriteRepository favoriteRepository;

    @MockitoBean
    private TmdbService tmdbService;

    @Test
    void unauthenticatedUser_cannotAccessFavorites_andAuthMeReturnsFalse() throws Exception {
        mockMvc.perform(get("/favorites"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(get("/auth/me"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(false));
    }

    @Test
    void oauthUser_canCheckMeAndAddAndListFavorites() throws Exception {
        MovieResponse movie = new MovieResponse();
        movie.setId(550);
        movie.setTitle("Fight Club");
        movie.setPosterPath("/pB8BM7pdSp6B6Ih7QZ4DrQ3PmJK.jpg");
        movie.setVoteAverage(8.4);
        when(tmdbService.getMovieDetails("550")).thenReturn(movie);

        ShowResponse show = new ShowResponse();
        show.setId(1396);
        show.setName("Breaking Bad");
        show.setPosterPath("/ggFHVNu6YYI5L9pCfOacjizRGt.jpg");
        show.setVoteAverage(8.9);
        when(tmdbService.getShowDetails("1396")).thenReturn(show);

        var googleUser = oauth2Login()
                .attributes(attrs -> {
                    attrs.put("sub", "1234567890");
                    attrs.put("email", "oauthuser@example.com");
                    attrs.put("name", "OAuth User");
                    attrs.put("picture", "https://example.com/avatar.png");
                });

        mockMvc.perform(get("/auth/me").with(googleUser))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.authenticated").value(true))
                .andExpect(jsonPath("$.email").value("oauthuser@example.com"))
                .andExpect(jsonPath("$.name").value("OAuth User"));

        mockMvc.perform(post("/favorites")
                .with(googleUser)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                          "tmdbId": 550,
                          "mediaType": "movie"
                        }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").exists())
                .andExpect(jsonPath("$.tmdbId").value(550))
                .andExpect(jsonPath("$.mediaType").value("movie"))
                .andExpect(jsonPath("$.title").value("Fight Club"));

        mockMvc.perform(post("/favorites")
                .with(googleUser)
                .contentType(MediaType.APPLICATION_JSON)
                .content("""
                        {
                          "tmdbId": 1396,
                          "mediaType": "show"
                        }
                        """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.tmdbId").value(1396))
                .andExpect(jsonPath("$.mediaType").value("tv"))
                .andExpect(jsonPath("$.title").value("Breaking Bad"));

        mockMvc.perform(get("/favorites").with(googleUser))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void deleteFavorite_enforcesOwnership() throws Exception {
        User owner = new User();
        owner.setEmail("owner@example.com");
        owner = userRepository.save(owner);

        Favorite fav = new Favorite();
        fav.setUser(owner);
        fav.setTmdbId(1396);
        fav.setMediaType("tv");
        fav = favoriteRepository.save(fav);

        var otherUser = oauth2Login()
                .attributes(attrs -> attrs.put("email", "other@example.com"));
        var ownerAuth = oauth2Login()
                .attributes(attrs -> attrs.put("email", "owner@example.com"));

        mockMvc.perform(delete("/favorites/" + fav.getId()).with(otherUser))
                .andExpect(status().isForbidden());

        mockMvc.perform(delete("/favorites/" + fav.getId()).with(ownerAuth))
                .andExpect(status().isNoContent());
    }
}
