import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
const MovieCard = ({ movie = {} }) => {
  // console.log(`${movie.title} ${movie.id}`);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];

    const found = favs.some((m) => m.id === movie.id);
    setIsFav(found);
  }, [movie.id]);

  const handleFavourite = () => {
    let favs = JSON.parse(localStorage.getItem("favourites")) || [];

    if (isFav) {
      favs = favs.filter((m) => m.id !== movie.id);
    } else {
      favs.push(movie);
    }

    localStorage.setItem("favourites", JSON.stringify(favs));
    setIsFav((prev) => !prev);
  };

  return (
    <div className="relative w-[200px] bg-gradient-to-r from-red-600 via-black to-black text-white rounded-lg overflow-hidden hover:scale-105 transition">
      <button
        onClick={handleFavourite}
        className="absolute top-2 right-2 text-3xl cursor-pointer"
      >
        <span className={isFav ? "text-red-500" : "text-white"}>
          {isFav ? "❤️" : "🤍"}
        </span>
      </button>
      <Link to={`/movie/${movie.id}`}>
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-[300px] object-cover"
        />

        <div className="p-2">
          <h3 className="text-sm font-semibold truncate">{movie.title}</h3>
          <p className="text-xs text-gray-400">⭐ {movie.vote_average}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
