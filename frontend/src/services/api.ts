import type { QueryResult } from "../types/QueryResult";
import type { MovieDetails } from "../types/Movie";
import type { ShowDetails } from "../types/Show";
import type {
  AuthUser,
  FavoriteItem,
  FavoriteMediaType,
} from "../types/Favorite";

export const API_BASE_URL = (
  (import.meta.env.VITE_API_BASE_URL as string) ?? ""
).replace(/\/+$/, "");
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

// Builds a full TMDB image URL for the given path and size.
const buildImageUrl = (
  path: string | null | undefined,
  size: string,
): string | null => {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
};

// Returns a TMDB poster image URL for the given path.
export const getPosterUrl = (
  path: string | null | undefined,
  size: "w185" | "w342" | "w500" | "original" = "w342",
): string | null => buildImageUrl(path, size);

// Returns a TMDB backdrop image URL for the given path.
export const getBackdropUrl = (
  path: string | null | undefined,
  size: "w780" | "w1280" | "original" = "original",
): string | null => buildImageUrl(path, size);

// Returns a TMDB profile image URL for the given path.
export const getProfileUrl = (
  path: string | null | undefined,
  size: "w185" | "w300" | "original" = "w300",
): string | null => buildImageUrl(path, size);

// Returns a TMDB watch-provider logo URL for the given path.
export const getProviderLogoUrl = (
  path: string | null | undefined,
  size: "w92" | "w154" | "original" = "w92",
): string | null => buildImageUrl(path, size);

// Returns the backend URL that initiates Google OAuth sign-in.
export const getGoogleLoginUrl = (): string => {
  return `${API_BASE_URL}/oauth2/authorization/google`;
};

// Sends a request to the backend API and throws with context when it fails.
const fetchApi = async (
  path: string,
  errorLabel: string,
  options?: RequestInit,
): Promise<Response> => {
  const res = await fetch(`${API_BASE_URL}${path}`, options);
  if (!res.ok) {
    throw new Error(`${errorLabel} (status: ${res.status})`);
  }
  return res;
};

// Sends a request and parses the JSON response body.
const fetchJson = async <T>(
  path: string,
  errorLabel: string,
  options?: RequestInit,
): Promise<T> => {
  const res = await fetchApi(path, errorLabel, options);
  return res.json();
};

export const api = {
  // Fetches a page of popular TV shows.
  getShows(page = 1): Promise<QueryResult[]> {
    return fetchJson(`/show/${page}`, "Failed to fetch shows");
  },

  // Fetches a page of popular movies.
  getMovies(page = 1): Promise<QueryResult[]> {
    return fetchJson(`/movie/${page}`, "Failed to fetch movies");
  },

  // Fetches an interleaved page of popular movies and TV shows.
  getPopular(page = 1): Promise<QueryResult[]> {
    return fetchJson(`/popular/${page}`, "Failed to fetch popular items");
  },

  // Searches movies and TV shows matching the given query string.
  search(query: string, page = 1): Promise<QueryResult[]> {
    return fetchJson(
      `/query/${encodeURIComponent(query)}/${page}`,
      `Failed to search for "${query}"`,
    );
  },

  // Fetches detailed metadata for a single TV show.
  getShowDetails(id: string): Promise<ShowDetails> {
    return fetchJson(`/fetch/show/${id}`, "Failed to fetch show details");
  },

  // Fetches detailed metadata for a single movie.
  getMovieDetails(id: string): Promise<MovieDetails> {
    return fetchJson(`/fetch/movie/${id}`, "Failed to fetch movie details");
  },

  // Fetches the current authenticated user or returns unauthenticated state.
  async getCurrentUser(): Promise<AuthUser> {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      credentials: "include",
    });
    if (!res.ok) {
      return { authenticated: false };
    }
    return res.json();
  },

  // Logs out the current user by clearing the backend session.
  async logout(): Promise<void> {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      credentials: "include",
    });
  },

  // Fetches all favorites saved by the authenticated user.
  getFavorites(): Promise<FavoriteItem[]> {
    return fetchJson("/favorites", "Failed to fetch favorites", {
      credentials: "include",
    });
  },

  // Adds a movie or TV show to the authenticated user's favorites.
  addFavorite(
    tmdbId: number,
    mediaType: FavoriteMediaType,
  ): Promise<FavoriteItem> {
    return fetchJson("/favorites", "Failed to add favorite", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tmdbId, mediaType }),
    });
  },

  // Removes a favorite by its ID for the authenticated user.
  async removeFavorite(id: number): Promise<void> {
    await fetchApi(`/favorites/${id}`, "Failed to remove favorite", {
      method: "DELETE",
      credentials: "include",
    });
  },
};
