import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { siteConfig } from '../../site.config';

const navItems: { to: string; label: string; end?: boolean }[] = [
  { to: '/', label: '首页', end: true },
  { to: '/tags', label: '标签' },
  { to: '/about', label: '关于' },
];

export default function Navbar() {
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200/70 bg-white/80 backdrop-blur dark:border-gray-800/70 dark:bg-gray-950/80">
      <nav className="container-page flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-gray-900 dark:text-gray-100"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent font-mono text-white">
            B
          </span>
          <span className="hidden sm:inline">{siteConfig.title}</span>
        </Link>

        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-gray-100 text-accent dark:bg-gray-800 dark:text-accent-dark'
                    : 'text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <a
            href="/rss.xml"
            title="RSS 订阅"
            className="ml-1 rounded-md px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-accent dark:text-gray-400 dark:hover:text-accent-dark"
          >
            RSS
          </a>

          <button
            onClick={toggle}
            aria-label="切换暗色模式"
            title="切换暗色模式"
            className="ml-1 grid h-9 w-9 place-items-center rounded-md text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function SunIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}
