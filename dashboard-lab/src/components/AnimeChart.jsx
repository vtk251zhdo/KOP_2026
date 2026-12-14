import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useAnimeStore, selectChartType } from '../store/useAnimeStore';
import { Card } from '../design-system/atoms/Card';
import { Button } from '../design-system/atoms/Button';

const getEpisodeDistribution = (data) => {
  const bins = [
    { name: '1–12', min: 1, max: 12, count: 0 },
    { name: '13–24', min: 13, max: 24, count: 0 },
    { name: '25–48', min: 25, max: 48, count: 0 },
    { name: '49–100', min: 49, max: 100, count: 0 },
    { name: '100+', min: 101, max: Infinity, count: 0 },
  ];

  data.forEach((anime) => {
    const episodes = anime.episodes;
    if (!episodes) return;
    const bin = bins.find((item) => episodes >= item.min && episodes <= item.max);
    if (bin) bin.count += 1;
  });

  return bins.map(({ name, count }) => ({ name, count }));
};

const ChartTooltip = ({ active, payload, label }) =>
  active && payload?.length ? (
    <div className="chart-tooltip">
      <strong>{label} епізодів</strong>
      <span>{payload[0].value} тайтлів</span>
    </div>
  ) : null;

const AnimeChart = ({ data }) => {
  const chartType = useAnimeStore(selectChartType);
  const setChartType = useAnimeStore((state) => state.setChartType);
  const chartData = getEpisodeDistribution(data);

  return (
    <Card as="section" className="chart-card">
      <div className="chart-header">
        <div>
          <p className="eyebrow">Аналітика вибірки</p>
          <h2>Розподіл за кількістю епізодів</h2>
        </div>
        <div className="chart-switch" aria-label="Тип графіка">
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className={chartType === 'bar' ? 'active' : ''}
            onClick={() => setChartType('bar')}
          >
            Стовпці
          </Button>
          <Button
            variant="ghost"
            size="sm"
            type="button"
            className={chartType === 'line' ? 'active' : ''}
            onClick={() => setChartType('line')}
          >
            Лінія
          </Button>
        </div>
      </div>

      <div className="chart-area">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} cursor={{ fill: 'var(--accent-soft)' }} />
              <Bar dataKey="count" fill="var(--accent)" radius={[6, 6, 0, 0]} maxBarSize={54} />
            </BarChart>
          ) : (
            <LineChart data={chartData} margin={{ top: 12, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="count" stroke="var(--accent)" strokeWidth={3} dot={{ r: 5, fill: 'var(--surface)', strokeWidth: 2 }} activeDot={{ r: 7 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default AnimeChart;
