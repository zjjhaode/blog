import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import type { ReactNode } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextValue {
  /** 当前主题 */
  theme: Theme;
  /** 是否为暗色，等价于 theme === 'dark' */
  isDark: boolean;
  /** 切换明暗 */
  toggle: () => void;
  /** 直接设置主题 */
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** 读取首屏主题：index.html 的内联脚本已先把 class 写到了 <html> 上 */
function getInitialTheme(): Theme {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

interface ThemeProviderProps {
  children: ReactNode;
}

/**
 * 全局主题 Provider：在应用根部包裹一次，所有后代共享同一份主题状态。
 * 副作用（切换 <html> 的 dark 类、写入 localStorage）集中在此处。
 */
export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);
  const isDark = theme === 'dark';

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* localStorage 不可用时静默忽略 */
    }
  }, [isDark, theme]);

  const setTheme = useCallback((next: Theme) => setThemeState(next), []);
  const toggle = useCallback(
    () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
    []
  );

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, isDark, toggle, setTheme }),
    [theme, isDark, toggle, setTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/** 读取全局主题状态，必须在 <ThemeProvider> 内使用 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme 必须在 <ThemeProvider> 内使用');
  }
  return ctx;
}
