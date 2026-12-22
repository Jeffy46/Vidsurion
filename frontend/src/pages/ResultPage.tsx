import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { MediaCard, LoadingSpinner, ErrorDisplay } from "../components";
import type { QueryResult } from "../types/QueryResult";
import { api, getPosterUrl } from "../services/api";

interface ResultPageProps {
  requestType: "popular" | "show" | "movie" | "query";
}

const MAX_PAGE = 500;

// Resets paginated result state whenever the route type or search query changes.
const ResultPage = ({ requestType }: ResultPageProps) => {
  const { query } = useParams<{ query?: string }>();
  return (
    <ResultList
      key={`${requestType}:${query ?? ""}`}
      requestType={requestType}
      query={query}
    />
  );
};

interface ResultListProps extends ResultPageProps {
  query?: string;
}

// Fetches and returns the requested page of results for a feed or search query.
const fetchPageResults = (
  requestType: ResultPageProps["requestType"],
  query: string | undefined,
  page: number,
): Promise<QueryResult[]> => {
  if (requestType === "query") return api.search(query ?? "", page);
  if (requestType === "show") return api.getShows(page);
  if (requestType === "movie") return api.getMovies(page);
  return api.getPopular(page);
};

// Returns the heading text corresponding to the active result feed.
const getPageTitle = (
  requestType: ResultPageProps["requestType"],
  query?: string,
): string => {
  switch (requestType) {
    case "popular":
      return "Popular Titles";
    case "show":
      return "TV Shows";
    case "movie":
      return "Movies";
    case "query":
      return `Search results for "${query ?? ""}"`;
  }
};

// Renders a paginated grid of movie and TV show cards.
const ResultList = ({ requestType, query }: ResultListProps) => {
  const [results, setResults] = useState<QueryResult[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadResults = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchPageResults(requestType, query, page);
        if (isMounted) setResults(data);
      } catch (err) {
        if (isMounted) {
          setError(
            err instanceof Error ? err.message : "Failed to load results.",
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadResults();

    return () => {
      isMounted = false;
    };
  }, [requestType, query, page]);

  // Updates the active page and scrolls back to the top of the viewport.
  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="bg-slate-800 flex-1 min-h-screen py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">
          {getPageTitle(requestType, query)}
        </h1>

        {loading ? (
          <div className="min-h-[50vh] flex items-center justify-center">
            <LoadingSpinner />
          </div>
        ) : error ? (
          <ErrorDisplay message={error} showHomeButton={false} />
        ) : results.length === 0 ? (
          <div className="min-h-[40vh] flex flex-col items-center justify-center text-center text-slate-400">
            <p className="text-lg">No titles found.</p>
            <p className="text-sm text-slate-500 mt-1">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-5 gap-3">
              {results
                .filter((card) => card.poster_path)
                .map((card) => {
                  const posterUrl = getPosterUrl(card.poster_path, "w342");
                  const title =
                    card.title ||
                    card.name ||
                    card.original_title ||
                    card.original_name;
                  return (
                    <MediaCard
                      key={card.id}
                      url={posterUrl || ""}
                      title={title}
                      id={card.id}
                      type={
                        card.type || (requestType === "show" ? "show" : "movie")
                      }
                    />
                  );
                })}
            </div>

            <div className="w-full flex items-center justify-center my-8">
              <div className="flex items-center gap-6 sm:gap-12 bg-slate-900/80 px-6 py-2.5 rounded-full border border-slate-700/60 shadow-lg">
                <button
                  className="p-1 rounded-full text-slate-200 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                  disabled={page <= 1}
                  onClick={() => goToPage(page - 1)}
                  aria-label="Previous page"
                >
                  <ArrowLeft size={20} />
                </button>

                <div className="text-sm font-medium text-slate-300">
                  Page <span className="text-white font-bold">{page}</span>
                </div>

                <button
                  className="p-1 rounded-full text-slate-200 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition cursor-pointer"
                  disabled={page >= MAX_PAGE}
                  onClick={() => goToPage(page + 1)}
                  aria-label="Next page"
                >
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ResultPage;
