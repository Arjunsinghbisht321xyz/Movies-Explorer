import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [actors, setActors] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        // 1️⃣ Movie details
        const resMovie = await fetch(
          `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`,
        );
        const dataMovie = await resMovie.json();
        setMovie(dataMovie);

        // 2️⃣ Movie credits (actors)
        const resCredits = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/credits?api_key=${API_KEY}`,
        );
        const dataCredits = await resCredits.json();
        setActors(dataCredits.cast.slice(0, 5));

        // 3️⃣ Movie videos (trailer)
        const resVideos = await fetch(
          `https://api.themoviedb.org/3/movie/${id}/videos?api_key=${API_KEY}`,
        );
        const dataVideos = await resVideos.json();
        const trailerVideo = dataVideos.results.find(
          (v) => v.type === "Trailer" && v.site === "YouTube",
        );
        if (trailerVideo) setTrailer(trailerVideo.key);
      } catch (error) {
        console.error("Error fetching movie details:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-zinc-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <h2 className="text-white text-xl">Loading movie details...</h2>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen bg-zinc-900">
        <div className="text-center">
          <h2 className="text-white text-2xl mb-4">Movie not found</h2>
          <p className="text-gray-400">
            The requested movie could not be found.
          </p>
        </div>
      </div>
    );
  }

  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : "https://wallpapercave.com/wp/wp4279420.jpg";

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";
  const runtime = movie.runtime
    ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m`
    : "N/A";
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";

  return (
    <div className="min-h-screen bg-zinc-900 text-white">
      {/* Hero Section */}
      <div className="relative w-full h-[70vh] overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover"
            src={backdropUrl}
            alt={movie.title}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/50 to-transparent"></div>
        </div>

        {/* Movie Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row gap-6 items-end">
              {/* Movie Poster */}
              {posterUrl && (
                <div className="flex-shrink-0">
                  <img
                    className="w-48 h-72 object-cover rounded-lg shadow-2xl"
                    src={posterUrl}
                    alt={movie.title}
                  />
                </div>
              )}

              {/* Movie Details */}
              <div className="flex-1">
                <h1 className="text-4xl md:text-6xl font-bold mb-2">
                  {movie.title} ({releaseYear})
                </h1>
                <div className="flex flex-wrap items-center gap-4 mb-4 text-gray-300">
                  <span className="flex items-center gap-1">
                    <svg
                      className="w-5 h-5 text-yellow-400 fill-current"
                      viewBox="0 0 20 20"
                    >
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                    {rating}/10
                  </span>
                  <span>•</span>
                  <span>{runtime}</span>
                  <span>•</span>
                  <div className="flex flex-wrap gap-2">
                    {movie.genres?.map((genre) => (
                      <span
                        key={genre.id}
                        className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
                {movie.tagline && (
                  <p className="text-xl text-blue-300 italic mb-4">
                    "{movie.tagline}"
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-8">
        {/* Overview Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold mb-6 text-blue-400">Overview</h2>
          <p className="text-gray-300 leading-relaxed text-lg max-w-4xl">
            {movie.overview || "No overview available for this movie."}
          </p>
        </section>

        {/* Trailer and Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Trailer Section */}
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold mb-4 text-blue-400">Trailer</h3>
            <div className="relative aspect-video bg-zinc-800 rounded-xl overflow-hidden group">
              {trailer ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${trailer}`}
                  title="Movie Trailer"
                  allowFullScreen
                ></iframe>
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-zinc-700 rounded-full flex items-center justify-center mb-4 mx-auto">
                      <svg
                        className="w-8 h-8 text-gray-400"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M8 5v10l7-5z" />
                      </svg>
                    </div>
                    <p className="text-gray-400">No trailer available</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Movie Stats */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-blue-400">Movie Info</h3>
            <div className="bg-zinc-800 rounded-xl p-6 space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                  Budget
                </h4>
                <p className="text-white text-lg">
                  {movie.budget ? `$${movie.budget.toLocaleString()}` : "N/A"}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                  Revenue
                </h4>
                <p className="text-white text-lg">
                  {movie.revenue ? `$${movie.revenue.toLocaleString()}` : "N/A"}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                  Release Date
                </h4>
                <p className="text-white text-lg">
                  {movie.release_date
                    ? new Date(movie.release_date).toLocaleDateString()
                    : "N/A"}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
                  Status
                </h4>
                <p className="text-white text-lg">{movie.status || "N/A"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cast Section */}
        {actors.length > 0 && (
          <section>
            <h3 className="text-2xl font-bold mb-6 text-blue-400">Top Cast</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {actors.map((actor) => (
                <div key={actor.id} className="text-center group">
                  <div className="aspect-square bg-zinc-800 rounded-xl overflow-hidden mb-3 group-hover:ring-2 group-hover:ring-blue-400 transition-all">
                    {actor.profile_path ? (
                      <img
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`}
                        alt={actor.name}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-500">
                        <svg
                          className="w-16 h-16"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <h4 className="font-semibold text-white text-sm mb-1">
                    {actor.name}
                  </h4>
                  <p className="text-gray-400 text-xs">{actor.character}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
