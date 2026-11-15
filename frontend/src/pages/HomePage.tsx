import { useEffect, useState } from "react";
import { MediaCard } from "../components";
import { Play } from "lucide-react";

import type { QueryResult } from "../types/QueryResult";
import { useNavigate } from "react-router";

let Homepage = () => {
  const [shows, setShows] = useState<QueryResult[]>([]);
  const [movies, setMovies] = useState<QueryResult[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQuery = async (): Promise<void> => {
      try {
        const show = await fetch("http://localhost:8080/show/1");
        const movie = await fetch("http://localhost:8080/movie/1");
        if (show.ok) {
          const data = await show.json();
          setShows(data.slice(0, 6));
        } else {
          console.error("Error in fetching!");
        }
        if (movie.ok) {
          const data = await movie.json();
          setMovies(data.slice(0, 6));
          console.log(data);
        } else {
          console.error("Error in fetching!");
        }
      } catch (error) {
        console.error("Network or parsing error:", error);
      }
    };
    fetchQuery();
  }, []);
  const backdropUrl = movies[0]?.backdrop_path
    ? `https://image.tmdb.org/t/p/original/${movies[0].backdrop_path}`
    : undefined;
  return (
    <div className="w-full flex-1 bg-slate-800 grid grid-cols-1 pt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          className="mb-4 relative"
          onClick={() => {
            navigate("/overview/movie/" + movies[0]?.id);
          }}
        >
          <div className="group relative overflow-hidden">
            <Play
              className="absolute bottom-4 text-white right-4 z-2 transition-transform duration-500 ease-in-out group-hover:scale-120"
              size={40}
            ></Play>
            <img
              src={backdropUrl}
              className="w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
            ></img>
          </div>
          <span className="absolute top-4 left-4 text-white text-xl md:text-4xl">
            {movies[0]?.original_title}
          </span>
        </div>

        <div className="mb-2">
          <h1 className="mb-4 text-white text-xl sm:text-4xl">Movies</h1>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {movies
              .filter((card) => card.poster_path)
              .map((card) => (
                <MediaCard
                  key={card.id}
                  url={`https://image.tmdb.org/t/p/w342${card.poster_path}`}
                  id={card.id}
                  type={card.type}
                />
              ))}
          </div>
        </div>

        <div className="mb-8">
          <h1 className="mb-4 text-white text-xl sm:text-4xl">Shows</h1>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {shows
              .filter((card) => card.poster_path)
              .map((card) => (
                <MediaCard
                  key={card.id}
                  url={`https://image.tmdb.org/t/p/w342${card.poster_path}`}
                  id={card.id}
                  type={card.type}
                />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
export default Homepage;
