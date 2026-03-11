import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'C-Ultra',
  description: 'A premium meal-planning product prototype.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
