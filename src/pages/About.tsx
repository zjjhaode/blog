import { Link } from 'react-router-dom';
import { siteConfig } from '../../site.config';

export default function About() {
  return (
    <div className="container-page py-10">
      <h1 className="mb-6 text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
        关于
      </h1>

      <div className="prose-blog">
        <p>
          你好，欢迎来到「{siteConfig.title}」。这里是{' '}
          {siteConfig.author} 的个人空间，记录技术学习与生活思考。
        </p>

        <h2>关于本站</h2>
        <p>
          本博客使用 <strong>Vite + React + TailwindCSS</strong> 搭建，文章以
          Markdown 编写，支持代码高亮、标签分类、暗色模式与 RSS 订阅。
          全部源码轻量清晰，便于自行定制。
        </p>

        <h2>技术栈</h2>
        <ul>
          <li>构建工具：Vite 5</li>
          <li>前端框架：React 18（TypeScript）</li>
          <li>样式方案：TailwindCSS 3（含 class 策略暗色模式）</li>
          <li>Markdown：react-markdown + remark-gfm + rehype-highlight</li>
          <li>路由：react-router-dom 6（BrowserRouter）</li>
        </ul>

        <h2>订阅</h2>
        <p>
          如果喜欢这里的内容，可以通过{' '}
          <a href="/rss.xml">RSS 订阅源</a> 订阅更新。
        </p>

        <h2>联系</h2>
        <p>欢迎通过下方的链接与我交流。祝你阅读愉快！</p>
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          to="/"
          className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white hover:opacity-90"
        >
          阅读文章
        </Link>
        <a
          href="/rss.xml"
          className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:border-accent hover:text-accent dark:border-gray-800 dark:text-gray-300 dark:hover:border-accent-dark dark:hover:text-accent-dark"
        >
          RSS 订阅
        </a>
      </div>
    </div>
  );
}
