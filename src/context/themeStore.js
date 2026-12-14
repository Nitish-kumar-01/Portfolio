import { createContext } from 'react';

export const THEMES = [
  { id: 'midnight', label: 'Midnight', swatch: '#7aa2f7', isDark: true },
  { id: 'one-dark', label: 'One Dark Pro', swatch: '#61afef', isDark: true },
  { id: 'catppuccin', label: 'Catppuccin', swatch: '#cba6f7', isDark: true },
  { id: 'dracula', label: 'Dracula', swatch: '#bd93f9', isDark: true },
  { id: 'light', label: 'Paper Light', swatch: '#2563eb', isDark: false },
];

export const ThemeContext = createContext({
  theme: 'midnight',
  isDark: true,
  setTheme: () => {},
  toggleTheme: () => {},
});
