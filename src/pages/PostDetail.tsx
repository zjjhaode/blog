import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import rehypeRaw from 'rehype-raw';
import { getPostBySlug, posts } from '../lib/posts';

export default function PostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          找不到这篇文章
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          它可能已被删除，或链接有误。
        </p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          ← 返回首页
        </Link>
      </div>
    );
  }

  // 相邻文章（上一篇 / 下一篇）
  const index = posts.findIndex((p) => p.slug === post.slug);
  const prev = index > 0 ? posts[index - 1] : null;
  const next = index < posts.length - 1 ? posts[index + 1] : null;

  return (
    <article className="container-page py-10">
      <Link
        to="/"
        className="mb-6 inline-block text-sm text-gray-500 transition-colors hover:text-accent dark:text-gray-400 dark:hover:text-accent-dark"
      >
        ← 返回首页
      </Link>

      <header className="mb-8 border-b border-gray-200 pb-6 dark:border-gray-800">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Link
            to={`/category/${encodeURIComponent(post.category)}`}
            className="rounded bg-gray-100 px-2 py-0.5 text-xs hover:text-accent dark:bg-gray-800 dark:hover:text-accent-dark"
          >
            {post.category}
          </Link>
          <time dateTime={post.date.toISOString()}>{post.dateLabel}</time>
        </div>
        <h1 className="text-3xl font-bold leading-tight text-gray-900 dark:text-gray-100 sm:text-4xl">
          {post.title}
        </h1>
        {post.summary && (
          <p className="mt-3 text-lg text-gray-600 dark:text-gray-400">
            {post.summary}
          </p>
        )}
        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Link
                key={tag}
                to={`/tags/${encodeURIComponent(tag)}`}
                className="tag-pill"
              >
                #{tag}
              </Link>
            ))}
          </div>
        )}
      </header>

      <div className="prose-blog">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeRaw, rehypeHighlight]}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      <nav className="mt-12 grid grid-cols-1 gap-4 border-t border-gray-200 pt-6 dark:border-gray-800 sm:grid-cols-2">
        {prev ? (
          <Link
            to={`/post/${prev.slug}`}
            className="group rounded-lg border border-gray-200 p-4 transition-colors hover:border-accent dark:border-gray-800 dark:hover:border-accent-dark"
          >
            <div className="text-xs text-gray-500 dark:text-gray-400">上一篇</div>
            <div className="mt-1 font-medium text-gray-900 group-hover:text-accent dark:text-gray-100 dark:group-hover:text-accent-dark">
              {prev.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            to={`/post/${next.slug}`}
            className="group rounded-lg border border-gray-200 p-4 text-right transition-colors hover:border-accent dark:border-gray-800 dark:hover:border-accent-dark"
          >
            <div className="text-xs text-gray-500 dark:text-gray-400">下一篇</div>
            <div className="mt-1 font-medium text-gray-900 group-hover:text-accent dark:text-gray-100 dark:group-hover:text-accent-dark">
              {next.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}
