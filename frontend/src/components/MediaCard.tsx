import { useState } from "react";

interface MediaCardProps {
  url: string;
  title?: string;
  id: number;
  type: string;
}

const MediaCard = ({ url, title, id, type }: MediaCardProps) => {
  const [loadedUrl, setLoadedUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const isLoaded = loadedUrl === url;

  return (
    <li className="list-none bg-slate-700 border border-black aspect-[2/3] overflow-hidden relative">
      {!failed && (
        <img
          key={url}
          src={url}
          alt={title ?? "Media poster"}
          loading="lazy"
          ref={(img) => {
            if (img?.complete && img.naturalWidth > 0) setLoadedUrl(url);
          }}
          onLoad={() => setLoadedUrl(url)}
          onError={() => setFailed(true)}
          className={`w-full h-full object-cover transition-all duration-500 ease-in-out transform hover:scale-105 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => {
            if (type === "movie") {
              window.open(`https://vidsrc.mov/embed/movie/${id}`, "_blank");
            } else {
              window.open(`https://vidsrc.mov/embed/tv/${id}/1/1`, "_blank");
            }
          }}
        />
      )}
    </li>
  );
};

export default MediaCard;
