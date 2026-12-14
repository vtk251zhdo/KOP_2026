import { KpiCard } from './KpiCard';

export default {
  title: 'Molecules/KpiCard',
  component: KpiCard,
  tags: ['autodocs'],
};

export const Default = {
  args: {
    title: 'Середній рейтинг',
    value: '8.42',
    trend: 'У вибірці 15 тайтлів',
  },
};
