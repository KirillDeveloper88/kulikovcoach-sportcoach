import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './core/theme';
import { I18nProvider, useI18n } from './core/i18n';
import { ToastProvider } from './core/toast';
import { BackTop, Cursor, Footer, Navbar } from './components/layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import AthletesPage from './pages/AthletesPage';
import BlogPage from './pages/BlogPage';
import ArticlePage from './pages/ArticlePage';

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function NotFound() {
  const { t } = useI18n();
  return (
    <div className="notfound container">
      <p className="nf-code grad-text">404</p>
      <h1 className="h2">{t('nf.title')}</h1>
      <p className="muted">{t('nf.text')}</p>
      <Link to="/" className="btn btn-primary">{t('nf.home')}</Link>
    </div>
  );
}

const SKIP = { ru: 'К содержанию', en: 'Skip to content' };

function Shell() {
  const location = useLocation();
  const { L } = useI18n();

  return (
    <>
      <a className="skip-link" href="#main">{L(SKIP)}</a>
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <Navbar />
      <main id="main" key={location.pathname} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/athletes" element={<AthletesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<ArticlePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackTop />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <I18nProvider>
        <ToastProvider>
          <BrowserRouter>
            <ScrollManager />
            <Shell />
          </BrowserRouter>
        </ToastProvider>
      </I18nProvider>
    </ThemeProvider>
  );
}