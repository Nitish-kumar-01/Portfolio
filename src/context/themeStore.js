import { createContext } from 'react';

export const THEMES = [
  { id: 'midnight', label: 'Midnight', swatch: '#22d3ee', isDark: true },
  { id: 'catppuccin', label: 'Catppuccin', swatch: '#cba6f7', isDark: true },
  { id: 'one-dark', label: 'One Dark', swatch: '#61afef', isDark: true },
  { id: 'dracula', label: 'Dracula', swatch: '#bd93f9', isDark: true },
  { id: 'light', label: 'Light', swatch: '#0891b2', isDark: false },
];

export const ThemeContext = createContext({
  theme: 'midnight',
  isDark: true,
  setTheme: () => {},
  toggleTheme: () => {},
});
