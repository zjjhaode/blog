import { Link, useParams } from 'react-router-dom';
import { categories, getPostsByCategory } from '../lib/posts';
import PostCard from '../components/PostCard';
import TagCloud from '../components/TagCloud';

/** 分类总览页：/category */
export function CategoriesIndex() {
  return (
    <div className="container-page py-10">
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
        分类
      </h1>
      <p className="mb-8 text-gray-600 dark:text-gray-400">
        共 {categories.length} 个分类。
      </p>
      <TagCloud items={categories} basePath="/category" />
    </div>
  );
}

/** 单个分类下的文章列表：/category/:name */
export function CategoryDetail() {
  const { name } = useParams<{ name: string }>();
  const decoded = decodeURIComponent(name ?? '');
  const list = getPostsByCategory(decoded);

  return (
    <div className="container-page py-10">
      <Link
        to="/category"
        className="mb-6 inline-block text-sm text-gray-500 transition-colors hover:text-accent dark:text-gray-400 dark:hover:text-accent-dark"
      >
        ← 全部分类
      </Link>
      <h1 className="mb-2 text-3xl font-bold text-gray-900 dark:text-gray-100">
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
            该分类下暂无文章
          </p>
        )}
      </div>
    </div>
  );
}
