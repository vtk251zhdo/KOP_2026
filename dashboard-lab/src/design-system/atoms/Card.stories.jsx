import { Card } from './Card';

export default {
  title: 'Atoms/Card',
  component: Card,
  tags: ['autodocs'],
};

export const Default = {
  render: () => (
    <Card>
      <h3>Заголовок картки</h3>
      <p>Узгоджена поверхня для контенту застосунку.</p>
    </Card>
  ),
};
