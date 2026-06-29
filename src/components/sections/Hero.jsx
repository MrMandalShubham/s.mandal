import { useRef, lazy, Suspense } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import heroData from '../../data/hero.json';

// Three.js orb is heavy — load it separately so the hero text paints instantly
const HeroOrb = lazy(() => import('../ui/HeroOrb'));

// ─── Magnetic button (desktop only) ──────────────────────
const MagneticBtn = ({ to, className, children }) => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 350, damping: 22 });
  const sy = useSpring(my, { stiffness: 350, damping: 22 });

  const canHover =
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: hover)').matches;

  const onMove = (e) => {
    if (!canHover || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - (r.left + r.width / 2)) * 0.28);
    my.set((e.clientY - (r.top + r.height / 2)) * 0.28);
  };

  const onLeave = () => { mx.set(0); my.set(0); };

  return (
    <motion.a
      ref={ref}
      href={to}
      onClick={(e) => { e.preventDefault(); navigate(to); }}
      className={`btn ${className}`}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.93 }}
    >
      {children}
    </motion.a>
  );
};

// ─── Subtitle segments with typed-out reveal ─────────────
const subtitleSegments = [
  { text: 'Architecting ',            highlight: false },
  { text: 'Intelligent Systems',      highlight: true  },
  { text: ' & ',                      highlight: false },
  { text: 'Resilient ',               highlight: false },
  { text: 'Enterprise Infrastructure',highlight: true  },
];

// ─── Hero ─────────────────────────────────────────────────
const Hero = () => {
  const {
    name = 'Shubham Mandal',
    tag  = 'AI Engineer',
  } = heroData || {};

  const { scrollY } = useScroll();
  const y1      = useTransform(scrollY, [0, 600], [0, 110]);
  const opacity = useTransform(scrollY, [0, 320], [1, 0]);

  return (
    <>
      <section className="hero" id="home">
        {/* ─ Three.js orb in background (lazy-loaded) ─ */}
        <Suspense fallback={null}>
          <HeroOrb />
        </Suspense>

        <motion.div
          className="hero-content"
          style={{ y: y1, opacity }}
        >
          {/* ─ Platform brand kicker ─ */}
          <motion.div
            className="brand-kicker"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0, duration: 0.6 }}
          >
            Forge<span>&amp;</span>Function
          </motion.div>

          {/* ─ Available badge ─ */}
          <motion.div
            className="av-badge"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <span className="av-dot" />
            Available for AI Contracts
          </motion.div>

          {/* ─ Role tag ─ */}
          <motion.div
            className="hero-tag"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
          >
            <span className="tag-inner">{tag}</span>
          </motion.div>

          {/* ─ Name ─ */}
          <h1 className="hero-name">
            {name.split('').map((char, i) => (
              <motion.span
                key={i}
                className="char"
                initial={{ opacity: 0, filter: 'blur(12px)', y: 10 }}
                animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                transition={{ delay: 0.4 + i * 0.03, duration: 0.7 }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </h1>

          {/* ─ Subtitle — typed-out word by word ─ */}
          <p className="hero-title">
            {subtitleSegments.map((seg, i) => (
              <motion.span
                key={i}
                className={seg.highlight ? 'hero-hl' : ''}
                initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ delay: 1.05 + i * 0.14, duration: 0.55 }}
              >
                {seg.text}
              </motion.span>
            ))}
          </p>

          {/* ─ CTA buttons ─ */}
          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.7 }}
          >
            <MagneticBtn to="/systems" className="btn-primary">
              Explore Systems
            </MagneticBtn>
            <MagneticBtn to="/connect" className="btn-outline">
              Initiate Contact
            </MagneticBtn>
          </motion.div>
        </motion.div>

        {/* ─ Scroll indicator ─ */}
        <motion.div
          className="hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
        >
          <div className="scroll-mouse">
            <div className="mouse-wheel" />
          </div>
          <span>System Entry</span>
        </motion.div>
      </section>

      <style>{`
        .hero {
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          text-align: center;
          overflow: hidden;
          padding: 100px 24px 80px;
        }

        /* Section glow — blue center pulse */
        .hero::before {
          content: '';
          position: absolute;
          top: 20%;
          left: 50%;
          transform: translateX(-50%);
          width: 80vw;
          max-width: 800px;
          height: 60vh;
          background: radial-gradient(ellipse, rgba(0,163,255,0.06) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* ─ Platform brand kicker ─ */
        .brand-kicker {
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 600;
          letter-spacing: 0.06em;
          color: rgba(255,255,255,0.55);
          margin-bottom: 14px;
        }
        .brand-kicker span {
          color: var(--accent);
          opacity: 0.8;
          padding: 0 2px;
        }

        /* ─ Available badge ─ */
        .av-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 10px;
          color: #4ade80;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          margin-bottom: 20px;
        }
        .av-dot {
          width: 7px;
          height: 7px;
          background: #4ade80;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(74,222,128,0.55);
          animation: avPulse 2.2s infinite;
          flex-shrink: 0;
        }
        @keyframes avPulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 10px rgba(74,222,128,0.55); }
          50%       { opacity: 0.55; box-shadow: 0 0 18px rgba(74,222,128,0.25); }
        }

        /* ─ Role tag ─ */
        .hero-content { max-width: 1000px; width: 100%; z-index: 2; position: relative; }
        .hero-tag {
          display: inline-block;
          margin-bottom: 28px;
          padding: 1px;
          background: linear-gradient(90deg, transparent, var(--accent), transparent);
          border-radius: 30px;
        }
        .tag-inner {
          display: block;
          background: var(--bg);
          color: var(--accent);
          padding: 7px 22px;
          border-radius: 30px;
          font-size: 10px;
          letter-spacing: 0.45em;
          text-transform: uppercase;
          font-family: var(--font-mono);
        }

        /* ─ Name ─ */
        .hero-name {
          font-size: clamp(40px, 10vw, 120px);
          font-weight: 700;
          line-height: 0.95;
          margin-bottom: 24px;
          letter-spacing: -0.04em;
          word-break: break-word;
        }
        .char {
          display: inline-block;
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .hero-name:hover .char {
          color: var(--accent);
          transform: translateY(-5px);
        }

        /* ─ Subtitle ─ */
        .hero-title {
          font-size: clamp(15px, 2.4vw, 22px);
          color: var(--text-muted);
          font-weight: 300;
          margin-bottom: 48px;
          line-height: 1.7;
          max-width: 680px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-hl {
          color: #fff;
          font-weight: 500;
          position: relative;
          display: inline;
        }
        .hero-hl::after {
          content: '';
          position: absolute;
          bottom: 1px;
          left: 0;
          width: 100%;
          height: 1px;
          background: var(--accent);
          opacity: 0.35;
        }

        /* ─ CTA ─ */
        .hero-cta {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* ─ Scroll indicator ─ */
        .hero-scroll {
          position: absolute;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 10px;
          z-index: 2;
        }
        .scroll-mouse {
          width: 22px;
          height: 36px;
          border: 1px solid var(--border);
          border-radius: 11px;
          display: flex;
          justify-content: center;
          padding-top: 7px;
        }
        .mouse-wheel {
          width: 2px;
          height: 7px;
          background: var(--accent);
          border-radius: 1px;
          animation: wheelMove 2s infinite;
        }
        @keyframes wheelMove {
          0%   { transform: translateY(0); opacity: 0; }
          20%  { opacity: 1; }
          80%  { opacity: 0; }
          100% { transform: translateY(10px); opacity: 0; }
        }
        .hero-scroll span {
          font-size: 9px;
          letter-spacing: 0.35em;
          text-transform: uppercase;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        /* ─ Responsive ─ */
        @media (max-width: 640px) {
          .hero { padding: 88px 20px 72px; }
          .av-badge { font-size: 9px; letter-spacing: 0.15em; }
          .hero-title { margin-bottom: 36px; }
          .hero-cta .btn { width: 100%; max-width: 320px; }
        }
        @media (max-width: 480px) {
          .hero { padding: 80px 16px 64px; }
          .hero-name { font-size: clamp(36px, 12vw, 54px); }
          .av-badge { font-size: 8px; }
          .tag-inner { font-size: 9px; letter-spacing: 0.28em; }
        }
        @media (max-width: 375px) {
          .hero-cta .btn { max-width: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          .char { transition: none; }
          .mouse-wheel, .av-dot { animation: none; opacity: 0.5; }
        }
      `}</style>
    </>
  );
};

export default Hero;
