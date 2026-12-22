import type { CountryWatchProviders, Video } from "../types/Common";

interface WithWatchProviders {
  watchProviders?: { results: Record<string, CountryWatchProviders> };
  "watch/providers"?: { results: Record<string, CountryWatchProviders> };
}

// Finds the first YouTube trailer or teaser from a list of TMDB videos.
export const findTrailer = (videos?: Video[]): Video | undefined => {
  return videos?.find(
    (video) =>
      video.site === "YouTube" &&
      (video.type === "Trailer" || video.type === "Teaser"),
  );
};

// Extracts US watch provider availability from a TMDB movie or show response.
export const getUsWatchProviders = (
  media: WithWatchProviders,
): CountryWatchProviders | undefined => {
  const results =
    media.watchProviders?.results ?? media["watch/providers"]?.results;
  return results?.US;
};

// Formats a runtime in minutes into a compact hours-and-minutes string.
export const formatRuntime = (minutes: number | null): string | null => {
  if (!minutes || minutes <= 0) return null;
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
};
