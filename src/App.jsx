import { useState } from "react";
import NavBar from "./components/NavBar";
import MovieList from "./components/MovieList";
import { useEffect } from "react";

const API_KEY = "e0d6476054af85ca675d06f95fe7ea75";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchPopularMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
      if (!res.ok) throw new Error("Failed to fetch movies");
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchPopularMovies();
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async (query) => {
    setSearchQuery(query);

    if (!query.trim()) {
      setError(null);
      fetchPopularMovies();
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`,
      );
      if (!res.ok) throw new Error("Failed to search movies");
      const data = await res.json();
      setMovies(data.results || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div
      className={`min-h-screen relative transition-colors ${
        darkMode ? "bg-gray-950 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <NavBar
        onSearch={handleSearch}
        searchResults={searchQuery.trim() ? movies : []}
        onSelectMovie={setSelectedMovie}
        darkMode={darkMode}
        onToggleTheme={toggleTheme}
        onLoadPopular={fetchPopularMovies}
      />

      <main className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold tracking-wide border-l-4 border-red-500 pl-3">
            Explore Movies
          </h2>
          <button
            type="button"
            onClick={fetchPopularMovies}
            className="text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Popular Movies
          </button>
        </div>

        {loading && (
          <p
            className={`text-center py-10 text-lg ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Loading movies...
          </p>
        )}
        {error && (
          <p className="text-center text-red-500 py-10 text-lg">
            Error: {error}
          </p>
        )}

        {!loading && !error && (
          <MovieList
            movies={movies}
            onSelectMovie={setSelectedMovie}
            darkMode={darkMode}
          />
        )}
      </main>

      {/* Movie Details Modal */}
      {selectedMovie && (
        <div
          onClick={() => setSelectedMovie(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`rounded-xl max-w-2xl w-full overflow-hidden shadow-2xl relative border transition-colors ${
              darkMode
                ? "bg-gray-900 text-white border-gray-800"
                : "bg-white text-gray-900 border-gray-200"
            }`}
          >
            <button
              onClick={() => setSelectedMovie(null)}
              className={`absolute top-4 right-4 text-2xl font-bold w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                darkMode
                  ? "text-gray-400 hover:text-white bg-gray-800 hover:bg-gray-700"
                  : "text-gray-600 hover:text-gray-900 bg-gray-200 hover:bg-gray-300"
              }`}
            >
              &times;
            </button>
            <div className="flex flex-col md:flex-row">
              <img
                src={
                  selectedMovie.poster_path
                    ? `${IMAGE_BASE_URL}${selectedMovie.poster_path}`
                    : "https://via.placeholder.com/500x750?text=No+Image"
                }
                alt={selectedMovie.title}
                className="w-full md:w-1/2 h-80 md:h-auto object-cover"
              />
              <div className="p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {selectedMovie.title}
                  </h3>
                  <p
                    className={`text-sm mb-4 ${
                      darkMode ? "text-gray-400" : "text-gray-600"
                    }`}
                  >
                    Release Date: {selectedMovie.release_date || "N/A"}
                  </p>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      darkMode ? "text-gray-300" : "text-gray-700"
                    }`}
                  >
                    {selectedMovie.overview ||
                      "No overview available for this movie."}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-amber-500 font-semibold">
                    ⭐{" "}
                    {selectedMovie.vote_average
                      ? selectedMovie.vote_average.toFixed(1)
                      : "N/A"}{" "}
                    / 10
                  </span>
                  <button
                    onClick={() => setSelectedMovie(null)}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
