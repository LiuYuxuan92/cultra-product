// Design Tokens - C-Ultra Design System

export const tokens = {
  // Colors
  colors: {
    primary: '#bb4d22',
    primaryLight: '#ff9648',
    secondary: '#35a56e',
    accent: '#f2bc59',
    warn: '#d48e2c',
    
    // Semantic
    bg: { light: '#f7f3ee', dark: '#101318' },
    surface: { light: 'rgba(255,255,255,.78)', dark: 'rgba(26,31,40,.78)' },
    text: { light: '#1f1a17', dark: '#eef2f8' },
    muted: { light: '#74695f', dark: '#a7b0bc' },
    line: { light: 'rgba(108,73,36,.09)', dark: 'rgba(255,255,255,.08)' },
  },
  
  // Typography
  font: {
    family: 'Inter, "PingFang SC", system-ui, sans-serif',
    sizes: {
      xs: '.7rem',
      sm: '.8rem',
      base: '.9rem',
      lg: '1rem',
      xl: '1.1rem',
      '2xl': '1.3rem',
      '3xl': '1.5rem',
      '4xl': '2rem',
    }
  },
  
  // Spacing
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '24px',
    '2xl': '32px',
  },
  
  // Border Radius
  radius: {
    sm: '8px',
    md: '12px',
    lg: '16px',
    xl: '20px',
    '2xl': '24px',
    full: '999px',
  },
  
  // Shadows
  shadows: {
    sm: '0 4px 12px rgba(77,46,20,.08)',
    md: '0 10px 26px rgba(77,46,20,.09)',
    lg: '0 18px 42px rgba(77,46,20,.13)',
  },
  
  // Breakpoints
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
  
  // Container
  container: {
    maxWidth: '440px',  // Mobile first
    tablet: '720px',
    desktop: '1024px',
  }
};

// Helper function to get responsive value
export function responsive<T>(mobile: T, tablet?: T, desktop?: T) {
  return { mobile, tablet, desktop };
}
