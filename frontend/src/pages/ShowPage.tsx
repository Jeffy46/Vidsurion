import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import type { ShowDetails } from "../types/Show";

const API_BASE_URL = "http://localhost:8080";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

const ShowPage = () => {
  const { id } = useParams<{ id: string }>();
  const [show, setShow] = useState<ShowDetails | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch unified show details (includes credits, videos, recommendations, and watch providers)
  useEffect(() => {
    const fetchShowData = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_BASE_URL}/fetch/show/${id}`);
        if (!res.ok) throw new Error("Failed to fetch show details.");
        const data: ShowDetails = await res.json();
        setShow(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "An unknown error occurred.",
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchShowData();
  }, [id]);

  if (loading) {
    return (
      <section className="bg-slate-800 flex-1 min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </section>
    );
  }

  if (error || !show) {
    return (
      <section className="bg-slate-800 flex-1 min-h-screen flex items-center justify-center text-slate-200">
        <div className="text-center space-y-3">
          <h2 className="text-2xl font-bold">Show Not Found</h2>
          <p className="text-slate-400">{error || "Unable to load TV show."}</p>
        </div>
      </section>
    );
  }

  // Extract trailer from YouTube videos
  const trailer = show.videos?.results?.find(
    (vid) =>
      vid.site === "YouTube" &&
      (vid.type === "Trailer" || vid.type === "Teaser"),
  );

  const topCast = show.credits?.cast?.slice(0, 12) || [];
  const recommendations = show.recommendations?.results?.slice(0, 6) || [];

  // Supports both Java camelCase (`watchProviders`) and raw TMDB (`watch/providers`)
  const providerResults =
    show.watchProviders?.results ?? show["watch/providers"]?.results;
  const usProviders = providerResults?.US;

  const streamProviders = [
    ...(usProviders?.flatrate || []),
    ...(usProviders?.free || []),
    ...(usProviders?.ads || []),
  ];
  const buyRentProviders = [
    ...(usProviders?.buy || []),
    ...(usProviders?.rent || []),
  ].filter(
    (provider, index, self) =>
      index === self.findIndex((p) => p.provider_id === provider.provider_id),
  );

  return (
    <section className="bg-slate-800 flex-1 text-slate-100 pb-16">
      {/* HERO BANNER (Sits flush under navbar) */}
      <div className="relative w-full overflow-hidden border-b border-slate-700/80">
        {/* Backdrop Image */}
        {show.backdrop_path && (
          <div
            className="absolute inset-0 bg-cover bg-center opacity-30 scale-105 blur-[1px]"
            style={{
              backgroundImage: `url(${IMAGE_BASE_URL}/original${show.backdrop_path})`,
            }}
          />
        )}
        {/* Gradient Overlays for readability and smooth blend into bg-slate-800 */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/85 to-slate-900/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-800 via-transparent to-slate-900/60" />

        {/* Hero Content Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 lg:py-14">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Poster */}
            <div className="w-48 sm:w-56 md:w-64 shrink-0 mx-auto md:mx-0 rounded-xl overflow-hidden shadow-2xl ring-1 ring-white/10 bg-slate-900">
              {show.poster_path ? (
                <img
                  src={`${IMAGE_BASE_URL}/w500${show.poster_path}`}
                  alt={show.name}
                  className="w-full h-auto object-cover"
                />
              ) : (
                <div className="aspect-[2/3] flex items-center justify-center text-slate-500 text-sm">
                  No Poster
                </div>
              )}
            </div>

            {/* Metadata & Synopsis */}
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

              {/* Badges Row */}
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

              {/* Genres */}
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

              {/* Overview */}
              <div className="space-y-1.5 max-w-3xl">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Overview
                </h3>
                <p className="text-slate-200 leading-relaxed text-sm sm:text-base">
                  {show.overview || "No overview available for this show."}
                </p>
              </div>

              {/* Creators & Action Button */}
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

                {trailer && (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 text-white font-semibold text-sm transition shadow-lg"
                  >
                    <span>▶ Watch Trailer</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT CONTAINER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-10 space-y-12">
        {/* TOP BILLED CAST */}
        {topCast.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">Top Cast</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {topCast.map((actor) => (
                <div
                  key={actor.id}
                  className="bg-slate-900/70 border border-slate-700/70 rounded-xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[2/3] bg-slate-900">
                    {actor.profile_path ? (
                      <img
                        src={`${IMAGE_BASE_URL}/w300${actor.profile_path}`}
                        alt={actor.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">
                        No Photo
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-semibold text-sm text-white truncate">
                      {actor.name}
                    </p>
                    <p className="text-xs text-slate-400 truncate mt-0.5">
                      {actor.character}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WHERE TO WATCH */}
        <div className="bg-slate-900/60 border border-slate-700/70 rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-white">Where to Watch</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Streaming & digital availability (US) • Data via JustWatch
              </p>
            </div>
            {usProviders?.link && (
              <a
                href={usProviders.link}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition"
              >
                View all options on TMDB →
              </a>
            )}
          </div>

          {streamProviders.length === 0 && buyRentProviders.length === 0 ? (
            <p className="text-sm text-slate-400">
              No streaming or purchase options currently listed for this show.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Stream / Free */}
              {streamProviders.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Stream
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {streamProviders.map((provider) => (
                      <div
                        key={provider.provider_id}
                        className="flex items-center gap-3 bg-slate-800/90 border border-slate-700 rounded-xl pr-4 p-2"
                      >
                        <img
                          src={`${IMAGE_BASE_URL}/w92${provider.logo_path}`}
                          alt={provider.provider_name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="text-sm font-medium text-slate-100">
                          {provider.provider_name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Buy / Rent */}
              {buyRentProviders.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Buy or Rent
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {buyRentProviders.map((provider) => (
                      <div
                        key={provider.provider_id}
                        className="flex items-center gap-3 bg-slate-800/90 border border-slate-700 rounded-xl pr-4 p-2"
                      >
                        <img
                          src={`${IMAGE_BASE_URL}/w92${provider.logo_path}`}
                          alt={provider.provider_name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <span className="text-sm font-medium text-slate-100">
                          {provider.provider_name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* SIMILAR / RECOMMENDED SHOWS */}
        {recommendations.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-white mb-4">
              More Like This
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {recommendations.map((rec) => (
                <Link
                  key={rec.id}
                  to={`/overview/show/${rec.id}`}
                  className="group bg-slate-900/70 border border-slate-700/70 rounded-xl overflow-hidden transition"
                >
                  <div className="aspect-[2/3] bg-slate-900 overflow-hidden">
                    {rec.poster_path ? (
                      <img
                        src={`${IMAGE_BASE_URL}/w342${rec.poster_path}`}
                        alt={rec.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-600 text-xs">
                        No Poster
                      </div>
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="font-medium text-sm text-slate-100 truncate group-hover:text-indigo-400 transition">
                      {rec.name}
                    </p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      ★ {rec.vote_average?.toFixed(1)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ShowPage;
