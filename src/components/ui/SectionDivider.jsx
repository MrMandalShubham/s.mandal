import { motion } from 'framer-motion';

const SectionDivider = ({ num, label }) => (
  <>
    <motion.div
      className="sec-divider"
      initial={{ opacity: 0, scaleX: 0 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="divider-badge">
        <span className="divider-num">{String(num).padStart(2, '0')}</span>
        {label && <span className="divider-label">{label}</span>}
      </div>
    </motion.div>

    <style>{`
      .sec-divider {
        position: relative;
        z-index: 5;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0 48px;
        height: 1px;
        background: linear-gradient(
          90deg,
          transparent 0%,
          var(--border) 20%,
          var(--border) 80%,
          transparent 100%
        );
      }
      .divider-badge {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 10px;
        background: var(--bg);
        padding: 0 16px;
      }
      .divider-num {
        font-family: var(--font-mono);
        font-size: 10px;
        color: var(--accent);
        opacity: 0.45;
        letter-spacing: 0.2em;
      }
      .divider-label {
        font-family: var(--font-mono);
        font-size: 9px;
        color: var(--text-muted);
        opacity: 0.25;
        letter-spacing: 0.35em;
        text-transform: uppercase;
      }

      @media (max-width: 480px) {
        .sec-divider { padding: 0 20px; }
        .divider-badge { padding: 0 12px; }
        .divider-label { display: none; }
      }
    `}</style>
  </>
);

export default SectionDivider;
