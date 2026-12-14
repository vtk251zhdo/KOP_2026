import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAnimeStore, selectFavorites } from '../store/useAnimeStore';
import { Card } from '../design-system/atoms/Card';
import { Badge } from '../design-system/atoms/Badge';
import { Button } from '../design-system/atoms/Button';

const AnimeTable = ({ data }) => {
  const [sortConfig, setSortConfig] = useState({ key: 'rank', direction: 'asc' });
  const favorites = useAnimeStore(selectFavorites);
  const toggleFavorite = useAnimeStore((state) => state.toggleFavorite);

  const sortedAnime = [...data].sort((a, b) => {
    let aValue = a[sortConfig.key];
    let bValue = b[sortConfig.key];

    if (aValue === null) aValue = 0;
    if (bValue === null) bValue = 0;

    if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return ' ↕';
    return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
  };

  return (
    <Card as="div" className="table-card">
      <table className="anime-table">
        <thead>
          <tr>
            <th onClick={() => requestSort('rank')}>Ранг{getSortIcon('rank')}</th>
            <th onClick={() => requestSort('title')}>Назва{getSortIcon('title')}</th>
            <th onClick={() => requestSort('type')}>Тип{getSortIcon('type')}</th>
            <th onClick={() => requestSort('episodes')}>Епізоди{getSortIcon('episodes')}</th>
            <th onClick={() => requestSort('score')}>Оцінка{getSortIcon('score')}</th>
            <th aria-label="Обране">Обране</th>
            <th aria-label="Перехід"> </th>
          </tr>
        </thead>
        <tbody>
          {sortedAnime.map((anime) => (
            <tr key={anime.mal_id}>
              <td><span className="rank">#{anime.rank}</span></td>
              <td>
                <Link className="anime-name" to={`/item/${anime.mal_id}`}>
                  {anime.title_english || anime.title}
                </Link>
              </td>
              <td><Badge tone="neutral">{anime.type || '—'}</Badge></td>
              <td>{anime.episodes || 'Триває'}</td>
              <td><span className="score">★ {anime.score ? anime.score.toFixed(1) : '—'}</span></td>
              <td>
                <Button
                  variant="icon"
                  size="sm"
                  className={`favorite-button ${favorites.some((item) => String(item.mal_id) === String(anime.mal_id)) ? 'active' : ''}`}
                  onClick={() => toggleFavorite(anime)}
                  aria-label={favorites.some((item) => String(item.mal_id) === String(anime.mal_id)) ? 'Видалити з обраного' : 'Додати в обране'}
                >
                  {favorites.some((item) => String(item.mal_id) === String(anime.mal_id)) ? '★' : '☆'}
                </Button>
              </td>
              <td><Link className="row-arrow" to={`/item/${anime.mal_id}`} aria-label={`Деталі: ${anime.title}`}>→</Link></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
};

export default AnimeTable;