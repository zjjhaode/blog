import { Link } from 'react-router-dom';
import { siteConfig } from '../../site.config';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-20 border-t border-gray-200 py-8 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
      <div className="container-page flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p>
          © {year} {siteConfig.author} · 用 Vite + React + Tailwind 搭建
        </p>
        <div className="flex items-center gap-4">
          <Link to="/about" className="hover:text-accent dark:hover:text-accent-dark">
            关于
          </Link>
          <a
            href="/rss.xml"
            className="hover:text-accent dark:hover:text-accent-dark"
          >
            RSS
          </a>
        </div>
      </div>
    </footer>
  );
}
