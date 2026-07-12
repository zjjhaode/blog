import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import { TagsIndex, TagDetail } from './pages/Tags';
import { CategoriesIndex, CategoryDetail } from './pages/Category';
import About from './pages/About';
import NotFound from './pages/NotFound';

// 文章详情页依赖 react-markdown + highlight.js，体积较大，做懒加载
const PostDetail = lazy(() => import('./pages/PostDetail'));

function PageFallback() {
  return (
    <div className="container-page py-20 text-center text-gray-500 dark:text-gray-400">
      加载中…
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/post/:slug"
                element={
                  <Suspense fallback={<PageFallback />}>
                    <PostDetail />
                  </Suspense>
                }
              />
              <Route path="/tags" element={<TagsIndex />} />
              <Route path="/tags/:tag" element={<TagDetail />} />
              <Route path="/category" element={<CategoriesIndex />} />
              <Route path="/category/:name" element={<CategoryDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}
