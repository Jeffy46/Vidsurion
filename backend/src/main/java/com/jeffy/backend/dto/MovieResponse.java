package com.jeffy.backend.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.jeffy.backend.model.Credits;
import com.jeffy.backend.model.Genre;
import com.jeffy.backend.model.MovieCollection;
import com.jeffy.backend.model.MovieRecommendationsResponse;
import com.jeffy.backend.model.ProductionCompany;
import com.jeffy.backend.model.ProductionCountry;
import com.jeffy.backend.model.SpokenLanguage;
import com.jeffy.backend.model.VideoResponse;
import com.jeffy.backend.model.WatchProvidersResponse;

import java.util.List;

@JsonIgnoreProperties(ignoreUnknown = true)
public class MovieResponse {

    private boolean adult = false;

    @JsonProperty("backdrop_path")
    private String backdropPath;

    @JsonProperty("belongs_to_collection")
    private MovieCollection belongsToCollection;

    private long budget = 0L;

    private List<Genre> genres; // Reused from your existing models

    private String homepage;

    private int id = 0;

    @JsonProperty("imdb_id")
    private String imdbId;

    @JsonProperty("origin_country")
    private List<String> originCountry;

    @JsonProperty("original_language")
    private String originalLanguage;

    @JsonProperty("original_title")
    private String originalTitle;

    private String overview;

    private double popularity = 0.0;

    @JsonProperty("poster_path")
    private String posterPath;

    @JsonProperty("production_companies")
    private List<ProductionCompany> productionCompanies; // Reused from your existing models

    @JsonProperty("production_countries")
    private List<ProductionCountry> productionCountries; // Reused from your existing models

    @JsonProperty("release_date")
    private String releaseDate;

    private long revenue = 0L;

    private int runtime = 0;

    @JsonProperty("spoken_languages")
    private List<SpokenLanguage> spokenLanguages; // Reused from your existing models

    private String status;

    private String tagline;

    private String title;

    private boolean video = false;

    @JsonProperty("vote_average")
    private double voteAverage = 0.0;

    @JsonProperty("vote_count")
    private int voteCount = 0;
    private Credits credits;

    private VideoResponse videos;

    private MovieRecommendationsResponse recommendations;

    @JsonProperty("watch/providers")
    private WatchProvidersResponse watchProviders;

    public Credits getCredits() {
        return credits;
    }

    public void setCredits(Credits credits) {
        this.credits = credits;
    }

    public VideoResponse getVideos() {
        return videos;
    }

    public void setVideos(VideoResponse videos) {
        this.videos = videos;
    }

    public MovieRecommendationsResponse getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(MovieRecommendationsResponse recommendations) {
        this.recommendations = recommendations;
    }

    public WatchProvidersResponse getWatchProviders() {
        return watchProviders;
    }

    public void setWatchProviders(WatchProvidersResponse watchProviders) {
        this.watchProviders = watchProviders;
    }

    // Getters and Setters
    public boolean isAdult() {
        return adult;
    }

    public void setAdult(boolean adult) {
        this.adult = adult;
    }

    public String getBackdropPath() {
        return backdropPath;
    }

    public void setBackdropPath(String backdropPath) {
        this.backdropPath = backdropPath;
    }

    public MovieCollection getBelongsToCollection() {
        return belongsToCollection;
    }

    public void setBelongsToCollection(MovieCollection belongsToCollection) {
        this.belongsToCollection = belongsToCollection;
    }

    public long getBudget() {
        return budget;
    }

    public void setBudget(long budget) {
        this.budget = budget;
    }

    public List<Genre> getGenres() {
        return genres;
    }

    public void setGenres(List<Genre> genres) {
        this.genres = genres;
    }

    public String getHomepage() {
        return homepage;
    }

    public void setHomepage(String homepage) {
        this.homepage = homepage;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getImdbId() {
        return imdbId;
    }

    public void setImdbId(String imdbId) {
        this.imdbId = imdbId;
    }

    public List<String> getOriginCountry() {
        return originCountry;
    }

    public void setOriginCountry(List<String> originCountry) {
        this.originCountry = originCountry;
    }

    public String getOriginalLanguage() {
        return originalLanguage;
    }

    public void setOriginalLanguage(String originalLanguage) {
        this.originalLanguage = originalLanguage;
    }

    public String getOriginalTitle() {
        return originalTitle;
    }

    public void setOriginalTitle(String originalTitle) {
        this.originalTitle = originalTitle;
    }

    public String getOverview() {
        return overview;
    }

    public void setOverview(String overview) {
        this.overview = overview;
    }

    public double getPopularity() {
        return popularity;
    }

    public void setPopularity(double popularity) {
        this.popularity = popularity;
    }

    public String getPosterPath() {
        return posterPath;
    }

    public void setPosterPath(String posterPath) {
        this.posterPath = posterPath;
    }

    public List<ProductionCompany> getProductionCompanies() {
        return productionCompanies;
    }

    public void setProductionCompanies(List<ProductionCompany> productionCompanies) {
        this.productionCompanies = productionCompanies;
    }

    public List<ProductionCountry> getProductionCountries() {
        return productionCountries;
    }

    public void setProductionCountries(List<ProductionCountry> productionCountries) {
        this.productionCountries = productionCountries;
    }

    public String getReleaseDate() {
        return releaseDate;
    }

    public void setReleaseDate(String releaseDate) {
        this.releaseDate = releaseDate;
    }

    public long getRevenue() {
        return revenue;
    }

    public void setRevenue(long revenue) {
        this.revenue = revenue;
    }

    public int getRuntime() {
        return runtime;
    }

    public void setRuntime(int runtime) {
        this.runtime = runtime;
    }

    public List<SpokenLanguage> getSpokenLanguages() {
        return spokenLanguages;
    }

    public void setSpokenLanguages(List<SpokenLanguage> spokenLanguages) {
        this.spokenLanguages = spokenLanguages;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getTagline() {
        return tagline;
    }

    public void setTagline(String tagline) {
        this.tagline = tagline;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isVideo() {
        return video;
    }

    public void setVideo(boolean video) {
        this.video = video;
    }

    public double getVoteAverage() {
        return voteAverage;
    }

    public void setVoteAverage(double voteAverage) {
        this.voteAverage = voteAverage;
    }

    public int getVoteCount() {
        return voteCount;
    }

    public void setVoteCount(int voteCount) {
        this.voteCount = voteCount;
    }
}