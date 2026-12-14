import { Select } from './Select';

export default {
  title: 'Atoms/Select',
  component: Select,
  tags: ['autodocs'],
};

export const Default = {
  args: { id: 'status', label: 'Статус' },
  render: (args) => (
    <Select {...args}>
      <option>Всі статуси</option>
      <option>Виходить зараз</option>
      <option>Завершено</option>
    </Select>
  ),
};
