import { Button } from '../atoms/Button';
import { Input } from '../atoms/Input';
import { Select } from '../atoms/Select';
import { Card } from '../atoms/Card';

export const FilterPanel = ({ filters, onChange, onReset }) => (
  <Card as="form" className="ds-filter-panel" onSubmit={(event) => event.preventDefault()}>
    <Input
      id="search"
      name="search"
      label="Пошук за назвою"
      placeholder="Наприклад: Naruto..."
      value={filters.search}
      onChange={onChange}
    />
    <Select id="status" name="status" label="Статус" value={filters.status} onChange={onChange}>
      <option value="">Всі статуси</option>
      <option value="current">Виходить зараз</option>
      <option value="finished">Завершено</option>
      <option value="upcoming">Анонс</option>
    </Select>
    <Select id="sort" name="sort" label="Сортування" value={filters.sort} onChange={onChange}>
      <option value="-averageRating">За рейтингом (спадання)</option>
      <option value="averageRating">За рейтингом (зростання)</option>
      <option value="-createdAt">Найновіші</option>
    </Select>
    <Button variant="secondary" onClick={onReset}>Скинути фільтри</Button>
  </Card>
);
