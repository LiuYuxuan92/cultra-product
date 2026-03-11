import type { Accent } from '@/types/product';

export function StatusBadge({ accent, children }: { accent: Accent; children: React.ReactNode }) {
  return <span className={accent === 'warm' ? 'labelWarm' : 'labelOk'}>{children}</span>;
}
