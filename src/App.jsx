import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import ServiceAreaPage from './pages/ServiceAreaPage';
import SolutionsPage from './pages/SolutionsPage';
import ProcessPage from './pages/ProcessPage';
import WorkPage from './pages/WorkPage';
import InsightsPage from './pages/InsightsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/services/:slug/:areaSlug" element={<ServiceAreaPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/solutions/:slug" element={<SolutionsPage />} />
        <Route path="/process" element={<ProcessPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/insights" element={<Navigate to="/insights/articles" replace />} />
        <Route path="/insights/articles" element={<InsightsPage tab="articles" />} />
        <Route path="/insights/resources" element={<InsightsPage tab="resources" />} />
        <Route path="/insights/open-source" element={<InsightsPage tab="open-source" />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
        <Route path="/terms-of-service" element={<LegalPage type="terms" />} />
        <Route path="/cookie-policy" element={<LegalPage type="cookies" />} />
        <Route path="/accessibility-security" element={<LegalPage type="accessibility" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  useEffect(() => {
    let frameId = null;

    const updateBrandMotifs = () => {
      frameId = null;
      const viewportHeight = window.innerHeight;

      document.querySelectorAll('.bg-architectural-grid-fade').forEach((section) => {
        const rect = section.getBoundingClientRect();
        const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
        const intersection = Math.min(1, visibleHeight / Math.min(rect.height, viewportHeight));
        const centerOffset = (rect.top + rect.height / 2 - viewportHeight / 2) / viewportHeight;
        const opacity = 0.08 + intersection * 0.12;
        const parallaxY = Math.max(-28, Math.min(28, centerOffset * -36));

        section.style.setProperty('--motif-opacity', opacity.toFixed(3));
        section.style.setProperty('--motif-y', `${parallaxY.toFixed(1)}px`);
      });
    };

    const requestMotifUpdate = () => {
      if (frameId === null) frameId = window.requestAnimationFrame(updateBrandMotifs);
    };

    updateBrandMotifs();
    window.addEventListener('scroll', requestMotifUpdate, { passive: true });
    window.addEventListener('resize', requestMotifUpdate);

    return () => {
      window.removeEventListener('scroll', requestMotifUpdate);
      window.removeEventListener('resize', requestMotifUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-[#0B0F19]">
        <Header />
        <main className="flex-1">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
