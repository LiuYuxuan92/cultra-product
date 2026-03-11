'use client';

import { StatusBadge } from '@/components/ui/status-badge';

const options = [
  { status: '已锁定', accent: 'ok' as const },
  { status: '待确认', accent: 'warm' as const },
  { status: '备餐中', accent: 'warm' as const },
  { status: '微调中', accent: 'warm' as const }
];

export function StatusSelect({
  value,
  onChange
}: {
  value: { status: string; accent: 'ok' | 'warm' };
  onChange: (next: { status: string; accent: 'ok' | 'warm' }) => void;
}) {
  return (
    <label className="statusSelectWrap">
      <StatusBadge accent={value.accent}>{value.status}</StatusBadge>
      <select
        className="statusSelect"
        value={value.status}
        onChange={(e) => {
          const next = options.find((item) => item.status === e.target.value);
          if (next) onChange(next);
        }}
      >
        {options.map((option) => (
          <option key={option.status} value={option.status}>
            {option.status}
          </option>
        ))}
      </select>
    </label>
  );
}
