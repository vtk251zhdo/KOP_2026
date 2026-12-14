import { Input } from './Input';

export default {
  title: 'Atoms/Input',
  component: Input,
  tags: ['autodocs'],
};

export const Default = { args: { id: 'search', label: 'Пошук', placeholder: 'Введіть назву...' } };
export const WithValue = { args: { id: 'title', label: 'Назва', defaultValue: 'Naruto' } };
