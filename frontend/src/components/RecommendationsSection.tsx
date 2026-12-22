import { Link } from "react-router";
import { getPosterUrl } from "../services/api";

export interface RecommendationItem {
  id: number;
  title?: string;
  name?: string;
  poster_path: string | null;
  vote_average: number;
}

interface RecommendationsSectionProps {
  recommendations: RecommendationItem[];
  type: "movie" | "show";
  title?: string;
  maxDisplay?: number;
}

const RecommendationsSection = ({
  recommendations,
  type,
  title = "More Like This",
  maxDisplay = 6,
}: RecommendationsSectionProps) => {
  const items = recommendations.slice(0, maxDisplay);

  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="text-xl font-bold text-white mb-4">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {items.map((rec) => {
          const itemTitle = rec.title || rec.name || "Untitled";
          const posterUrl = getPosterUrl(rec.poster_path, "w342");
          return (
            <Link
              key={rec.id}
              to={`/overview/${type}/${rec.id}`}
              className="group bg-slate-900/70 border border-slate-700/70 rounded-xl overflow-hidden transition"
            >
              <div className="aspect-[2/3] bg-slate-900 overflow-hidden">
                {posterUrl ? (
                  <img
                    src={posterUrl}
                    alt={itemTitle}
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
                  {itemTitle}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  ★ {rec.vote_average ? rec.vote_average.toFixed(1) : "N/A"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default RecommendationsSection;
