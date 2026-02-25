import React, { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";

const Favourites = () => {
  const [favourites, setFavourites] = useState([]);

  useEffect(() => {
    const favs = JSON.parse(localStorage.getItem("favourites")) || [];
    setFavourites(favs);
  }, []);

  if (favourites.length === 0) {
    return <p className="text-white">No favourites yet ❤️</p>;
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4 text-orange-700">
        ❤️ Favourite Movies
      </h2>

      <div className="flex gap-5 flex-wrap">
        {favourites.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Favourites;
