import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import studio from '../../data/studio.json';

// Self-contained count-up: parses a leading number, preserves any suffix (+, %).
const useCountUp = (targetStr, isInView) => {
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!isInView) return;
    const match = String(targetStr).match(/^([\d.]+)(.*)$/);
    if (!match) { setDisplay(targetStr); return; }

    const target = parseFloat(match[1]);
    const suffix = match[2];
    const duration = 1400;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setDisplay(`${Math.floor(target * eased)}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplay(`${target}${suffix}`);
    };
    requestAnimationFrame(tick);
  }, [isInView, targetStr]);

  return display;
};

const Metric = ({ value, label }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const display = useCountUp(value, inView);
  return (
    <div ref={ref} className="metric">
      <div className="metric-value">{display}</div>
      <div className="metric-label">{label}</div>
    </div>
  );
};

const Metrics = () => {
  const metrics = studio.metrics || [];
  return (
    <section className="metrics-section">
      <motion.div
        className="section-container metrics-grid"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6 }}
      >
        {metrics.map((m) => (
          <Metric key={m.label} value={m.value} label={m.label} />
        ))}
      </motion.div>

      <style>{`
        .metrics-section { position: relative; z-index: 10; }
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 24px;
        }
        .metric {
          text-align: center;
          padding: 24px 12px;
          border-left: 1px solid var(--border);
        }
        .metric:first-child { border-left: none; }
        .metric-value {
          font-family: var(--font-heading);
          font-size: clamp(36px, 6vw, 64px);
          font-weight: 700;
          color: var(--accent);
          line-height: 1;
          text-shadow: 0 0 24px var(--accent-glow);
          font-variant-numeric: tabular-nums;
        }
        .metric-label {
          margin-top: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
        }
        @media (max-width: 720px) {
          .metrics-grid { grid-template-columns: 1fr 1fr; gap: 16px; }
          .metric:nth-child(3) { border-left: none; }
        }
        @media (max-width: 420px) {
          .metric-label { font-size: 10px; }
        }
      `}</style>
    </section>
  );
};

export default Metrics;
