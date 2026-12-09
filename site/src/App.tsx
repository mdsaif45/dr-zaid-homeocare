import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header, Footer } from './components/Chrome';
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

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <a className="skip-link" href="#main">
        Skip to content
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
    </HashRouter>
  );
}
