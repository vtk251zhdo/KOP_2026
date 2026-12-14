const KpiCard = ({ title, value, trend }) => {
  return (
    <div className="kpi-card">
      <p>{title}</p>
      <strong>{value}</strong>
      {trend && <span>{trend}</span>}
    </div>
  );
};

export default KpiCard;