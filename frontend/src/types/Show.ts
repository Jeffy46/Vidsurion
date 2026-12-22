import type {
  Genre,
  CastMember,
  Video,
  CountryWatchProviders,
} from "./Common";

export interface Network {
  id: number;
  name: string;
}

export interface Creator {
  id: number;
  name: string;
}

export interface RecommendedShow {
  id: number;
  name: string;
  poster_path: string | null;
  vote_average: number;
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
  watchProviders?: {
    results: Record<string, CountryWatchProviders>;
  };
  "watch/providers"?: {
    results: Record<string, CountryWatchProviders>;
  };
}
