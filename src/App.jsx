
import MovieCard from "./components/MovieCard";
import { useState } from "react";

function App() {
  const title = "Мой каталог фильмов";

  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Matrix",
      year: 1999,
      genre: "Фантастика",
      rating: 8.7,
      country: "США",
      isFavorite: false,
    },
    {
      id: 2,
      title: "Начало",
      year: 2010,
      genre: "Фантастика",
      rating: 8.8,
      country: "США",
      isFavorite: false,
    },
    {
      id: 3,
      title: "Интерстеллар",
      year: 2014,
      genre: "Фантастика",
      rating: 8.7,
      country: "США",
      isFavorite: false,
    },
    {
      id: 4,
      title: "Project Hail Mary",
      year: 2026,
      genre: "Приключения",
      rating: 8.2,
      country: "США",
      isFavorite: false,
    },
    {
      id: 5,
      title: "Avatar",
      year: 2009,
      genre: "Фантастика",
      rating: 7.9,
      country: "США",
      isFavorite: false,
    },
    {
      id: 6,
      title: "Паразиты",
      year: 2019,
      genre: "Триллер",
      rating: 8.5,
      country: "Южная Корея",
      isFavorite: false,
    },
    {
      id: 7,
      title: "1+1",
      year: 2011,
      genre: "Драма",
      rating: 8.5,
      country: "Франция",
      isFavorite: false,
    },
    {
      id: 8,
      title: "Гладиатор",
      year: 2000,
      genre: "Боевик",
      rating: 8.5,
      country: "США",
      isFavorite: false,
    },
  ]);

  const [deletedCount, setDeletedCount] = useState(0);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  function handleDelete(id) {
    setMovies((prevMovies) =>
      prevMovies.filter((movie) => movie.id !== id)
    );
    setDeletedCount((prev) => prev + 1);
  }

  function handleToggleFavorite(id) {
    setMovies((prevMovies) =>
      prevMovies.map((movie) =>
        movie.id === id
          ? { ...movie, isFavorite: !movie.isFavorite }
          : movie
      )
    );
  }

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesGenre =
      genre === "all" || movie.genre === genre;

    const matchesFavorite =
      !favoritesOnly || movie.isFavorite;

    return matchesSearch && matchesGenre && matchesFavorite;
  });

  return (
    <main>
      <h1>{title}</h1>

      <input
        type="text"
        placeholder="Поиск фильма"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <select
        value={genre}
        onChange={(event) => setGenre(event.target.value)}
      >
        <option value="all">Все жанры</option>
        <option value="Фантастика">Фантастика</option>
        <option value="Боевик">Боевик</option>
        <option value="Триллер">Триллер</option>
        <option value="Драма">Драма</option>
        <option value="Приключения">Приключения</option>
      </select>

      <label className="favorite-filter">
        <input
          type="checkbox"
          checked={favoritesOnly}
          onChange={(event) =>
            setFavoritesOnly(event.target.checked)
          }
        />
        Только избранные
      </label>

      <p>Фильмов в каталоге: {movies.length}</p>
      <p>Удалено фильмов: {deletedCount}</p>

      <hr />

      <p>Найдено фильмов: {filteredMovies.length}</p>

      {filteredMovies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
        />
      ))}
    </main>
  );
}

export default App;
