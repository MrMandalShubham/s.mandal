import { useEffect, useState } from 'react';
import CustomCursor from './components/ui/CustomCursor';
import DataStreamBackground from './components/ui/DataStreamBackground';
import ScrollProgress from './components/ui/ScrollProgress';
import BackToTop from './components/ui/BackToTop';
import SectionDivider from './components/ui/SectionDivider';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import CaseStudies from './components/sections/CaseStudies';
import Projects from './components/sections/Projects';
import Contact from './components/sections/Contact';
import SectionErrorBoundary from './components/ui/SectionErrorBoundary';

// ─── Loading splash ───────────────────────────────────────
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

// ─── App ──────────────────────────────────────────────────
function App() {
  const [loading,  setLoading]  = useState(true);
  const [fadeOut,  setFadeOut]  = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setFadeOut(true),  900);
    const t2 = setTimeout(() => setLoading(false), 1420);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <>
      {loading && <LoadingScreen fadeOut={fadeOut} />}

      <div className="app-container">
        <DataStreamBackground />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />

        <main style={{ position: 'relative', zIndex: 1 }}>
          <SectionErrorBoundary name="Hero System">
            <Hero />
          </SectionErrorBoundary>

          <SectionDivider num={1} label="Identity Protocol" />

          <SectionErrorBoundary name="Identity Module">
            <About />
          </SectionErrorBoundary>

          <SectionDivider num={2} label="System Capabilities" />

          <SectionErrorBoundary name="Capabilities Grid">
            <Skills />
          </SectionErrorBoundary>

          <SectionDivider num={3} label="Mission Log" />

          <SectionErrorBoundary name="Experience Trajectory">
            <Experience />
          </SectionErrorBoundary>

          <SectionDivider num={4} label="Architecture Blueprints" />

          <SectionErrorBoundary name="Architecture Blueprints">
            <CaseStudies />
          </SectionErrorBoundary>

          <SectionDivider num={5} label="Engineering Systems" />

          <SectionErrorBoundary name="Systems Engineering">
            <Projects />
          </SectionErrorBoundary>

          <SectionDivider num={6} label="Establish Link" />

          <SectionErrorBoundary name="Communication Link">
            <Contact />
          </SectionErrorBoundary>
        </main>

        <Footer />
        <div className="grain-overlay" aria-hidden="true" />
        <BackToTop />
      </div>
    </>
  );
}

export default App;
