import { useState, useEffect } from "react";
import { useParams } from "react-router";
import type { ShowDetails } from "../types/Show";
import {
  CastSection,
  WatchProvidersSection,
  RecommendationsSection,
  FavoriteButton,
  LoadingSpinner,
  ErrorDisplay,
} from "../components";
import { api, getBackdropUrl, getPosterUrl } from "../services/api";
import { findTrailer, getUsWatchProviders } from "../utils/media";

// Displays detailed information, cast, providers, and recommendations for a TV show.
const ShowPage = () => {
  const { id } = useParams<{ id: string }>();
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchShowData = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);

      try {
        const data = await api.getShowDetails(id);
        if (isMounted) setShow(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load TV show details.",
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchShowData();

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <section className="bg-slate-800 flex-1 min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </section>
    );
  }

  if (error || !show) {
    return (
      <ErrorDisplay
        title="Show Not Found"
        message={error || "Unable to load TV show details."}
      />
    );
  }

  const trailer = findTrailer(show.videos?.results);
  const usProviders = getUsWatchProviders(show);
  const backdropUrl = getBackdropUrl(show.backdrop_path, "original");
  const posterUrl = getPosterUrl(show.poster_path, "w500");

  return (
    <section className="bg-slate-800 flex-1 text-slate-100 pb-16">
      <div className="relative w-full overflow-hidden border-b border-slate-700/80">
        {backdropUrl && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 blur-[1px]"
            style={{ backgroundImage: `url(${backdropUrl})` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/85 to-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-transparent to-slate-900/60" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-14">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="w-48 sm:w-56 md:w-64 shrink-0 mx-auto md:mx-0 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-slate-900">
              {posterUrl ? (
                <img
                  src={posterUrl}
                  alt={show.name}
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="aspect-[2/3] flex items-center justify-center text-slate-500 text-sm">
                  No Poster
                </div>
              )}
            </div>

            <div className="flex-1 space-y-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                    {show.name}
                  </h1>
                  {show.first_air_date && (
                    <span className="text-xl sm:text-2xl font-normal text-slate-400">
                      ({show.first_air_date.slice(0, 4)})
                    </span>
                  )}
                </div>

                {show.tagline && (
                  <p className="text-slate-400 italic text-sm sm:text-base">
                    "{show.tagline}"
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  ★ {show.vote_average?.toFixed(1)}
                </span>

                <span className="px-2.5 py-1 rounded-md bg-slate-700/80 text-slate-200 border border-slate-600/50">
                  {show.number_of_seasons}{" "}
                  {show.number_of_seasons === 1 ? "Season" : "Seasons"}
                </span>

                <span className="px-2.5 py-1 rounded-md bg-slate-700/80 text-slate-200 border border-slate-600/50">
                  {show.number_of_episodes} Episodes
                </span>

                {show.status && (
                  <span className="px-2.5 py-1 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {show.status}
                  </span>
                )}

                {show.networks?.[0] && (
                  <span className="px-2.5 py-1 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                    {show.networks[0].name}
                  </span>
                )}
              </div>

              {show.genres?.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {show.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="text-xs px-3 py-1 rounded-full bg-slate-900/70 text-slate-300 border border-slate-700"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}

              <div className="space-y-1.5 max-w-3xl">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Overview
                </h3>
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                  {show.overview || "No overview available for this show."}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-700/60">
                {show.created_by?.length > 0 && (
                  <div>
                    <span className="text-xs uppercase tracking-wider text-slate-400 block">
                      Created By
                    </span>
                    <span className="text-sm font-medium text-white">
                      {show.created_by.map((c) => c.name).join(", ")}
                    </span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <FavoriteButton tmdbId={show.id} mediaType="tv" />
                  {trailer && (
                    <a
                      href={`https://www.youtube.com/watch?v=${trailer.key}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition shadow-lg"
                    >
                      <span>Watch Trailer</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 space-y-12">
        <CastSection cast={show.credits?.cast || []} maxDisplay={12} />
        <WatchProvidersSection providers={usProviders} mediaTypeLabel="show" />
        <RecommendationsSection
          recommendations={show.recommendations?.results || []}
          type="show"
          title="More Like This"
          maxDisplay={6}
        />
      </div>
    </section>
  );
};

export default ShowPage;
