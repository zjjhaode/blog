import { Link, useParams } from 'react-router-dom';
import { getPostsByTag, tags } from '../lib/posts';
import PostCard from '../components/PostCard';
import TagCloud from '../components/TagCloud';

/** 标签总览页：/tags */
export function TagsIndex() {
  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
        标签
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        共 {tags.length} 个标签，点击查看对应文章。
      </p>
      <TagCloud items={tags} basePath="/tags" />
    </div>
  );
}

/** 单个标签下的文章列表：/tags/:tag */
export function TagDetail() {
  const { tag } = useParams<{ tag: string }>();
  const decoded = decodeURIComponent(tag ?? '');
  const list = getPostsByTag(decoded);

  return (
    <div className="container-page py-10">
      <Link
        to="/tags"
        className="mb-6 inline-block text-sm text-gray-500 transition-colors hover:text-accent dark:text-gray-400 dark:hover:text-accent-dark"
      >
        ← 全部标签
      </Link>
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
        <span className="text-accent dark:text-accent-dark">#</span>
        {decoded}
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        共 {list.length} 篇文章
      </p>

      <div className="space-y-4">
        {list.length > 0 ? (
          list.map((post) => <PostCard key={post.slug} post={post} />)
        ) : (
          <p className="py-12 text-center text-gray-500 dark:text-gray-400">
            该标签下暂无文章
          </p>
        )}
      </div>
    </div>
  );
}
