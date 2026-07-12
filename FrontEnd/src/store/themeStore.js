import { create } from 'zustand';



const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem('ecosphere-ui-theme');
  if (stored === 'dark' || stored === 'light') return stored;
  return 'light'; // Default to light theme explicitly
};

const applyTheme = (theme) => {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ecosphere-ui-theme', theme);
};

const useThemeStore = create((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'light' ? 'dark' : 'light';
      applyTheme(next);
      return { theme: next };
    }),
  setTheme: (theme) => {
    applyTheme(theme);
    set({ theme });
  },
}));

// Apply theme immediately on import
applyTheme(getInitialTheme());

export default useThemeStore;
