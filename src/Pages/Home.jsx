import React, { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import SearchBar from "../Components/SearchBar";
import Pagination from "../Components/Pagination";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchMovies(searchQuery, currentPage);
  }, [currentPage]);

  const fetchMovies = (query = "", page = 1) => {
    const url = query
      ? `https://api.themoviedb.org/3/search/movie?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&query=${query}&page=${page}`
      : `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}&language=en-US&page=${page}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        setTotalPages(data.total_pages);
      })
      .catch((err) => console.log(err));
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1); // reset to first page on new search
    fetchMovies(query, 1);
  };

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <div className="flex flex-wrap gap-5 p-5 justify-center">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>

      {/* 🔥 Pagination Added Here */}
      <Pagination
        currentPage={currentPage}
        totalPages={Math.min(totalPages, 10)}
        onPageChange={(page) => setCurrentPage(page)}
      />
    </>
  );
};

export default Home;
