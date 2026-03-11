'use client';

import { tokens } from '@/lib/tokens';

type ContainerProps = {
  children: React.ReactNode;
};

export function Container({ children }: ContainerProps) {
  return (
    <div
      style={{
        maxWidth: tokens.container.maxWidth,
        margin: '0 auto',
        padding: `0 ${tokens.spacing.lg}`,
        width: '100%',
      }}
    >
      {children}
    </div>
  );
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main
      style={{
        minHeight: '100vh',
        background: tokens.colors.bg.light,
        paddingBottom: '100px',
      }}
    >
      {children}
    </main>
  );
}
