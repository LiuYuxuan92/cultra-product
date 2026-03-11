import Link from 'next/link';

const navItems = [
  { href: '/', label: '首页', key: 'home' },
  { href: '/plan', label: '计划', key: 'plan' },
  { href: '/weekly', label: '周视图', key: 'weekly' },
  { href: '/shopping', label: '采购', key: 'shopping' }
] as const;

export function ProductNav({ active }: { active: (typeof navItems)[number]['key'] }) {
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
