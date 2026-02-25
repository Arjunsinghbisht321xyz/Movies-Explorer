import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim() !== "") {
      onSearch(query);
      setQuery("");
    }
  };
  return (
    <div className=" mt-2 flex items-center w-1/2 mx-auto">
      <form onSubmit={handleSearch} className="flex w-full max-w-lg">
        <input
          className="bg-gray-900 text-white w-full px-4 py-3 rounded-lg border border-red-600/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 placeholder-gray-400"
          onChange={(e) => {
            setQuery(e.target.value);
          }}
          value={query}
          type="text"
          placeholder="Search movies..."
        />
        <button
          className="bg-gray-900 text-white  px-4 py-3 rounded-lg border border-red-600/50 focus:outline-none focus:border-red-500 focus:ring-2 focus:ring-red-500/50 
        "
          type="submit"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
