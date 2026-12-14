import { useAnimeStore, selectFilters } from '../store/useAnimeStore';

const FilterForm = () => {
  const filters = useAnimeStore(selectFilters);
  const setFilter = useAnimeStore((state) => state.setFilter);
  const resetFilters = useAnimeStore((state) => state.resetFilters);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilter(name, value);
  };

  return (
    <form className="filter-form" onSubmit={(event) => event.preventDefault()}>
      <div className="filter-field">
        <label htmlFor="search">Пошук за назвою</label>
        <input
          id="search"
          name="search"
          type="text"
          placeholder="Наприклад: Naruto..."
          value={filters.search}
          onChange={handleChange}
        />
      </div>

      <div className="filter-field">
        <label htmlFor="status">Статус</label>
        <select name="status" id="status" value={filters.status} onChange={handleChange}>
          <option value="">Всі статуси</option>
          <option value="current">Виходить зараз</option>
          <option value="finished">Завершено</option>
          <option value="upcoming">Анонс</option>
        </select>
      </div>

      <div className="filter-field">
        <label htmlFor="sort">Сортування</label>
        <select name="sort" id="sort" value={filters.sort} onChange={handleChange}>
          <option value="-averageRating">За рейтингом (спадання)</option>
          <option value="averageRating">За рейтингом (зростання)</option>
          <option value="-createdAt">Найновіші</option>
        </select>
      </div>

      <button type="button" className="reset-button" onClick={resetFilters}>
        Скинути фільтри
      </button>
    </form>
  );
};

export default FilterForm;