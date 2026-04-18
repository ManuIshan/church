'use client';

export default function StatCard({
  title,
  value,
  subtitle,
  icon,
  color
}) {
  return (
    <div className="stat-card">

      <div className="stat-top">
        <p>{title}</p>
        <span style={{ color }}>{icon}</span>
      </div>

      <h2>{value}</h2>

      {subtitle && <span className="stat-sub">{subtitle}</span>}

    </div>
  );
}