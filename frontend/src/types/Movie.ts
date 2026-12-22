import type {
  Genre,
  ProductionCompany,
  CastMember,
  CrewMember,
  Video,
  CountryWatchProviders,
} from "./Common";

export interface RecommendedMovie {
  id: number;
  title: string;
  poster_path: string | null;
  vote_average: number;
  release_date?: string;
}

export interface MovieDetails {
  id: number;
  title: string;
  tagline: string;
  overview: string;
  backdrop_path: string | null;
  poster_path: string | null;
  release_date: string;
  runtime: number | null;
  vote_average: number;
  status: string;
  budget: number;
  revenue: number;
  genres: Genre[];
  production_companies: ProductionCompany[];
  credits?: {
    cast: CastMember[];
    crew?: CrewMember[];
  };
  videos?: {
    results: Video[];
  };
  recommendations?: {
    results: RecommendedMovie[];
  };
  watchProviders?: {
    results: Record<string, CountryWatchProviders>;
  };
  "watch/providers"?: {
    results: Record<string, CountryWatchProviders>;
  };
}
