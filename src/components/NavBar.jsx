import { useState } from "react";
import { FiSun, FiMoon } from "react-icons/fi";

function NavBar({
  onSearch,
  searchResults = [],
  onSelectMovie,
  darkMode,
  onToggleTheme,
}) {
  const [query, setQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w92";

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setShowDropdown(Boolean(value.trim()));
    onSearch(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowDropdown(false);
    onSearch(query);
  };

  const handleSelectItem = (movie) => {
    setShowDropdown(false);
    onSelectMovie?.(movie);
  };

  return (
    <nav
      className={`flex flex-col md:flex-row justify-between items-center px-8 py-4 shadow-md gap-4 transition-colors relative z-30 ${
        darkMode
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-900 border-b border-gray-200"
      }`}
    >
      <h1 className="text-2xl font-bold tracking-wider text-red-500 cursor-pointer">
        Streamify
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        <div className="relative w-full sm:w-80">
          <form onSubmit={handleSubmit} className="flex w-full">
            <input
              type="text"
              placeholder="Search for a movie..."
              value={query}
              onChange={handleChange}
              onFocus={() => query.trim() && setShowDropdown(true)}
              className={`px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-red-500 w-full transition-colors ${
                darkMode
                  ? "bg-gray-800 text-white placeholder-gray-400"
                  : "bg-gray-100 text-gray-900 placeholder-gray-500 border border-gray-300"
              }`}
            />
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-r-lg font-medium transition-colors"
            >
              Search
            </button>
          </form>

          {showDropdown && query.trim() && searchResults.length > 0 && (
            <ul
              className={`absolute left-0 right-0 mt-2 rounded-xl shadow-2xl border max-h-80 overflow-y-auto z-50 divide-y ${
                darkMode
                  ? "bg-gray-900 border-gray-800 divide-gray-800 text-white"
                  : "bg-white border-gray-200 divide-gray-100 text-gray-900"
              }`}
            >
              {searchResults.slice(0, 6).map((movie) => (
                <li
                  key={movie.id}
                  onClick={() => handleSelectItem(movie)}
                  className={`flex items-center gap-3 p-2.5 cursor-pointer transition-colors ${
                    darkMode ? "hover:bg-gray-800" : "hover:bg-gray-100"
                  }`}
                >
                  <img
                    src={
                      movie.poster_path
                        ? `${IMAGE_BASE_URL}${movie.poster_path}`
                        : "https://via.placeholder.com/92x138?text=No+Img"
                    }
                    alt={movie.title}
                    className="w-10 h-14 object-cover rounded shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-sm truncate">
                      {movie.title}
                    </p>
                    <p
                      className={`text-xs ${
                        darkMode ? "text-gray-400" : "text-gray-500"
                      }`}
                    >
                      {movie.release_date
                        ? movie.release_date.split("-")[0]
                        : "N/A"}{" "}
                      • ⭐{" "}
                      {movie.vote_average
                        ? movie.vote_average.toFixed(1)
                        : "N/A"}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className={`p-2.5 rounded-lg border transition-colors flex items-center justify-center ${
            darkMode
              ? "bg-gray-800 hover:bg-gray-700 text-yellow-300 border-gray-700"
              : "bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300"
          }`}
        >
          {darkMode ? (
            <FiSun className="w-5 h-5" />
          ) : (
            <FiMoon className="w-5 h-5" />
          )}
        </button>
      </div>
    </nav>
  );
}

export default NavBar;
