import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import aboutData from '../../data/about.json';

// ─── Highlight helper (safe, no dangerouslySetInnerHTML) ──
const highlightText = (text, highlights = []) => {
  if (!highlights.length) return text;
  const escaped = highlights.map(h => h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'g');
  return text.split(regex).map((part, i) =>
    highlights.includes(part) ? <span key={i}>{part}</span> : part
  );
};

// ─── Count-up hook ────────────────────────────────────────
const useCountUp = (targetStr, isInView) => {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isInView) return;

    const match = targetStr.match(/^([\d.]+)(.*)$/);
    if (!match) { setDisplay(targetStr); return; }

    const target   = parseFloat(match[1]);
    const suffix   = match[2];
    const isFloat  = match[1].includes('.');
    const duration = 1800;
    const startTs  = performance.now();

    const tick = (now) => {
      const elapsed  = now - startTs;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 4); // easeOutQuart
      const current  = target * eased;
      const formatted = isFloat
        ? current.toFixed(1)
        : Math.floor(current).toString();
      setDisplay(`${formatted}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(targetStr); // guarantee exact end value
    };

    requestAnimationFrame(tick);
  }, [isInView, targetStr]);

  return display;
};

// ─── Individual stat card ─────────────────────────────────
const rotateConfigs = [
  { rZ: -5, top: 0,   left: 0    },
  { rZ:  5, top: 80,  right: 0   },
  { rZ:  3, bottom: 40, left: 40 },
];

const StatCard = ({ stat, idx }) => {
  const ref     = useRef(null);
  const inView  = useInView(ref, { once: true, margin: '-60px' });
  const count   = useCountUp(stat.value, inView);
  const config  = rotateConfigs[idx] || {};

  return (
    <motion.div
      ref={ref}
      className="about-card-3d glass-panel"
      initial={{ opacity: 0, scale: 0.82, rotateZ: config.rZ }}
      whileInView={{ opacity: 1, scale: 1, rotateZ: config.rZ }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: idx * 0.18 }}
      style={{
        top:    config.top,
        left:   config.left,
        right:  config.right,
        bottom: config.bottom,
      }}
      whileHover={{
        rotateZ: 0,
        scale: 1.05,
        zIndex: 10,
        borderColor: 'var(--accent)',
        boxShadow: '0 10px 30px rgba(0, 163, 255, 0.15)',
      }}
    >
      <div className="stat-header">
        <span className="stat-value">{count}</span>
        <div className="stat-line" />
      </div>
      <h4>{stat.label}</h4>
      <p>{stat.desc}</p>
    </motion.div>
  );
};

// ─── About section ────────────────────────────────────────
const About = () => {
  const { text = [], stats = [], highlights = [] } = aboutData || {};

  return (
    <>
      <section id="about" className="section-container about-section">
        <div className="about-grid">

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label">Identity</div>
            <h2 className="section-title">
              Bridging AI Innovation<br />& Enterprise Infrastructure
            </h2>
            <div className="about-text">
              {text.map((para, idx) => (
                <p key={idx}>{highlightText(para, highlights)}</p>
              ))}
            </div>
          </motion.div>

          <div className="about-visual">
            {stats.map((stat, idx) => (
              <StatCard key={idx} stat={stat} idx={idx} />
            ))}
          </div>

        </div>
      </section>

      <style>{`
        /* Section background glow */
        .about-section {
          position: relative;
          overflow: visible;
        }
        .about-section::before {
          content: '';
          position: absolute;
          top: -10%;
          right: -5%;
          width: 55%;
          height: 120%;
          background: radial-gradient(ellipse, rgba(0,163,255,0.05) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }
        .about-section::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: -5%;
          width: 40%;
          height: 60%;
          background: radial-gradient(ellipse, rgba(120,80,255,0.04) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .about-text p {
          font-size: clamp(14px, 1.9vw, 17px);
          line-height: 1.85;
          color: var(--text-muted);
          margin-bottom: 22px;
        }
        .about-text p span {
          color: #fff;
          font-weight: 500;
          font-family: var(--font-mono);
          font-size: 0.9em;
          background: rgba(0, 163, 255, 0.06);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .about-visual {
          position: relative;
          height: 520px;
        }
        .about-card-3d {
          position: absolute;
          width: 280px;
          padding: 36px;
          cursor: default;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .stat-header {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 18px;
        }
        .stat-value {
          font-size: clamp(38px, 5vw, 52px);
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
          font-variant-numeric: tabular-nums;
          min-width: 2.5ch;
          display: inline-block;
        }
        .stat-line {
          height: 1px;
          flex-grow: 1;
          background: linear-gradient(90deg, var(--accent), transparent);
          opacity: 0.3;
        }
        .about-card-3d h4 {
          font-size: clamp(14px, 2vw, 17px);
          font-weight: 600;
          margin-bottom: 10px;
          color: #fff;
        }
        .about-card-3d p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
        }

        @media (max-width: 1100px) {
          .about-card-3d { width: 240px; padding: 26px; }
        }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr; gap: 48px; }
          .about-visual {
            height: auto;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 18px;
          }
          .about-card-3d {
            position: relative !important;
            top: auto !important; left: auto !important;
            right: auto !important; bottom: auto !important;
            width: 100% !important;
            transform: none !important;
          }
        }
        @media (max-width: 480px) {
          .about-visual { grid-template-columns: 1fr; }
          .about-card-3d { padding: 22px; }
        }
      `}</style>
    </>
  );
};

export default About;
