import DashboardContainer from '../components/DashboardContainer';

const DashboardPage = () => (
  <section className="dashboard-page">
    <div className="page-heading">
      <div>
        <p className="eyebrow">Бібліотека аніме</p>
        <h1>Панель огляду</h1>
      </div>
      <div className="live-status"><span></span> Дані оновлено</div>
    </div>
    <DashboardContainer />
  </section>
);

export default DashboardPage;
