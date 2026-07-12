import { Link } from 'react-router-dom';
import type { Post } from '../lib/posts';

interface PostCardProps {
  post: Post;
}

/** 文章列表项卡片 */
export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group relative rounded-xl border border-gray-200 p-5 transition-all hover:border-accent/40 hover:shadow-sm dark:border-gray-800 dark:hover:border-accent-dark/40">
      <Link to={`/post/${post.slug}`} className="absolute inset-0">
        <span className="sr-only">阅读 {post.title}</span>
      </Link>

      <div className="flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-gray-100 text-2xl dark:bg-gray-800">
          {post.cover}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold text-gray-900 transition-colors group-hover:text-accent dark:text-gray-100 dark:group-hover:text-accent-dark">
            {post.title}
          </h2>
          <p className="mt-1 line-clamp-2 text-sm text-gray-600 dark:text-gray-400">
            {post.summary}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 dark:text-gray-500">
            <time dateTime={post.date.toISOString()}>{post.dateLabel}</time>
            <span aria-hidden>·</span>
            <Link
              to={`/category/${encodeURIComponent(post.category)}`}
              className="relative z-10 hover:text-accent dark:hover:text-accent-dark"
              onClick={(e) => e.stopPropagation()}
            >
              {post.category}
            </Link>
            {post.tags.length > 0 && (
              <>
                <span aria-hidden>·</span>
                <span className="relative z-10 flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <Link
                      key={tag}
                      to={`/tags/${encodeURIComponent(tag)}`}
                      className="tag-pill"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {tag}
                    </Link>
                  ))}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
