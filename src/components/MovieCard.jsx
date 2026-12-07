function MovieCard({ movie, onSelectMovie, darkMode }) {
  const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

  return (
    <div
      onClick={() => onSelectMovie(movie)}
      className={`rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-all duration-300 flex flex-col justify-between cursor-pointer border ${
        darkMode
          ? "bg-gray-900 text-white border-gray-800"
          : "bg-white text-gray-900 border-gray-200"
      }`}
    >
      <div>
        <img
          src={
            movie.poster_path
              ? `${IMAGE_BASE_URL}${movie.poster_path}`
              : "https://via.placeholder.com/500x750?text=No+Image"
          }
          alt={movie.title}
          className="w-full h-80 object-cover"
        />
        <div className="p-4">
          <h3 className="font-bold text-lg truncate">{movie.title}</h3>
          <p
            className={`text-sm mt-1 ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
      <div className="p-4 pt-0 flex justify-between items-center text-sm text-amber-500 font-semibold">
        <span>
          ⭐ {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}
        </span>
      </div>
    </div>
  );
}

export default MovieCard;
