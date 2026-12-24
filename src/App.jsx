import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { SiteProvider } from './context/SiteContext';
import Header from './components/header/Header';
import Footer from './components/footer/Footer';
import QuoteModal from './components/common/QuoteModal';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import SiteworkPage from './pages/SiteworkPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CatalogsPage from './pages/CatalogsPage';
import EngineeringPage from './pages/EngineeringPage';
import ProjectsPage from './pages/ProjectsPage';
import ResourcesPage from './pages/ResourcesPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [pathname, hash]);
  return null;
}

const SHOW_HEADER = true;

export default function App() {
  return (
    <BrowserRouter>
      <SiteProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-canvas text-navy">
          {SHOW_HEADER && <Header />}
          <div
            className={`flex-1 ${
              SHOW_HEADER
                ? 'pt-[calc(9rem+2px)] sm:pt-[calc(10.25rem+2px)] xl:pt-[calc(11.25rem+2px)]'
                : ''
            }`}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/sitework" element={<SiteworkPage />} />
              <Route path="/products/:id" element={<ProductDetailPage />} />
              <Route path="/catalogs" element={<CatalogsPage />} />
              <Route path="/engineering" element={<EngineeringPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </div>
          <Footer />
          <QuoteModal />
        </div>
      </SiteProvider>
    </BrowserRouter>
  );
}
