import { Card } from '../atoms/Card';

export const KpiCard = ({ title, value, trend }) => (
  <Card as="article" className="ds-kpi-card">
    <p>{title}</p>
    <strong>{value}</strong>
    {trend && <span>{trend}</span>}
  </Card>
);
