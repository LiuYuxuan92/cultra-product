import type { HomeData } from '@/mock/home';

import { SectionHeader } from '@/components/home/section-header';

type DashboardMetricsProps = {
  metrics: HomeData['metrics'];
};

export function DashboardMetrics({ metrics }: DashboardMetricsProps) {
  return (
    <section className="sectionBlock">
      <SectionHeader title="仪表盘" subtitle="今天的关键饮食指标" right="实时更新" />
      <div className="statsGrid">
        {metrics.map((metric) => (
          <article key={metric.label} className="statCard">
            <b>{metric.value}</b>
            <small>{metric.label}</small>
            <div className="trendTag">{metric.trend}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
