import { useState } from "react";

interface MediaCardProps {
  url: string;
  title?: string;
}

const MediaCard = ({ url, title }: MediaCardProps) => {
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
          className={`w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </li>
  );
};

export default MediaCard;
