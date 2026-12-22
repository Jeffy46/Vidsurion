package com.jeffy.backend.service;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.jeffy.backend.dto.favorite.FavoriteResponse;
import com.jeffy.backend.dto.tmdb.MovieResponse;
import com.jeffy.backend.dto.tmdb.ShowResponse;
import com.jeffy.backend.model.auth.User;
import com.jeffy.backend.model.favorite.Favorite;
import com.jeffy.backend.repository.FavoriteRepository;

@Service
public class FavoriteService {

    private static final Logger log = LoggerFactory.getLogger(FavoriteService.class);

    private final FavoriteRepository favoriteRepository;
    private final TmdbService tmdbService;

    public FavoriteService(FavoriteRepository favoriteRepository, TmdbService tmdbService) {
        this.favoriteRepository = favoriteRepository;
        this.tmdbService = tmdbService;
    }

    // Validates and normalizes a media type string to either movie or tv.
    public String normalizeMediaType(String mediaType) {
        if (mediaType == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "mediaType is required");
        }
        String normalized = mediaType.trim().toLowerCase();
        if ("show".equals(normalized)) {
            return "tv";
        }
        if ("movie".equals(normalized) || "tv".equals(normalized)) {
            return normalized;
        }
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "mediaType must be 'movie' or 'tv'");
    }

    // Returns all favorites for the given user enriched with TMDB metadata.
    public List<FavoriteResponse> getFavoritesForUser(User user) {
        return favoriteRepository.findByUserIdOrderByAddedAtDesc(user.getId())
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Returns an existing favorite or creates a new one for the user and media item.
    public Favorite addFavorite(User user, Integer tmdbId, String mediaType) {
        if (tmdbId == null || tmdbId <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "A valid tmdbId is required");
        }
        String normalizedType = normalizeMediaType(mediaType);

        return favoriteRepository.findByUserIdAndTmdbIdAndMediaType(user.getId(), tmdbId, normalizedType)
                .orElseGet(() -> {
                    Favorite fav = new Favorite();
                    fav.setUser(user);
                    fav.setTmdbId(tmdbId);
                    fav.setMediaType(normalizedType);
                    return favoriteRepository.save(fav);
                });
    }

    // Deletes a favorite record after verifying it belongs to the given user.
    public void removeFavoriteById(User user, Long favoriteId) {
        Favorite fav = favoriteRepository.findById(favoriteId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Favorite not found"));

        if (!fav.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You do not own this favorite");
        }

        favoriteRepository.delete(fav);
    }

    // Deletes a favorite matching the user, media type, and TMDB ID.
    public void removeFavoriteByMedia(User user, String mediaType, Integer tmdbId) {
        String normalizedType = normalizeMediaType(mediaType);
        Favorite fav = favoriteRepository.findByUserIdAndTmdbIdAndMediaType(user.getId(), tmdbId, normalizedType)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Favorite not found"));

        favoriteRepository.delete(fav);
    }

    // Converts a favorite entity into a response DTO enriched with TMDB details.
    public FavoriteResponse toResponse(Favorite fav) {
        String fallbackTitle = buildFallbackTitle(fav);
        try {
            return "movie".equals(fav.getMediaType())
                    ? enrichFromMovie(fav, fallbackTitle)
                    : enrichFromShow(fav, fallbackTitle);
        } catch (Exception ex) {
            log.warn("Failed to enrich favorite {} ({}/{}) from TMDB: {}",
                    fav.getId(), fav.getMediaType(), fav.getTmdbId(), ex.getMessage());
            return buildResponse(fav, fallbackTitle, null, null);
        }
    }

    // Builds a favorite response populated with movie metadata from TMDB.
    private FavoriteResponse enrichFromMovie(Favorite fav, String fallbackTitle) {
        MovieResponse movie = tmdbService.getMovieDetails(String.valueOf(fav.getTmdbId()));
        if (movie == null) {
            return buildResponse(fav, fallbackTitle, null, null);
        }
        String title = isNotBlank(movie.getTitle()) ? movie.getTitle() : fallbackTitle;
        return buildResponse(fav, title, movie.getPosterPath(), movie.getVoteAverage());
    }

    // Builds a favorite response populated with TV show metadata from TMDB.
    private FavoriteResponse enrichFromShow(Favorite fav, String fallbackTitle) {
        ShowResponse show = tmdbService.getShowDetails(String.valueOf(fav.getTmdbId()));
        if (show == null) {
            return buildResponse(fav, fallbackTitle, null, null);
        }
        String title = isNotBlank(show.getName()) ? show.getName() : fallbackTitle;
        return buildResponse(fav, title, show.getPosterPath(), show.getVoteAverage());
    }

    // Creates a placeholder title when TMDB metadata is unavailable.
    private String buildFallbackTitle(Favorite fav) {
        return ("tv".equals(fav.getMediaType()) ? "TV Show #" : "Movie #") + fav.getTmdbId();
    }

    // Constructs a response DTO from a favorite entity and resolved display fields.
    private FavoriteResponse buildResponse(Favorite fav, String title, String posterPath, Double voteAverage) {
        return new FavoriteResponse(
                fav.getId(),
                fav.getTmdbId(),
                fav.getMediaType(),
                fav.getAddedAt(),
                title,
                posterPath,
                voteAverage);
    }

    // Checks whether a string contains non-whitespace characters.
    private boolean isNotBlank(String value) {
        return value != null && !value.isBlank();
    }
}
