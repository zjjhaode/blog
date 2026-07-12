import { Link } from 'react-router-dom';
import type { CountedItem } from '../lib/types';

interface TagCloudProps {
  items: CountedItem[];
  /** 形如 "/tags" 或 "/category" 的路径前缀 */
  basePath: string;
}

/** 标签/分类云：圆角小药丸 + 计数 */
export default function TagCloud({ items, basePath }: TagCloudProps) {
  if (items.length === 0) {
    return <p className="text-sm text-gray-500 dark:text-gray-400">暂无内容</p>;
  }
  return (
    <div className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <Link
          key={item.name}
          to={`${basePath}/${encodeURIComponent(item.name)}`}
          className="group inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 transition-all hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300 dark:hover:border-accent-dark dark:hover:text-accent-dark"
        >
          <span>{item.name}</span>
          <span className="rounded-full bg-gray-100 px-1.5 text-xs text-gray-500 group-hover:bg-accent group-hover:text-white dark:bg-gray-800 dark:text-gray-400">
            {item.count}
          </span>
        </Link>
      ))}
    </div>
  );
}
