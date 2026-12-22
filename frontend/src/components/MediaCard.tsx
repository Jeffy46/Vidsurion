import { useState } from "react";
import { Link } from "react-router";
import { Film } from "lucide-react";

interface MediaCardProps {
  url: string;
  title?: string;
  id: number;
  type: string;
}

const MediaCard = ({ url, title, id, type }: MediaCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [failed, setFailed] = useState(!url);

  const destination = type === "movie" ? `/overview/movie/${id}` : `/overview/show/${id}`;
  const displayTitle = title || (type === "movie" ? "Movie" : "Show");

  return (
    <Link
      to={destination}
      className="group block bg-slate-900 border border-slate-700/60 rounded-lg aspect-[2/3] overflow-hidden relative focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-md hover:shadow-xl transition"
      title={displayTitle}
      aria-label={displayTitle}
    >
      {!failed ? (
        <img
          key={url}
          src={url}
          alt={displayTitle}
          loading="lazy"
          onLoad={() => setIsLoaded(true)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-all duration-300 ease-in-out group-hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-slate-800 text-slate-400">
          <Film size={28} className="mb-2 text-slate-500" />
          <span className="text-xs line-clamp-3 font-medium">{displayTitle}</span>
        </div>
      )}
    </Link>
  );
};

export default MediaCard;
