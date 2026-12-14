import { Badge } from './Badge';

export default {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    tone: { control: 'select', options: ['neutral', 'success', 'danger'] },
  },
};

export const Neutral = { args: { children: 'TV', tone: 'neutral' } };
export const Success = { args: { children: 'Активно', tone: 'success', dot: true } };
export const Danger = { args: { children: 'Помилка', tone: 'danger', dot: true } };
