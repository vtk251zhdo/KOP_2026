import { FilterPanel } from './FilterPanel';

export default {
  title: 'Organisms/FilterPanel',
  component: FilterPanel,
  tags: ['autodocs'],
};

export const Default = {
  args: {
    filters: { search: '', status: '', sort: '-averageRating' },
    onChange: () => {},
    onReset: () => {},
  },
};
