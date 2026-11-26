function MovieCard({ movie, onDelete, onToggleFavorite, onShowClick }) {
  return (
    <div className={`movie-card ${movie.rating > 8.5 ? "high-rating" : ""}`}>
      <h2>{movie.title}</h2>

      <p>Год выпуска: {movie.year}</p>
      <p>Жанр: {movie.genre}</p>
      <p>Рейтинг: {movie.rating}</p>
      <p>Страна: {movie.country}</p>

      <div className="movie-actions">
        <button onClick={() => onShowClick(movie.id)}>
          Подробнее
        </button>

        <button onClick={() => onToggleFavorite(movie.id)}>
          {movie.isFavorite ? "★ В избранном" : "☆ В избранное"}
        </button>

        <button onClick={() => onDelete(movie.id)}>
          Удалить
        </button>
      </div>
    </div>
  );
}

export default MovieCard;