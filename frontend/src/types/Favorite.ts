export type FavoriteMediaType = "movie" | "tv";

export interface AuthUser {
  authenticated: boolean;
  id?: number;
  email?: string;
  name?: string | null;
  picture?: string | null;
}

export interface FavoriteItem {
  id: number;
  tmdbId: number;
  mediaType: FavoriteMediaType;
  addedAt: string | null;
  title: string;
  posterPath: string | null;
  voteAverage: number | null;
}
