import type { HomeData } from '@/mock/home';

import { SectionHeader } from '@/components/home/section-header';

type QuickActionsProps = {
  actions: HomeData['quickActions'];
};

export function QuickActions({ actions }: QuickActionsProps) {
  return (
    <section className="sectionBlock">
      <SectionHeader title="快捷操作" subtitle="一键进入高频任务" />
      <div className="actionsGrid">
        {actions.map((action) => (
          <article key={action.title} className="quickCard">
            <span className="quickTag">{action.tag}</span>
            <div>
              <b>{action.title}</b>
              <p>{action.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
