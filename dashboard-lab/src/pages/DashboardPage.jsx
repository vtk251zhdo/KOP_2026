import DashboardContainer from '../components/DashboardContainer';
import { useAnimeStore, selectFavorites } from '../store/useAnimeStore';

const DashboardPage = () => {
  const favorites = useAnimeStore(selectFavorites);

  return (
    <section className="dashboard-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Бібліотека аніме</p>
          <h1>Панель огляду</h1>
        </div>
        <div className="live-status"><span></span> Обране: {favorites.length}</div>
      </div>
      <DashboardContainer />
    </section>
  );
};

export default DashboardPage;
