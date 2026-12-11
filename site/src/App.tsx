import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer, WhatsAppFab } from './components/Chrome';
import { LangProvider, useLang } from './i18n/LangContext';
import Landing from './pages/Landing';
import Profile from './pages/Profile';
import Consult from './pages/Consult';

/**
 * HashRouter, not BrowserRouter: GitHub Pages serves static files with no
 * rewrite rule, so a deep link like /profile would 404 on reload. The hash
 * keeps routing entirely client-side.
 */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function Shell() {
  const { t } = useLang();
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        {t('skipToContent')}
      </a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/consult" element={<Consult />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </LangProvider>
  );
}
