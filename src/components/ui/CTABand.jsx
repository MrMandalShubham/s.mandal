import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable call-to-action band. Used on Home and (later) other pages.
 */
const CTABand = ({ title, text, label = 'Start a project', to = '/contact' }) => (
  <section className="cta-band-section">
    <div className="section-container">
      <motion.div
        className="cta-band glass-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="cta-band-copy">
          <h2>{title}</h2>
          {text && <p>{text}</p>}
        </div>
        <Link to={to} className="btn btn-primary cta-band-btn">
          {label} <ArrowRight size={16} />
        </Link>
      </motion.div>
    </div>

    <style>{`
      .cta-band-section { position: relative; z-index: 10; }
      .cta-band {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 28px;
        padding: 48px 52px;
        flex-wrap: wrap;
        border-color: rgba(0, 163, 255, 0.18);
      }
      .cta-band-copy h2 {
        font-size: clamp(22px, 3.5vw, 34px);
        font-weight: 700;
        color: #fff;
        margin-bottom: 10px;
        line-height: 1.15;
      }
      .cta-band-copy p {
        font-size: 15px;
        color: var(--text-muted);
        line-height: 1.6;
        max-width: 520px;
      }
      .cta-band-btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }
      @media (max-width: 640px) {
        .cta-band { padding: 36px 28px; gap: 22px; }
        .cta-band-btn { width: 100%; justify-content: center; }
      }
    `}</style>
  </section>
);

export default CTABand;
