import type { QuickAction } from '@/types/product';

export function QuickActionGrid({ items }: { items: readonly QuickAction[] }) {
  return (
    <div className="actionsGrid">
      {items.map((action) => (
        <article key={action.title} className="quickCard">
          <span className="quickTag">{action.tag}</span>
          <div>
            <b>{action.title}</b>
            <p>{action.desc}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
