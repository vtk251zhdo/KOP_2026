import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const defaultFilters = {
  search: '',
  status: '',
  sort: '-averageRating',
};

export const useAnimeStore = create(
  persist(
    (set, get) => ({
      theme: 'light',
      filters: defaultFilters,
      favorites: [],
      chartType: 'bar',
      animeCache: [],

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
      setFilter: (name, value) =>
        set((state) => ({
          filters: { ...state.filters, [name]: value },
        })),
      resetFilters: () => set({ filters: defaultFilters }),

      toggleFavorite: (anime) =>
        set((state) => {
          const exists = state.favorites.some(
            (item) => String(item.mal_id) === String(anime.mal_id),
          );
          return {
            favorites: exists
              ? state.favorites.filter(
                  (item) => String(item.mal_id) !== String(anime.mal_id),
                )
              : [...state.favorites, { ...anime, mal_id: String(anime.mal_id) }],
          };
        }),
      setChartType: (chartType) => set({ chartType }),
      setAnimeCache: (animeCache) => set({ animeCache }),

      isFavorite: (id) =>
        get().favorites.some((item) => String(item.mal_id) === String(id)),
    }),
    {
      name: 'anime-dashboard-store',
      partialize: (state) => ({
        theme: state.theme,
        favorites: state.favorites,
        chartType: state.chartType,
      }),
    },
  ),
);

export const selectFilters = (state) => state.filters;
export const selectFavorites = (state) => state.favorites;
export const selectTheme = (state) => state.theme;
export const selectChartType = (state) => state.chartType;
export const selectAnimeCache = (state) => state.animeCache;
