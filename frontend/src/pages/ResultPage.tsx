import { useEffect, useState } from "react";
import { MediaCard } from "../components";
import type { QueryResult } from "../interfaces/QueryResult";
import { useParams } from "react-router";
import { ArrowRight, ArrowLeft } from "lucide-react";

interface ResultPageProps {
  requestType: string;
}

const MAX_PAGE = 500;

const ResultPage = ({ requestType }: ResultPageProps) => {
  const { query } = useParams();
  // key remounts the inner component, which resets page to 1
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

const ResultList = ({ requestType, query }: ResultListProps) => {
  const [results, setResults] = useState<QueryResult[]>([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    let isMounted = true;

    const fetchQuery = async (): Promise<void> => {
      try {
        const url =
          requestType !== "query"
            ? `http://localhost:8080/${requestType}/${page}`
            : `http://localhost:8080/${requestType}/${encodeURIComponent(query ?? "")}/${page}`;

        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          if (isMounted) setResults(data);
        } else {
          console.error("Error in fetching!");
        }
      } catch (error) {
        console.error("Network or parsing error:", error);
      }
    };

    fetchQuery();
    return () => {
      isMounted = false;
    };
  }, [requestType, query, page]);

  return (
    <section className="bg-slate-800">
      <ul className="w-full max-w-7xl mx-auto min-h-screen px-4 gap-2 sm:px-6 lg:px-8 flex-1 grid grid-cols-3 md:grid-cols-5">
        {results
          .filter((card) => card.poster_path)
          .map((card) => (
            <MediaCard
              key={card.id}
              url={`https://image.tmdb.org/t/p/w342${card.poster_path}`}
              id={card.id}
              type={card.type}
            />
          ))}
      </ul>

      <div className="w-full flex items-center justify-center my-5">
        <div className="flex items-center gap-16">
          <button
            className="bg-white disabled:opacity-40"
            disabled={page <= 1}
            onClick={() => {
              setPage((p) => p - 1);
              window.scrollTo(0, 0);
            }}
            aria-label="Previous page"
          >
            <ArrowLeft />
          </button>

          <div className="text-white">Page {page}</div>

          <button
            className="bg-white disabled:opacity-40"
            disabled={page >= MAX_PAGE}
            onClick={() => {
              setPage((p) => p + 1);
              window.scrollTo(0, 0);
            }}
            aria-label="Next page"
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ResultPage;
