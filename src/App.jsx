import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, Navigate, useLocation, useParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/ui/CustomCursor';
import DataStreamBackground from './components/ui/DataStreamBackground';
import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import PageTransition from './components/layout/PageTransition';

// ── Route-level code splitting ──
// Each page is its own chunk, so the heavy Three.js bundle (Hero/landing)
// only downloads when the landing page is actually visited.
const LandingPage       = lazy(() => import('./pages/LandingPage'));
const ServicesPage      = lazy(() => import('./pages/ServicesPage'));
const WorkPage          = lazy(() => import('./pages/WorkPage'));
const AboutPage         = lazy(() => import('./pages/AboutPage'));
const ProcessPage       = lazy(() => import('./pages/ProcessPage'));
const ContactPage       = lazy(() => import('./pages/ContactPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));

// Back-compat: old /work/:slug + legacy /systems/:slug + /projects/:slug → /work/:slug
const SlugRedirect = ({ base }) => {
  const { slug } = useParams();
  return <Navigate to={`/${base}/${slug}`} replace />;
};

const RouteFallback = () => (
  <div className="route-fallback" aria-hidden="true">
    <span className="route-fallback-dot" />
    <style>{`
      .route-fallback {
        min-height: 70vh;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .route-fallback-dot {
        width: 10px; height: 10px;
        border-radius: 50%;
        background: var(--accent);
        box-shadow: 0 0 16px var(--accent-glow);
        animation: rfPulse 1s ease-in-out infinite;
      }
      @keyframes rfPulse {
        0%, 100% { opacity: 0.3; transform: scale(0.8); }
        50%      { opacity: 1;   transform: scale(1.2); }
      }
    `}</style>
  </div>
);

const LoadingScreen = ({ fadeOut }) => (
  <div className={`loading-screen ${fadeOut ? 'fade-out' : ''}`}>
    <div className="loader-content">
      <div className="loader-logo">S<span>.</span>Mandal</div>
      <div className="loader-bar-wrap">
        <div className="loader-bar-fill" />
      </div>
      <div className="loader-status">INITIALIZING SYSTEMS</div>
    </div>
    <style>{`
      .loading-screen {
        position: fixed; inset: 0;
        background: #050505;
        display: flex; align-items: center; justify-content: center;
        z-index: 99999;
        transition: opacity 0.5s ease, visibility 0.5s ease;
      }
      .loading-screen.fade-out { opacity: 0; visibility: hidden; }
      .loader-content { display: flex; flex-direction: column; align-items: center; gap: 32px; }
      .loader-logo {
        font-family: 'Outfit', sans-serif;
        font-size: clamp(32px, 8vw, 56px);
        font-weight: 700;
        letter-spacing: -0.02em;
        color: #fff;
      }
      .loader-logo span { color: #00a3ff; text-shadow: 0 0 20px rgba(0,163,255,0.6); }
      .loader-bar-wrap {
        width: min(320px, 70vw);
        height: 1px;
        background: rgba(255,255,255,0.08);
        overflow: hidden;
      }
      .loader-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, transparent, #00a3ff, transparent);
        animation: loadProgress 0.95s ease forwards;
      }
      @keyframes loadProgress { from { width: 0; } to { width: 100%; } }
      .loader-status {
        font-family: 'JetBrains Mono', monospace;
        font-size: 9px;
        letter-spacing: 0.4em;
        color: rgba(0,163,255,0.5);
        animation: blink 1s infinite;
      }
      @keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0.3; } }
    `}</style>
  </div>
);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    // Move keyboard / screen-reader focus to the start of the new page
    const main = document.getElementById('main-content');
    if (main) main.focus({ preventScroll: true });
  }, [pathname]);
  return null;
}

function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true), 900);
    const t2 = setTimeout(() => setLoading(false), 1420);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <>
      {loading && <LoadingScreen fadeOut={fadeOut} />}

      <a href="#main-content" className="skip-link">Skip to content</a>

      <div className="app-container">
        <DataStreamBackground />
        <CustomCursor />
        <ScrollProgress />
        <ScrollToTop />
        <Navbar />

        <main id="main-content" tabIndex={-1} style={{ position: 'relative', zIndex: 1, outline: 'none' }}>
          <Suspense fallback={<RouteFallback />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={
                  <PageTransition><LandingPage /></PageTransition>
                } />
                <Route path="/services" element={
                  <PageTransition><ServicesPage /></PageTransition>
                } />
                <Route path="/work" element={
                  <PageTransition><WorkPage /></PageTransition>
                } />
                <Route path="/work/:slug" element={
                  <PageTransition><ProjectDetailPage /></PageTransition>
                } />
                <Route path="/about" element={
                  <PageTransition><AboutPage /></PageTransition>
                } />
                <Route path="/process" element={
                  <PageTransition><ProcessPage /></PageTransition>
                } />
                <Route path="/contact" element={
                  <PageTransition><ContactPage /></PageTransition>
                } />

                {/* Back-compat redirects — old IA → new company IA */}
                <Route path="/systems" element={<Navigate to="/work" replace />} />
                <Route path="/systems/:slug" element={<SlugRedirect base="work" />} />
                <Route path="/projects" element={<Navigate to="/work" replace />} />
                <Route path="/projects/:slug" element={<SlugRedirect base="work" />} />
                <Route path="/connect" element={<Navigate to="/contact" replace />} />
                <Route path="/overview" element={<Navigate to="/about" replace />} />
                <Route path="/stack" element={<Navigate to="/about" replace />} />
                <Route path="/deployments" element={<Navigate to="/about" replace />} />
                <Route path="/architecture" element={<Navigate to="/about" replace />} />

                {/* Unknown → home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />
        <div className="grain-overlay" aria-hidden="true" />
        <BackToTop />
      </div>
    </>
  );
}

export default App;
