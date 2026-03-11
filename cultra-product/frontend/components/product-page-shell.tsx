import Link from 'next/link';
import type { ReactNode } from 'react';

import { ProductNav } from '@/components/product-nav';

type NavKey = 'home' | 'plan' | 'weekly' | 'shopping';

type HeroAction = {
  href: '/' | '/plan' | '/weekly' | '/shopping';
  label: string;
  variant?: 'primary' | 'secondary';
};

type ProductPageShellProps = {
  activeNav: NavKey;
  dateLabel: string;
  pillLabel: string;
  eyebrow: string;
  title: readonly string[];
  description: string;
  note: string;
  actions: readonly HeroAction[];
  aside: ReactNode;
  children: ReactNode;
};

export function ProductPageShell({
  activeNav,
  dateLabel,
  pillLabel,
  eyebrow,
  title,
  description,
  note,
  actions,
  aside,
  children
}: ProductPageShellProps) {
  return (
    <main className="appShell">
      <section className="heroPanel pageHeroPanel">
        <div className="topbar">
          <div className="brand">
            <div className="badge">C</div>
            <div>
              <h1 className="brandTitle">C-Ultra</h1>
              <p className="subtle">高级饮食计划台</p>
            </div>
          </div>
          <button className="themeButton" type="button" aria-label="切换主题">
            🌗
          </button>
        </div>

        <div className="datePill">
          <span>{pillLabel}</span>
          <strong>{dateLabel}</strong>
        </div>

        <div className="heroGrid">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="heroTitle">
              {title.map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </h2>
            <p className="heroDesc">{description}</p>
            <div className="heroActions">
              {actions.map((action) => (
                <Link
                  key={action.href}
                  href={action.href}
                  className={action.variant === 'secondary' ? 'btnSecondary btnLink' : 'btnPrimary btnLink'}
                >
                  {action.label}
                </Link>
              ))}
            </div>
            <div className="heroNote">{note}</div>
          </div>

          <div className="plannerCard pageAsideCard">{aside}</div>
        </div>
      </section>

      {children}

      <ProductNav active={activeNav} />
    </main>
  );
}
