import { Spinner } from './Spinner';

export default {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export const Medium = { args: { size: 'md', label: 'Завантаження даних' } };
export const Large = { args: { size: 'lg', label: 'Завантаження сторінки' } };
