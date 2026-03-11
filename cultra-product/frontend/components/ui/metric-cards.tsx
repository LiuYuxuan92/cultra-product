import type { MetricCard } from '@/types/product';

export function MetricCards({ items }: { items: readonly MetricCard[] }) {
  return (
    <div className="statsGrid">
      {items.map((metric) => (
        <article key={metric.label} className="statCard">
          <b>{metric.value}</b>
          <small>{metric.label}</small>
          <div className="trendTag">{metric.trend}</div>
        </article>
      ))}
    </div>
  );
}
