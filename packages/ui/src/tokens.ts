export const tokens = {
  colors: {
    light: {
      background: '#f7f5f1',
      surface: '#ffffff',
      textPrimary: '#1e1b18',
      textSecondary: '#6e665f',
      border: '#ded8d0',
      accent: '#7a4d2a',
      accentContrast: '#fffaf5',
    },
    dark: {
      background: '#171513',
      surface: '#24211e',
      textPrimary: '#f7f1ea',
      textSecondary: '#b8ada2',
      border: '#49423b',
      accent: '#dca36f',
      accentContrast: '#21150d',
    },
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  radius: {
    sm: '0.375rem',
    md: '0.75rem',
    lg: '1.25rem',
  },
  layout: {
    contentMaxWidth: '56rem',
    introMaxWidth: '34rem',
    previewMaxWidth: '28rem',
    heroPadding: '8rem 2rem',
  },
} as const;

export type ThemeMode = keyof typeof tokens.colors;

export function createTheme(mode: ThemeMode) {
  return {
    colors: tokens.colors[mode],
    spacing: tokens.spacing,
    radius: tokens.radius,
    layout: tokens.layout,
  };
}
