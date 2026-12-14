import { Button } from './Button';

export default {
  title: 'Atoms/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'icon', 'theme'] },
    size: { control: 'select', options: ['sm', 'md'] },
  },
};

export const Primary = { args: { children: 'Додати', variant: 'primary' } };
export const Secondary = { args: { children: 'Скинути', variant: 'secondary' } };
export const Disabled = { args: { children: 'Недоступно', variant: 'primary', disabled: true } };
