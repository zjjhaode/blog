import { useMemo, useState } from 'react';
import { posts } from '../lib/posts';
import { siteConfig } from '../../site.config';
import PostCard from '../components/PostCard';

export default function Home() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="container-page py-10">
      <section className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
          {siteConfig.title}
        </h1>
        <p className="mt-3 text-gray-600 dark:text-gray-400">
          {siteConfig.description}
        </p>
      </section>

      <div className="mb-8">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索文章标题、摘要或标签…"
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-accent dark:border-gray-800 dark:bg-gray-900 dark:text-gray-100"
        />
      </div>

      <div className="space-y-4">
        {filtered.length > 0 ? (
          filtered.map((post) => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="py-12 text-center text-gray-500 dark:text-gray-400">
            没有匹配的文章
          </p>
        )}
      </div>
    </div>
  );
}
