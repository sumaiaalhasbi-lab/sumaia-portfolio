import { Analytics } from '@vercel/analytics/react';
import { AppProvider } from '@/context/AppContext';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Ticker, { About } from '@/components/Ticker';
import Services from '@/components/Services';
import Portfolio from '@/components/Portfolio';
import Blog from '@/components/Blog';
import BlogArticle from '@/components/BlogArticle';
import { Process, FAQ, FooterCTA } from '@/components/Process';
import { BLOG_ARTICLE_PATH } from '@/data/blogArticle';

function App() {
  const pathname = typeof window === 'undefined' ? '/' : window.location.pathname.replace(/\/$/, '') || '/';
  const articlePath = BLOG_ARTICLE_PATH.replace(/\/$/, '');

  if (pathname === articlePath) {
    return (
      <div className="min-h-screen bg-bg-light text-ink-light dark:bg-bg-dark dark:text-ink-dark">
        <BlogArticle />
        <Analytics />
      </div>
    );
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg-light text-ink-light dark:bg-bg-dark dark:text-ink-dark">
        <Navbar />
        <main>
          <Hero />
          <Ticker />
          <About />
          <Services />
          <Portfolio />
          <Blog />
          <Process />
          <FAQ />
          <FooterCTA />
        </main>
        <Analytics />
      </div>
    </AppProvider>
  );
}

export default App;
