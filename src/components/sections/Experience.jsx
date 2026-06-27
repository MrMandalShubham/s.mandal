import { motion } from 'framer-motion';
import experienceList from '../../data/experience.json';

const Experience = () => {
  const experience = experienceList || [];

  return (
    <>
      <section id="experience" className="section-container exp-section">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">Deployments</div>
          <h2 className="section-title">Deployment History</h2>
        </motion.div>

        <div className="timeline">
          {/* Animated draw-down line replaces ::before pseudo-element */}
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ originY: 0 }}
          />

          {experience.map((exp, idx) => (
            <motion.div
              className="timeline-item"
              key={idx}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: idx * 0.18 }}
            >
              {/* Pulsing dot */}
              <div className="timeline-dot">
                <div className="dot-pulse" />
              </div>

              <div className="timeline-header">
                <div className="header-main">
                  <div className="timeline-company">{exp.company}</div>
                  <div className="timeline-role">{exp.role}</div>
                </div>
                <div className="timeline-date">
                  <span className="terminal-prompt">{'>'}</span> {exp.date}
                </div>
              </div>

              <ul className="timeline-desc">
                {exp.desc.map((item, dIdx) => (
                  <motion.li
                    key={dIdx}
                    initial={{ opacity: 0, x: 12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.35 + dIdx * 0.08 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      <style>{`
        /* Section glow */
        .exp-section {
          position: relative;
          overflow: visible;
        }
        .exp-section::before {
          content: '';
          position: absolute;
          top: 5%;
          left: -8%;
          width: 50%;
          height: 90%;
          background: radial-gradient(ellipse, rgba(0,163,255,0.045) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        /* Timeline wrapper */
        .timeline {
          position: relative;
          padding-left: 48px;
          margin-top: 56px;
          z-index: 1;
        }

        /* Animated draw line */
        .timeline-line {
          position: absolute;
          left: 18px;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent), transparent 90%);
          opacity: 0.3;
          transform-origin: top;
        }

        .timeline-item {
          position: relative;
          margin-bottom: 72px;
        }
        .timeline-item:last-child { margin-bottom: 0; }

        /* Dot */
        .timeline-dot {
          position: absolute;
          left: -40px;
          top: 9px;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          border: 2px solid var(--accent);
          background: var(--bg);
          z-index: 2;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .dot-pulse {
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 50%;
          animation: statusPulse 2.2s infinite;
        }
        @keyframes statusPulse {
          0%   { transform: scale(1); opacity: 1; }
          50%  { transform: scale(1.6); opacity: 0.35; box-shadow: 0 0 10px var(--accent); }
          100% { transform: scale(1); opacity: 1; }
        }

        /* Header */
        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 22px;
        }
        .timeline-company {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 4px;
        }
        .timeline-role {
          font-size: clamp(18px, 3.5vw, 27px);
          font-weight: 600;
          color: #fff;
          line-height: 1.2;
        }
        .timeline-date {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          background: rgba(255,255,255,0.03);
          padding: 6px 12px;
          border-radius: 4px;
          border: 1px solid var(--border);
          white-space: nowrap;
          flex-shrink: 0;
        }
        .terminal-prompt { color: var(--accent); margin-right: 6px; }

        /* Description */
        .timeline-desc {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 13px;
          max-width: 800px;
        }
        .timeline-desc li {
          font-size: clamp(13px, 1.7vw, 15px);
          color: var(--text-muted);
          line-height: 1.7;
          padding-left: 22px;
          position: relative;
        }
        .timeline-desc li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 13px;
          width: 8px;
          height: 1px;
          background: var(--accent);
          opacity: 0.5;
        }

        /* Responsive */
        @media (max-width: 900px) {
          .timeline { padding-left: 32px; margin-top: 40px; }
          .timeline-line { left: 10px; }
          .timeline-dot { left: -30px; }
          .timeline-item { margin-bottom: 56px; }
        }
        @media (max-width: 640px) {
          .timeline { padding-left: 24px; }
          .timeline-line { left: 7px; }
          .timeline-dot { left: -24px; width: 14px; height: 14px; }
          .timeline-date { font-size: 10px; }
        }
        @media (max-width: 480px) {
          .timeline { padding-left: 20px; }
          .timeline-dot { left: -20px; }
          .timeline-date { width: 100%; }
        }
      `}</style>
    </>
  );
};

export default Experience;
