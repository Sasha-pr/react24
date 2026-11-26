import ShowPage from "./components/ShowPage";
import MovieCard from "./components/MovieCard";
import { useState } from "react";

function App() {
  const title = "Мой каталог сериалов";

  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Во все тяжкие",
      year: 2008,
      genre: "Драма",
      rating: 9.5,
      country: "США",
      isFavorite: false,
      creator: "Винс Гиллиган",
      seasons: 5,
      episodes: 62,
      duration: "47–58 минут",
      status: "Завершён",
      endYear: 2013,
      description:
        "Учитель химии Уолтер Уайт узнаёт о тяжёлой болезни и решает заняться производством запрещённых веществ, чтобы обеспечить будущее своей семьи. Вместе с бывшим учеником Джесси Пинкманом он постепенно погружается в опасный мир преступности.",
      actors: "Брайан Крэнстон, Аарон Пол, Анна Ганн",
      platform: "AMC",
    },
    {
      id: 2,
      title: "Друзья",
      year: 1994,
      genre: "Комедия",
      rating: 8.9,
      country: "США",
      isFavorite: false,
      creator: "Дэвид Крейн, Марта Кауффман",
      seasons: 10,
      episodes: 236,
      duration: "22–23 минуты",
      status: "Завершён",
      endYear: 2004,
      description:
        "История шестерых друзей, которые живут в Нью-Йорке, строят карьеру, влюбляются и вместе проходят через разные жизненные ситуации. Сериал рассказывает о дружбе, отношениях и взрослении.",
      actors: "Дженнифер Энистон, Кортни Кокс, Лиза Кудроу, Мэтт Леблан",
      platform: "NBC",
    },
    {
      id: 3,
      title: "Шерлок",
      year: 2010,
      genre: "Детектив",
      rating: 9.1,
      country: "Великобритания",
      isFavorite: false,
      creator: "Марк Гэтисс, Стивен Моффат",
      seasons: 4,
      episodes: 13,
      duration: "Около 90 минут",
      status: "Завершён",
      endYear: 2017,
      description:
        "Современная версия историй о знаменитом детективе Шерлоке Холмсе. Вместе с доктором Ватсоном он расследует сложные преступления в современном Лондоне, используя наблюдательность и логическое мышление.",
      actors: "Бенедикт Камбербэтч, Мартин Фриман",
      platform: "BBC",
    },
    {
      id: 4,
      title: "Игра престолов",
      year: 2011,
      genre: "Фэнтези",
      rating: 9.2,
      country: "США",
      isFavorite: false,
      creator: "Дэвид Бениофф, Д. Б. Уайсс",
      seasons: 8,
      episodes: 73,
      duration: "50–80 минут",
      status: "Завершён",
      endYear: 2019,
      description:
        "Несколько знатных семей борются за власть над вымышленным континентом Вестерос. Политические интриги, союзы и противостояния переплетаются с древними легендами и появлением опасной угрозы.",
      actors: "Эмилия Кларк, Кит Харингтон, Питер Динклэйдж",
      platform: "HBO",
    },
    {
      id: 5,
      title: "Чернобыль",
      year: 2019,
      genre: "Драма",
      rating: 9.3,
      country: "США, Великобритания",
      isFavorite: false,
      creator: "Крэйг Мейзин",
      seasons: 1,
      episodes: 5,
      duration: "Около 60 минут",
      status: "Завершён",
      endYear: 2019,
      description:
        "Историческая драма о событиях аварии на Чернобыльской атомной электростанции в 1986 году. Сериал показывает работу специалистов, последствия катастрофы и усилия людей, которые пытались справиться с её последствиями.",
      actors: "Джаред Харрис, Стеллан Скарсгард, Эмили Уотсон",
      platform: "HBO",
    },
    {
      id: 6,
      title: "Ход королевы",
      year: 2020,
      genre: "Драма",
      rating: 8.5,
      country: "США",
      isFavorite: false,
      creator: "Скотт Фрэнк",
      seasons: 1,
      episodes: 7,
      duration: "46–67 минут",
      status: "Завершён",
      endYear: 2020,
      description:
        "История талантливой шахматистки Бет Хармон, которая проходит путь от детского дома до участия в международных шахматных турнирах. На этом пути ей предстоит справляться с трудностями и доказывать своё мастерство.",
      actors: "Аня Тейлор-Джой, Билл Кэмп, Мозес Ингрэм",
      platform: "Netflix",
    },
    {
      id: 7,
      title: "Офис",
      year: 2005,
      genre: "Комедия",
      rating: 9.0,
      country: "США",
      isFavorite: false,
      creator: "Грег Дэниелс",
      seasons: 9,
      episodes: 201,
      duration: "Около 22 минут",
      status: "Завершён",
      endYear: 2013,
      description:
        "Комедийный сериал в формате псевдодокументального фильма о повседневной жизни сотрудников небольшого офиса компании по продаже бумаги. Герои сталкиваются с рабочими задачами, забавными ситуациями и личными проблемами.",
      actors: "Стив Карелл, Джон Красински, Дженна Фишер",
      platform: "NBC",
    },
    {
      id: 8,
      title: "Мейр из Исттауна",
      year: 2021,
      genre: "Детектив",
      rating: 8.4,
      country: "США",
      isFavorite: false,
      creator: "Брэд Ингелсби",
      seasons: 1,
      episodes: 7,
      duration: "Около 60 минут",
      status: "Завершён",
      endYear: 2021,
      description:
        "Детектив небольшого городка расследует сложное преступление, одновременно пытаясь справиться с личными проблемами и напряжёнными отношениями с окружающими.",
      actors: "Кейт Уинслет, Джулианна Николсон, Эван Питерс",
      platform: "HBO",
    },
  ]);

  const [deletedCount, setDeletedCount] = useState(0);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedShow, setSelectedShow] = useState(null);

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

    if (selectedShow && selectedShow.id === id) {
      setSelectedShow((prevShow) => ({
        ...prevShow,
        isFavorite: !prevShow.isFavorite,
      }));
    }
  }

  function handleShowClick(id) {
    const show = movies.find((movie) => movie.id === id);

    setSelectedShow(show);
  }

  function handleBack() {
    setSelectedShow(null);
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

  if (selectedShow) {
    return (
      <ShowPage
        show={selectedShow}
        onBack={handleBack}
        onToggleFavorite={handleToggleFavorite}
      />
    );
  }

  return (
    <main>
      <h1>{title}</h1>

      <input
        type="text"
        placeholder="Поиск сериала"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <select
        value={genre}
        onChange={(event) => setGenre(event.target.value)}
      >
        <option value="all">Все жанры</option>
        <option value="Драма">Драма</option>
        <option value="Комедия">Комедия</option>
        <option value="Детектив">Детектив</option>
        <option value="Фэнтези">Фэнтези</option>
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

      <p>Сериалов в каталоге: {movies.length}</p>
      <p>Удалено сериалов: {deletedCount}</p>

      <hr />

      <p>Найдено сериалов: {filteredMovies.length}</p>

      {filteredMovies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
          onShowClick={handleShowClick}
        />
      ))}
    </main>
  );
}

export default App;