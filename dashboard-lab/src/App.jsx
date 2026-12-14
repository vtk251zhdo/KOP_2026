import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import DashboardPage from './pages/DashboardPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import { useAnimeStore, selectTheme } from './store/useAnimeStore';
import { Button } from './design-system/atoms/Button';
import { Card } from './design-system/atoms/Card';

const AppShell = () => {
  const theme = useAnimeStore(selectTheme);
  const toggleTheme = useAnimeStore((state) => state.toggleTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Повернутися на головну">
          <span className="brand-mark">A</span>
          <span>ANIME<span>DEX</span></span>
        </Link>
        <Button variant="theme" className="theme-toggle" type="button" onClick={toggleTheme}>
          <span aria-hidden="true">{theme === 'light' ? '◐' : '☀'}</span>
          {theme === 'light' ? 'Темна тема' : 'Світла тема'}
        </Button>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/item/:id" element={<ItemDetailsPage />} />
          <Route path="*" element={<Card as="div" className="not-found"><h1>Сторінку не знайдено</h1><Link className="button-link" to="/">На головну</Link></Card>} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;