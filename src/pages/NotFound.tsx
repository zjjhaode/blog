import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <p className="text-7xl font-bold text-accent dark:text-accent-dark">404</p>
      <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-gray-100">
        页面走丢了
      </h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">
        你访问的页面不存在，或已被移动。
      </p>
      <Link
        to="/"
        className="mt-8 inline-block rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white hover:opacity-90"
      >
        回到首页
      </Link>
    </div>
  );
}
