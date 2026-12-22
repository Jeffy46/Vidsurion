package com.jeffy.backend.dto.favorite;

import java.time.OffsetDateTime;

public class FavoriteResponse {
    private Long id;
    private Integer tmdbId;
    private String mediaType;
    private OffsetDateTime addedAt;
    private String title;
    private String posterPath;
    private Double voteAverage;

    public FavoriteResponse() {
    }

    public FavoriteResponse(
            Long id,
            Integer tmdbId,
            String mediaType,
            OffsetDateTime addedAt,
            String title,
            String posterPath,
            Double voteAverage) {
        this.id = id;
        this.tmdbId = tmdbId;
        this.mediaType = mediaType;
        this.addedAt = addedAt;
        this.title = title;
        this.posterPath = posterPath;
        this.voteAverage = voteAverage;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getTmdbId() {
        return tmdbId;
    }

    public void setTmdbId(Integer tmdbId) {
        this.tmdbId = tmdbId;
    }

    public String getMediaType() {
        return mediaType;
    }

    public void setMediaType(String mediaType) {
        this.mediaType = mediaType;
    }

    public OffsetDateTime getAddedAt() {
        return addedAt;
    }

    public void setAddedAt(OffsetDateTime addedAt) {
        this.addedAt = addedAt;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getPosterPath() {
        return posterPath;
    }

    public void setPosterPath(String posterPath) {
        this.posterPath = posterPath;
    }

    public Double getVoteAverage() {
        return voteAverage;
    }

    public void setVoteAverage(Double voteAverage) {
        this.voteAverage = voteAverage;
    }
}
