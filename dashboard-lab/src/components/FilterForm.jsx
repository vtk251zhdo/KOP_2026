import { useAnimeStore, selectFilters } from '../store/useAnimeStore';
import { FilterPanel } from '../design-system/organisms/FilterPanel';

const FilterForm = () => {
  const filters = useAnimeStore(selectFilters);
  const setFilter = useAnimeStore((state) => state.setFilter);
  const resetFilters = useAnimeStore((state) => state.resetFilters);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilter(name, value);
  };

  return (
    <FilterPanel filters={filters} onChange={handleChange} onReset={resetFilters} />
  );
};

export default FilterForm;