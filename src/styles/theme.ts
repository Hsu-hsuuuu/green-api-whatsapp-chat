export const theme = {
  colors: {
    text: '#17243d',
    surface: '#fff',
    accent: '#2763e8',
    background: '#eef4fc',
    muted: '#566781',
    border: '#dce4ef',
    field: '#f7f9fc',
    danger: '#b42336',
  },
  fontFamily: 'system-ui, sans-serif',
} as const;

type AppTheme = typeof theme;

declare module 'styled-components' {
  interface DefaultTheme {
    colors: AppTheme['colors'];
    fontFamily: AppTheme['fontFamily'];
  }
}
