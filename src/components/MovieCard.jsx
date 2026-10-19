
function MovieCard({ movie, onDelete, onToggleFavorite }) {
  return (
    <article
      className={
        movie.rating > 8.5
          ? "movie-card high-rating"
          : "movie-card"
      }
    >
      <h2>{movie.title}</h2>

      <p className="movie-meta">
        <span>Год: {movie.year}</span>
        <span>Жанр: {movie.genre}</span>
        <span>Рейтинг: {movie.rating}</span>
        <span>Страна: {movie.country}</span>
      </p>

      <button onClick={() => onToggleFavorite(movie.id)}>
        {movie.isFavorite ? "★ В избранном" : "☆ В избранное"}
      </button>

      <button onClick={() => onDelete(movie.id)}>
        Удалить
      </button>
    </article>
  );
}

export default MovieCard;
