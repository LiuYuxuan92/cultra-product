import Link from 'next/link';

import type { NavHref, NavKey } from '@/types/product';

const navItems: { href: NavHref; label: string; key: NavKey }[] = [
  { href: '/', label: '首页', key: 'home' },
  { href: '/plan', label: '计划', key: 'plan' },
  { href: '/weekly', label: '周视图', key: 'weekly' },
  { href: '/shopping', label: '采购', key: 'shopping' },
  { href: '/recipe', label: '发现', key: 'discover' },
  { href: '/settings', label: '我的', key: 'profile' }
];

export function ProductNav({ active }: { active: NavKey }) {
  return (
    <div className="bottomWrap">
      <nav className="bottomNav" aria-label="产品导航">
        {navItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={item.key === active ? 'navItem navItemActive navLink' : 'navItem navLink'}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
