import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Play } from "lucide-react";
import { MediaCard, LoadingSpinner, ErrorDisplay } from "../components";
import type { QueryResult } from "../types/QueryResult";
import { api, getBackdropUrl, getPosterUrl } from "../services/api";

interface MediaRowProps {
  title: string;
  viewAllPath: string;
  items: QueryResult[];
  type: "movie" | "show";
  className?: string;
}

// Renders a horizontal grid row of media posters with a section heading.
const MediaRow = ({
  title,
  viewAllPath,
  items,
  type,
  className = "mb-8",
}: MediaRowProps) => {
  return (
    <section className={className}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-xl sm:text-2xl font-bold">{title}</h2>
        <Link
          to={viewAllPath}
          className="text-indigo-400 hover:text-indigo-300 text-sm font-medium transition"
        >
          View all →
        </Link>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {items
          .filter((card) => card.poster_path)
          .map((card) => {
            const posterUrl = getPosterUrl(card.poster_path, "w342");
            const cardTitle =
              card.title || card.name || card.original_title || card.original_name;
            return (
              <MediaCard
                key={card.id}
                url={posterUrl || ""}
                title={cardTitle}
                id={card.id}
                type={type}
              />
            );
          })}
      </div>
    </section>
  );
};

// Displays the featured movie hero and popular movie and TV show rows.
const HomePage = () => {
  const [shows, setShows] = useState<QueryResult[]>([]);
  const [movies, setMovies] = useState<QueryResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadHomeData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [showsData, moviesData] = await Promise.all([
          api.getShows(1),
          api.getMovies(1),
        ]);

        if (isMounted) {
          setShows(showsData.slice(0, 6));
          setMovies(moviesData.slice(0, 6));
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load media.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadHomeData();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <section className="bg-slate-800 flex-1 min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner />
      </section>
    );
  }

  if (error) {
    return <ErrorDisplay message={error} />;
  }

  const featuredMovie = movies[0];
  const featuredBackdrop = getBackdropUrl(featuredMovie?.backdrop_path, "original");
  const featuredTitle = featuredMovie?.title || featuredMovie?.original_title;

  return (
    <div className="w-full flex-1 bg-slate-800 grid grid-cols-1 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {featuredMovie && featuredBackdrop && (
          <Link
            to={`/overview/movie/${featuredMovie.id}`}
            className="mb-8 block relative rounded-2xl overflow-hidden shadow-2xl group cursor-pointer focus:outline-none focus:ring-2 focus:ring-indigo-500"
            aria-label={`View featured movie: ${featuredTitle}`}
          >
            <div className="relative aspect-[16/9] sm:aspect-[21/9] overflow-hidden bg-slate-900">
              <img
                src={featuredBackdrop}
                alt={featuredTitle || "Featured Movie"}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent" />
              <div className="absolute top-4 left-4 sm:top-8 sm:left-8 right-16">
                <span className="inline-block px-2.5 py-1 mb-2 rounded-md bg-indigo-600/90 text-white text-xs font-semibold tracking-wider uppercase">
                  Featured
                </span>
                <h2 className="text-white text-2xl sm:text-4xl lg:text-5xl font-black drop-shadow-md">
                  {featuredTitle}
                </h2>
              </div>
              <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white transition-transform duration-300 group-hover:scale-110 shadow-lg">
                  <Play size={24} className="fill-white translate-x-0.5" />
                </div>
              </div>
            </div>
          </Link>
        )}

        <MediaRow
          title="Popular Movies"
          viewAllPath="/movies"
          items={movies}
          type="movie"
        />
        <MediaRow
          title="Popular TV Shows"
          viewAllPath="/shows"
          items={shows}
          type="show"
          className="mb-12"
        />
      </div>
    </div>
  );
};

export default HomePage;
