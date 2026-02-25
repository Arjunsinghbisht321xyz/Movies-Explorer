import React from "react";
import Navbar from "./Components/Navbar";
import SearchBar from "./Components/SearchBar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieCard from "./Components/MovieCard";
import MovieDetails from "./Pages/MovieDetails";
import Favorites from "./Pages/Favourites";
import Home from "./Pages/Home";
const App = () => {
  // console.log(import.meta.env.VITE_TMDB_API_KEY);

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/favourites" element={<Favorites />}></Route>
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </>
  );
};

export default App;
