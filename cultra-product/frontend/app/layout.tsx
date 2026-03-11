import './globals.css';
import type { Metadata } from 'next';

import { PWAProvider } from '@/components/pwa/pwa-provider';
import { AuthProvider } from '@/components/auth/auth-provider';
import { ProductStateProvider } from '@/components/product-state/product-state-provider';
import { ThemeProvider } from '@/components/theme/theme-provider';

export const metadata: Metadata = {
  title: 'C-Ultra',
  description: '智能饮食计划助手 - 科学搭配，均衡营养',
  manifest: '/manifest.json',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body>
        <ThemeProvider>
          <PWAProvider>
            <AuthProvider>
              <ProductStateProvider>{children}</ProductStateProvider>
            </AuthProvider>
          </PWAProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
