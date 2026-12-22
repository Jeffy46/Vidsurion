import { useState } from "react";
import { Link } from "react-router";
import { HeartOff } from "lucide-react";
import { ErrorDisplay, LoadingSpinner, MediaCard } from "../components";
import { useAuth } from "../context/AuthContext";
import { getPosterUrl } from "../services/api";

const FavoritesPage = () => {
  const { user, favorites, favoritesLoading, favoritesError, removeFavorite } =
    useAuth();
  const [removingId, setRemovingId] = useState<number | null>(null);

  const handleRemove = async (id: number) => {
    setRemovingId(id);
    try {
      await removeFavorite(id);
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="bg-slate-800 flex-1 min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            My Favorites
          </h1>
          {user?.email && (
            <p className="text-sm text-slate-400">
              Signed in as {user.name || user.email}
            </p>
          )}
        </div>

        {favoritesLoading ? (
          <div className="min-h-[50vh] flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : favoritesError ? (
          <ErrorDisplay message={favoritesError} showHomeButton={false} />
        ) : favorites.length === 0 ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-center text-slate-400 space-y-4">
            <p className="text-lg">You haven&apos;t favorited any titles yet.</p>
            <p className="text-sm text-slate-500">
              Browse movies and TV shows and tap &ldquo;Add to Favorites&rdquo;.
            </p>
            <Link
              to="/popular"
              className="inline-block px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
            >
              Explore Popular
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-4">
            {favorites.map((fav) => {
              const posterUrl = getPosterUrl(fav.posterPath, "w342") || "";
              const cardType = fav.mediaType === "tv" ? "show" : "movie";
              return (
                <div key={fav.id} className="relative group">
                  <MediaCard
                    url={posterUrl}
                    title={fav.title}
                    id={fav.tmdbId}
                    type={cardType}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemove(fav.id)}
                    disabled={removingId === fav.id}
                    aria-label={`Remove ${fav.title} from favorites`}
                    title="Remove from favorites"
                    className="absolute top-2 right-2 p-2 rounded-full bg-slate-900/80 hover:bg-rose-600 text-slate-200 hover:text-white border border-slate-700 transition shadow-md cursor-pointer disabled:opacity-50"
                  >
                    <HeartOff size={15} />
                  </button>
                  <div className="mt-1.5 flex items-center justify-between gap-2 px-0.5">
                    <p className="text-xs font-medium text-slate-200 truncate">
                      {fav.title}
                    </p>
                    <span className="shrink-0 text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-900/80 text-slate-400 border border-slate-700">
                      {fav.mediaType === "tv" ? "TV" : "Movie"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FavoritesPage;
