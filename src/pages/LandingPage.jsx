import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TrustBar from '../components/sections/TrustBar';
import FeaturedWork from '../components/sections/FeaturedWork';
import Metrics from '../components/sections/Metrics';
import CTABand from '../components/ui/CTABand';
import studio from '../data/studio.json';
import services from '../data/services.json';
import processSteps from '../data/process.json';

// WebGL "Neural Core" brain — lazy so the hero text paints before Three.js loads.
const HeroNeural = lazy(() => import('../components/ui/HeroNeural'));

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
});

const LandingPage = () => {
  const { hero, principles, closingCta } = studio;

  return (
    <>
      <Helmet>
        <title>Forge & Function — AI Engineering Studio</title>
        <meta name="description" content="Forge & Function is a founder-led AI engineering studio. We design and ship production-grade intelligent systems, full-stack platforms, and automation for teams worldwide." />
      </Helmet>

      {/* ── Hero ── */}
      <section className="home-hero">
        <Suspense fallback={null}>
          <HeroNeural />
        </Suspense>

        <div className="home-hero-content">
          <motion.div className="home-badge" {...fade(0)}>
            <span className="home-badge-dot" />
            Available for new projects
          </motion.div>

          <motion.h1 className="home-brand" {...fade(0.1)}>
            Forge <span>&amp;</span> Function
          </motion.h1>

          <motion.p className="home-tagline" {...fade(0.2)}>
            {hero.headline}
          </motion.p>

          <motion.p className="home-subhead" {...fade(0.28)}>
            {hero.sub}
          </motion.p>

          <motion.div className="home-hero-cta" {...fade(0.36)}>
            <Link to={hero.primaryCta.to} className="btn btn-primary">
              {hero.primaryCta.label}
            </Link>
            <Link to={hero.secondaryCta.to} className="btn btn-outline">
              {hero.secondaryCta.label}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Trust ── */}
      <TrustBar />

      {/* ── Services snapshot ── */}
      <section className="home-services section-container">
        <motion.div {...fade(0)} viewport={{ once: true }}>
          <div className="section-label">Services</div>
          <h2 className="section-title">What we build</h2>
        </motion.div>

        <div className="home-services-grid">
          {services.map((s, i) => (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
            >
              <Link to="/services" className="home-service glass-panel interactive">
                <span className="home-service-num">{s.num}</span>
                <h3>{s.title}</h3>
                <p>{s.tagline}</p>
                <span className="home-service-link">Explore <ArrowRight size={13} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Featured work ── */}
      <FeaturedWork />

      {/* ── Metrics ── */}
      <Metrics />

      {/* ── Process snapshot ── */}
      <section className="home-process section-container">
        <motion.div {...fade(0)} viewport={{ once: true }}>
          <div className="section-label">Process</div>
          <h2 className="section-title">How we work</h2>
        </motion.div>

        <div className="home-process-grid">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              className="home-step"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
            >
              <span className="home-step-num">{step.num}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Principles ── */}
      <section className="home-principles section-container">
        <div className="home-principles-grid">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              className="home-principle"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
            >
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Closing CTA ── */}
      <CTABand
        title={closingCta.title}
        text={closingCta.text}
        label={closingCta.label}
        to={closingCta.to}
      />

      <style>{`
        /* ── Hero ── */
        .home-hero {
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          text-align: center;
          overflow: hidden;
          padding: 120px 24px 90px;
        }
        .home-hero::before {
          content: '';
          position: absolute;
          top: 18%;
          left: 50%;
          transform: translateX(-50%);
          width: 80vw;
          max-width: 850px;
          height: 60vh;
          background: radial-gradient(ellipse, rgba(0,163,255,0.07) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }
        .home-hero-content { max-width: 940px; width: 100%; z-index: 2; position: relative; }

        .home-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 10px;
          color: #4ade80;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          margin-bottom: 28px;
        }
        .home-badge-dot {
          width: 7px; height: 7px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(74,222,128,0.55);
          animation: hbPulse 2.2s infinite;
        }
        @keyframes hbPulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .home-brand {
          font-size: clamp(46px, 11vw, 132px);
          font-weight: 700;
          line-height: 0.95;
          letter-spacing: -0.04em;
          margin-bottom: 22px;
          background: linear-gradient(to bottom, #fff 45%, #9aa3ad);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 6px 30px rgba(0,0,0,0.55));
        }
        .home-brand span {
          -webkit-text-fill-color: var(--accent);
          color: var(--accent);
          text-shadow: 0 0 30px var(--accent-glow);
        }
        .home-tagline {
          font-size: clamp(17px, 2.6vw, 26px);
          font-weight: 500;
          color: #fff;
          line-height: 1.4;
          max-width: 720px;
          margin: 0 auto 18px;
          text-shadow: 0 2px 16px rgba(0,0,0,0.6);
        }
        .home-subhead {
          font-size: clamp(14px, 1.8vw, 17px);
          color: var(--text-muted);
          font-weight: 300;
          line-height: 1.7;
          max-width: 620px;
          margin: 0 auto 40px;
        }
        .home-hero-cta {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* ── Services snapshot ── */
        .home-services-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          margin-top: 12px;
        }
        .home-service {
          display: flex;
          flex-direction: column;
          gap: 12px;
          padding: 30px;
          height: 100%;
          text-decoration: none;
          color: inherit;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s;
        }
        .home-service:hover { transform: translateY(-5px); border-color: var(--accent); }
        .home-service-num {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          opacity: 0.5;
          letter-spacing: 0.2em;
        }
        .home-service h3 { font-size: 17px; font-weight: 600; color: #fff; line-height: 1.3; }
        .home-service p { font-size: 13.5px; color: var(--text-muted); line-height: 1.6; flex-grow: 1; }
        .home-service-link {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: color 0.3s, gap 0.3s;
        }
        .home-service:hover .home-service-link { color: var(--accent); gap: 10px; }

        /* ── Process snapshot ── */
        .home-process-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
          margin-top: 12px;
        }
        .home-step { position: relative; padding-top: 24px; border-top: 1px solid var(--border); }
        .home-step-num {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent);
          letter-spacing: 0.15em;
        }
        .home-step h3 { font-size: 19px; font-weight: 600; color: #fff; margin: 12px 0 10px; }
        .home-step p { font-size: 14px; color: var(--text-muted); line-height: 1.65; }

        /* ── Principles ── */
        .home-principles-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .home-principle {
          padding: 32px;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          background: rgba(255,255,255,0.012);
        }
        .home-principle h3 {
          font-size: 18px;
          font-weight: 600;
          color: #fff;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .home-principle h3::before {
          content: '';
          width: 8px; height: 8px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .home-principle p { font-size: 14px; color: var(--text-muted); line-height: 1.7; }

        /* ── Responsive ── */
        @media (max-width: 980px) {
          .home-services-grid { grid-template-columns: 1fr 1fr; }
          .home-process-grid { grid-template-columns: 1fr 1fr; }
          .home-principles-grid { grid-template-columns: 1fr; gap: 18px; }
        }
        @media (max-width: 640px) {
          .home-hero { padding: 104px 20px 72px; }
          .home-hero-cta .btn { width: 100%; max-width: 320px; }
          .home-services-grid { grid-template-columns: 1fr; }
          .home-process-grid { grid-template-columns: 1fr; gap: 18px; }
        }
      `}</style>
    </>
  );
};

export default LandingPage;
