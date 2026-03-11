export type NavKey = 'home' | 'plan' | 'weekly' | 'shopping' | 'discover' | 'profile';

export type NavHref = '/' | '/plan' | '/weekly' | '/shopping' | '/recipe' | '/settings' | '/profile';

export type HeroAction = {
  href: NavHref;
  label: string;
  variant?: 'primary' | 'secondary';
};

export type HeroContent = {
  eyebrow: string;
  title: readonly string[];
  description: string;
  note: string;
};

export type SpotlightItem = {
  title: string;
  desc: string;
  time: string;
};

export type SpotlightBlock = {
  label: string;
  value: string;
  subtitle: string;
  checkpoints: readonly SpotlightItem[];
};

export type MetricCard = {
  value: string;
  label: string;
  trend: string;
};

export type Accent = 'ok' | 'warm';

export type StatusItem = {
  title: string;
  desc: string;
  status: string;
  accent: Accent;
};

export type QuickAction = {
  tag: string;
  title: string;
  desc: string;
};

export type ProductPageHeroProps = {
  activeNav: NavKey;
  dateLabel: string;
  pillLabel: string;
  hero: HeroContent;
  actions: readonly HeroAction[];
  spotlight: SpotlightBlock;
};
