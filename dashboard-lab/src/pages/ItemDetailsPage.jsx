import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useAnimeStore, selectFavorites } from '../store/useAnimeStore';
import { Card } from '../design-system/atoms/Card';
import { Button } from '../design-system/atoms/Button';
import { Spinner } from '../design-system/atoms/Spinner';

const ItemDetailsPage = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const favorites = useAnimeStore(selectFavorites);
  const toggleFavorite = useAnimeStore((state) => state.toggleFavorite);
  const isFavorite = favorites.some((item) => String(item.mal_id) === String(id));

  useEffect(() => {
    let active = true;

    const loadItem = async () => {
      setLoading(true);
      setError(null);
      setItem(null);

      try {
        const response = await fetch(`https://kitsu.io/api/edge/anime/${encodeURIComponent(id)}`);
        if (!response.ok) throw new Error(response.status === 404 ? 'Елемент не знайдено' : 'Не вдалося завантажити дані');
        const result = await response.json();
        if (active) setItem(result.data);
      } catch (requestError) {
        if (active) setError(requestError.message);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadItem();
    return () => { active = false; };
  }, [id]);

  if (loading) return <Card as="div" className="details-state"><Spinner size="lg" /><p>Завантаження деталей...</p></Card>;

  if (error || !item) {
    return (
      <Card as="div" className="details-state not-found">
        <span className="state-code">404</span>
        <h1>Аніме не знайдено</h1>
        <p>Елемента з ідентифікатором <strong>{id}</strong> немає в каталозі.</p>
        <Link className="button-link" to="/">← Назад до каталогу</Link>
      </Card>
    );
  }

  const attributes = item.attributes;
  const poster = attributes.posterImage?.large || attributes.posterImage?.original;
  const title = attributes.titles?.en || attributes.canonicalTitle;
  const description = attributes.synopsis || 'Опис для цього тайтлу відсутній.';
  const favoriteAnime = {
    mal_id: Number(id),
    rank: 0,
    title,
    title_english: title,
    type: attributes.showType,
    episodes: attributes.episodeCount,
    score: parseFloat(attributes.averageRating) / 10 || 0,
  };

  return (
    <article className="details-page">
      <Link className="back-link" to="/">← Назад до каталогу</Link>

      <div className="details-hero">
        <div className="poster-wrap">
          {poster ? <img src={poster} alt={title} /> : <div className="poster-placeholder">A</div>}
        </div>

        <div className="details-summary">
          <p className="eyebrow">{attributes.showType || 'Аніме'} · {attributes.status || 'Статус невідомий'}</p>
          <h1>{title}</h1>
          {attributes.titles?.ja_jp && <p className="original-title">{attributes.titles.ja_jp}</p>}
          <Button
            variant={isFavorite ? 'primary' : 'secondary'}
            size="md"
            type="button"
            className={`details-favorite ${isFavorite ? 'active' : ''}`}
            onClick={() => toggleFavorite(favoriteAnime)}
          >
            <span aria-hidden="true">{isFavorite ? '★' : '☆'}</span>
            {isFavorite ? 'В обраному' : 'Додати в обране'}
          </Button>

          <div className="details-stats">
            <div><span>Рейтинг</span><strong>★ {attributes.averageRating ? (parseFloat(attributes.averageRating) / 10).toFixed(1) : '—'}</strong></div>
            <div><span>Епізоди</span><strong>{attributes.episodeCount || '—'}</strong></div>
            <div><span>Ранг</span><strong>{attributes.ratingRank ? `#${attributes.ratingRank}` : '—'}</strong></div>
          </div>

          <p className="description">{description}</p>

          <dl className="detail-grid">
            <div><dt>Статус виходу</dt><dd>{attributes.status || '—'}</dd></div>
            <div><dt>Початок показу</dt><dd>{attributes.startDate || '—'}</dd></div>
            <div><dt>Кінець показу</dt><dd>{attributes.endDate || '—'}</dd></div>
            <div><dt>Клас віку</dt><dd>{attributes.ageRating || '—'} {attributes.ageRatingGuide || ''}</dd></div>
          </dl>
        </div>
      </div>
    </article>
  );
};

export default ItemDetailsPage;
