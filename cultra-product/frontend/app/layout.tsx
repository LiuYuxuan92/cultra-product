import './globals.css';
import type { Metadata } from 'next';

import { ProductStateProvider } from '@/components/product-state/product-state-provider';
import { ThemeProvider } from '@/components/theme/theme-provider';

export const metadata: Metadata = {
  title: 'C-Ultra',
  description: 'A premium meal-planning product prototype.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body>
        <ThemeProvider>
          <ProductStateProvider>{children}</ProductStateProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
