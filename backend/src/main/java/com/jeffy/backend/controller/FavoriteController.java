package com.jeffy.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import com.jeffy.backend.dto.favorite.FavoriteRequest;
import com.jeffy.backend.dto.favorite.FavoriteResponse;
import com.jeffy.backend.model.auth.User;
import com.jeffy.backend.model.favorite.Favorite;
import com.jeffy.backend.service.FavoriteService;
import com.jeffy.backend.service.UserService;

@RestController
@RequestMapping("/favorites")
public class FavoriteController {

    private final FavoriteService favoriteService;
    private final UserService userService;

    public FavoriteController(FavoriteService favoriteService, UserService userService) {
        this.favoriteService = favoriteService;
        this.userService = userService;
    }

    // Lists all favorites saved by the authenticated user.
    @GetMapping
    public List<FavoriteResponse> getMyFavorites(Authentication auth) {
        return favoriteService.getFavoritesForUser(getCurrentUser(auth));
    }

    // Saves a movie or TV show to the authenticated user's favorites.
    @PostMapping
    public ResponseEntity<FavoriteResponse> addFavorite(@RequestBody FavoriteRequest req, Authentication auth) {
        Favorite saved = favoriteService.addFavorite(getCurrentUser(auth), req.getTmdbId(), req.getMediaType());
        return ResponseEntity.status(HttpStatus.CREATED).body(favoriteService.toResponse(saved));
    }

    // Deletes a favorite by its ID if owned by the authenticated user.
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> removeFavorite(@PathVariable Long id, Authentication auth) {
        favoriteService.removeFavoriteById(getCurrentUser(auth), id);
        return ResponseEntity.noContent().build();
    }

    // Deletes a favorite matching the given media type and TMDB ID for the authenticated user.
    @DeleteMapping("/media/{mediaType}/{tmdbId}")
    public ResponseEntity<Void> removeFavoriteByMedia(
            @PathVariable String mediaType,
            @PathVariable Integer tmdbId,
            Authentication auth) {
        favoriteService.removeFavoriteByMedia(getCurrentUser(auth), mediaType, tmdbId);
        return ResponseEntity.noContent().build();
    }

    // Resolves the authenticated user record or throws 401 when missing.
    private User getCurrentUser(Authentication auth) {
        return userService.findOrCreateUser(auth)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Not authenticated"));
    }
}
