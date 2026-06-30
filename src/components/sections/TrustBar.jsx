import { motion } from 'framer-motion';
import studio from '../../data/studio.json';

const TrustBar = () => {
  const { label, tech = [], engagementsLabel, engagements = [] } = studio.trust || {};

  return (
    <section className="trust-bar">
      <motion.div
        className="section-container trust-inner"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="trust-group">
          <span className="trust-label">{label}</span>
          <div className="trust-items">
            {tech.map((t) => (
              <span key={t} className="trust-chip">{t}</span>
            ))}
          </div>
        </div>

        {engagements.length > 0 && (
          <div className="trust-group trust-group--engagements">
            <span className="trust-label">{engagementsLabel}</span>
            <div className="trust-items">
              {engagements.map((e) => (
                <span key={e} className="trust-name">{e}</span>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      <style>{`
        .trust-bar {
          position: relative;
          z-index: 10;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: rgba(255,255,255,0.012);
        }
        .trust-inner {
          padding-top: 36px !important;
          padding-bottom: 36px !important;
          display: flex;
          justify-content: space-between;
          gap: 32px 56px;
          flex-wrap: wrap;
          align-items: center;
        }
        .trust-group { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        .trust-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--accent);
          opacity: 0.7;
          white-space: nowrap;
        }
        .trust-items { display: flex; flex-wrap: wrap; gap: 10px 22px; align-items: center; }
        .trust-chip {
          font-family: var(--font-mono);
          font-size: 13px;
          color: var(--text-muted);
          transition: color 0.3s ease;
        }
        .trust-chip:hover { color: #fff; }
        .trust-name {
          font-size: 13px;
          color: var(--text-muted);
          font-weight: 500;
        }
        .trust-group--engagements .trust-label { color: var(--text-muted); }

        @media (max-width: 760px) {
          .trust-inner { flex-direction: column; align-items: flex-start; gap: 24px; }
        }
      `}</style>
    </section>
  );
};

export default TrustBar;
