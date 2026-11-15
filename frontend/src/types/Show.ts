// src/types/Show.ts

export interface Genre {
  id: number;
  name: string;
}

export interface Network {
  id: number;
  name: string;
}

export interface Creator {
  id: number;
  name: string;
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
}

export interface Video {
  id: string;
  key: string;
  site: string;
  type: string;
}

export interface RecommendedShow {
  id: number;
  name: string;
  poster_path: string | null;
  vote_average: number;
}

export interface WatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string;
  display_priority: number;
}

export interface CountryWatchProviders {
  link?: string;
  flatrate?: WatchProvider[];
  free?: WatchProvider[];
  ads?: WatchProvider[];
  rent?: WatchProvider[];
  buy?: WatchProvider[];
}

export interface ShowDetails {
  id: number;
  name: string;
  tagline: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  first_air_date: string;
  vote_average: number;
  number_of_seasons: number;
  number_of_episodes: number;
  status: string;
  genres: Genre[];
  networks: Network[];
  created_by: Creator[];
  credits?: {
    cast: CastMember[];
  };
  videos?: {
    results: Video[];
  };
  recommendations?: {
    results: RecommendedShow[];
  };
  // Matches Java camelCase field `watchProviders` OR raw TMDB `"watch/providers"`
  watchProviders?: {
    results: Record<string, CountryWatchProviders>;
  };
  "watch/providers"?: {
    results: Record<string, CountryWatchProviders>;
  };
}
