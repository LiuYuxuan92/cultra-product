'use client';

import { useTheme } from '@/components/theme/theme-provider';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="themeButton" type="button" aria-label="切换主题" onClick={toggleTheme}>
      {theme === 'dark' ? '🌞' : '🌗'}
    </button>
  );
}
