function ShowPage({ show, onBack, onToggleFavorite }) {
  return (
    <main className="show-page">
      <button className="back-button" onClick={onBack}>
        ← Назад к каталогу
      </button>

      <div className="show-header">
        <h1>{show.title}</h1>

        <p className="show-subtitle">
          {show.year} {show.endYear ? `— ${show.endYear}` : ""}
          {" • "}
          {show.country}
        </p>
      </div>

      <div className="show-info">
        <h2>Информация о сериале</h2>

        <div className="show-info-grid">
          <div className="show-info-item">
            <span>Жанр</span>
            <strong>{show.genre}</strong>
          </div>

          <div className="show-info-item">
            <span>Рейтинг</span>
            <strong>★ {show.rating}</strong>
          </div>

          <div className="show-info-item">
            <span>Год выпуска</span>
            <strong>{show.year}</strong>
          </div>

          <div className="show-info-item">
            <span>Страна</span>
            <strong>{show.country}</strong>
          </div>

          <div className="show-info-item">
            <span>Количество сезонов</span>
            <strong>{show.seasons}</strong>
          </div>

          <div className="show-info-item">
            <span>Количество серий</span>
            <strong>{show.episodes}</strong>
          </div>

          <div className="show-info-item">
            <span>Продолжительность серии</span>
            <strong>{show.duration}</strong>
          </div>

          <div className="show-info-item">
            <span>Статус</span>
            <strong>{show.status}</strong>
          </div>

          <div className="show-info-item">
            <span>Создатель</span>
            <strong>{show.creator}</strong>
          </div>

          <div className="show-info-item">
            <span>Телеканал / платформа</span>
            <strong>{show.platform}</strong>
          </div>
        </div>

        <div className="show-description">
          <h2>Описание</h2>
          <p>{show.description}</p>
        </div>

        <div className="show-actors">
          <h2>Главные актёры</h2>
          <p>{show.actors}</p>
        </div>

        <div className="show-buttons">
          <button
            onClick={() => onToggleFavorite(show.id)}
          >
            {show.isFavorite
              ? "★ Убрать из избранного"
              : "☆ Добавить в избранное"}
          </button>
        </div>
      </div>
    </main>
  );
}

export default ShowPage;