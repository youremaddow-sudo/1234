import React, { useEffect } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AmbientBackground } from './components/AmbientBackground';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { AppProvider, useAppContext } from './context/AppContext';
import { AboutPage } from './pages/AboutPage';
import { AppDetailsPage } from './pages/AppDetailsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { HomePage } from './pages/HomePage';
import { RequestPage } from './pages/RequestPage';
import { ServicesPage } from './pages/ServicesPage';
import { WorkPage } from './pages/WorkPage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Vxcoders — Mobile & Web App Engineering Studio',
  '/work': 'Our Work — Vxcoders',
  '/experience': 'Regional Experience — Vxcoders',
  '/services': 'Services — Vxcoders',
  '/about': 'About Us — Vxcoders',
  '/request': 'Request Your App — Vxcoders',
};

function AppShell() {
  const location = useLocation();
  const { reducedMotion } = useAppContext();

  useEffect(() => {
    const matchedTitle =
      ROUTE_TITLES[location.pathname] ??
      (location.pathname.startsWith('/work/') ? 'App Case Study — Vxcoders' : 'Vxcoders');
    document.title = matchedTitle;

    if (location.hash) {
      const id = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }, 260);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [location.pathname, location.hash, reducedMotion]);

  return (
    <div className="relative flex min-h-screen flex-col text-slate-900 dark:text-slate-100">
      <AmbientBackground />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/work" element={<WorkPage />} />
              <Route path="/work/:slug" element={<AppDetailsPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/request" element={<RequestPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <MotionConfig reducedMotion="user">
          <HashRouter>
            <AppShell />
          </HashRouter>
        </MotionConfig>
      </AppProvider>
    </ErrorBoundary>
  );
}
