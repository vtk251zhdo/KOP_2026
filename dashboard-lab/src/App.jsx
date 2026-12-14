import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import ItemDetailsPage from './pages/ItemDetailsPage';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import { FilterProvider } from './contexts/FilterContext';

const AppShell = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Повернутися на головну">
          <span className="brand-mark">A</span>
          <span>ANIME<span>DEX</span></span>
        </Link>
        <button className="theme-toggle" type="button" onClick={toggleTheme}>
          <span aria-hidden="true">{theme === 'light' ? '◐' : '☀'}</span>
          {theme === 'light' ? 'Темна тема' : 'Світла тема'}
        </button>
      </header>

      <main className="main-content">
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/item/:id" element={<ItemDetailsPage />} />
          <Route path="*" element={<div className="not-found"><h1>Сторінку не знайдено</h1><Link className="button-link" to="/">На головну</Link></div>} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <FilterProvider>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </FilterProvider>
    </ThemeProvider>
  );
}

export default App;