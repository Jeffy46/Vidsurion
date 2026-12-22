import { useState } from "react";
import { useNavigate } from "react-router";
import { Heart } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import type { FavoriteMediaType } from "../types/Favorite";

interface FavoriteButtonProps {
  tmdbId: number;
  mediaType: FavoriteMediaType;
}

const FavoriteButton = ({ tmdbId, mediaType }: FavoriteButtonProps) => {
  const { isAuthenticated, getFavoriteId, addFavorite, removeFavorite } =
    useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  const favoriteId = getFavoriteId(tmdbId, mediaType);
  const isFavorited = favoriteId !== undefined;

  const handleToggle = async () => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    setBusy(true);
    try {
      if (isFavorited) {
        await removeFavorite(favoriteId);
      } else {
        await addFavorite(tmdbId, mediaType);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition shadow-lg cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
        isFavorited
          ? "bg-rose-600 hover:bg-rose-500 text-white"
          : "bg-slate-700/80 hover:bg-slate-600 text-slate-100 border border-slate-600"
      }`}
    >
      <Heart size={16} className={isFavorited ? "fill-white" : ""} />
      <span>{isFavorited ? "Favorited" : "Add to Favorites"}</span>
    </button>
  );
};

export default FavoriteButton;
