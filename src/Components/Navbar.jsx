import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-purple-900 via-indigo-900 to-blue-900 text-white px-6 py-5 flex justify-between">
      <h1 className="font-bold text-xl">Movie Explorer</h1>
      <div className="space-x-4">
        <Link
          to="/"
          className="hover:text-purple-300 transition-colors font-bold text-xl"
        >
          Home
        </Link>
        <Link
          to="/favourites"
          className="hover:text-purple-300 transition-colors font-bold text-xl"
        >
          Favourites
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
