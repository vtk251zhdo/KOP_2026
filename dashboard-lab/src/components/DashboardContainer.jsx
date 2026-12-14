import { useEffect, useMemo } from 'react';
import KpiCard from './KpiCard';
import AnimeTable from './AnimeTable';
import FilterForm from './FilterForm';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import AnimeChart from './AnimeChart';
import { useAnimeStore, selectFilters } from '../store/useAnimeStore';
import { Spinner } from '../design-system/atoms/Spinner';
import { Card } from '../design-system/atoms/Card';

const DashboardContainer = () => {
  const filters = useAnimeStore(selectFilters);
  const setAnimeCache = useAnimeStore((state) => state.setAnimeCache);
  const debouncedSearch = useDebounce(filters.search, 500);

  const apiUrl = useMemo(() => {
    let url = `https://kitsu.io/api/edge/anime?page[limit]=15&sort=${filters.sort}`;
    
    if (debouncedSearch) {
      url += `&filter[text]=${encodeURIComponent(debouncedSearch)}`;
    }
    if (filters.status) {
      url += `&filter[status]=${filters.status}`;
    }
    
    return url;
  }, [debouncedSearch, filters.status, filters.sort]);

  const { data, loading, error } = useFetch(apiUrl);

  useEffect(() => {
    if (!loading && !error) setAnimeCache(data);
  }, [data, loading, error, setAnimeCache]);

  const topAnime = data?.length > 0 ? data.reduce((prev, current) => (prev.score > current.score ? prev : current)) : null;
  const avgScore = data?.length > 0 ? (data.reduce((acc, anime) => acc + anime.score, 0) / data.length).toFixed(2) : 0;
  const tvSeriesCount = data?.length > 0 ? data.filter(anime => anime.type === 'TV').length : 0;

  return (
    <div>
      {}
      <FilterForm />

      {}
      {loading && <Card as="div" className="loading-state"><Spinner size="lg" /><p>Завантаження каталогу...</p></Card>}
      {error && <Card as="div" className="empty-state">Не вдалося завантажити дані: {error}</Card>}
      {!loading && !error && data.length === 0 && <Card as="div" className="empty-state">Нічого не знайдено за цими фільтрами.</Card>}

      {}
      {!loading && !error && data.length > 0 && (
        <>
          <div className="kpi-grid">
            <KpiCard title="Найкраще у вибірці" value={topAnime?.title || '-'} trend={topAnime ? `⭐ ${topAnime.score}` : ''} />
            <KpiCard title="Середній рейтинг" value={avgScore} trend="Live" />
            <KpiCard title="TV Серіалів" value={tvSeriesCount} trend={`З ${data.length} тайтлів`} />
          </div>
          <AnimeChart data={data} />
          <AnimeTable data={data} />
        </>
      )}
    </div>
  );
};

export default DashboardContainer;