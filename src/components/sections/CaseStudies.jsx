import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ExternalLink } from 'lucide-react';
import caseStudiesData from '../../data/caseStudies.json';

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const CaseStudyCard = ({ study }) => (
  <motion.div
    className="case-study-card glass-panel"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <div className="study-header">
      <div className="study-category">
        <span className="blink-dot" />
        {study?.category}
      </div>
      <div className="study-status">{study?.status}</div>
    </div>

    <div className="study-main">
      <div className="study-info">
        <h2>{study?.title}</h2>
        <h3>{study?.subtitle}</h3>
        {study?.description && <p className="study-desc">{study.description}</p>}

        <div className="study-tech">
          {study?.techStack?.map(tech => (
            <span key={tech} className="tech-chip">{tech}</span>
          ))}
        </div>

        {study?.impact?.length > 0 && (
          <div className="study-impact">
            <h4>System Impact</h4>
            <ul>
              {study.impact.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        )}

        <div className="study-actions">
          {study?.links?.github && (
            <a href={study.links.github} target="_blank" rel="noopener noreferrer" className="btn-icon">
              <GitHubIcon /> Source System
            </a>
          )}
          {study?.links?.demo && study.links.demo !== '#' && (
            <a href={study.links.demo} target="_blank" rel="noopener noreferrer" className="btn-icon">
              <ExternalLink size={18} /> Live Deployment
            </a>
          )}
        </div>
      </div>

      {study?.architecture && (
        <div className="study-architecture">
          <div className="architecture-label">
            <Cpu size={14} /> System Architecture Blueprint v1.0
          </div>
          <div className="blueprint-container">
            <pre className="blueprint-text">{study.architecture}</pre>
            <div className="blueprint-overlay" />
            <div className="scanline" />
          </div>
        </div>
      )}
    </div>
  </motion.div>
);

const CaseStudies = () => {
  const caseStudies = caseStudiesData || [];

  return (
    <section id="case-studies" className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="section-label cs-label">Advanced Architecture</div>
        <h2 className="section-title cs-title">System Deep Dives &amp; Contracts</h2>
      </motion.div>

      <div className="case-studies-list">
        {caseStudies.map((study, idx) => (
          <CaseStudyCard key={idx} study={study} />
        ))}
      </div>

      <style>{`
        .cs-label, .cs-title { text-align: center; justify-content: center; }

        .case-studies-list {
          display: flex;
          flex-direction: column;
          gap: 64px;
          margin-top: 64px;
        }

        .case-study-card {
          padding: 56px;
          display: flex;
          flex-direction: column;
          gap: 48px;
          background: rgba(10, 10, 10, 0.4);
          border-color: rgba(0, 163, 255, 0.1);
        }

        .study-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }

        .study-category {
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--accent);
          letter-spacing: 0.1em;
          display: flex;
          align-items: center;
          gap: 8px;
          text-transform: uppercase;
        }

        .blink-dot {
          width: 6px;
          height: 6px;
          background: var(--accent);
          border-radius: 50%;
          animation: blink 1.5s infinite;
          box-shadow: 0 0 8px var(--accent);
          flex-shrink: 0;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }

        .study-status {
          font-family: var(--font-mono);
          font-size: 10px;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 12px;
          border-radius: 4px;
          color: var(--text-muted);
          border: 1px solid var(--border);
          white-space: nowrap;
        }

        .study-main {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 56px;
          align-items: start;
        }

        .study-info h2 {
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 700;
          margin-bottom: 8px;
          color: #fff;
          line-height: 1.2;
        }

        .study-info h3 {
          font-size: clamp(14px, 2vw, 18px);
          font-weight: 400;
          color: var(--accent);
          margin-bottom: 28px;
          opacity: 0.8;
        }

        .study-desc {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 28px;
        }

        .study-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 32px;
        }

        .tech-chip {
          font-family: var(--font-mono);
          font-size: 11px;
          padding: 5px 12px;
          background: rgba(0, 163, 255, 0.05);
          border: 1px solid rgba(0, 163, 255, 0.1);
          color: var(--accent);
          border-radius: 4px;
        }

        .study-impact h4 {
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #fff;
          margin-bottom: 14px;
          font-family: var(--font-mono);
          opacity: 0.7;
        }

        .study-impact ul {
          list-style: none;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 36px;
        }

        .study-impact li {
          font-size: 14px;
          color: var(--text-muted);
          padding-left: 20px;
          position: relative;
          line-height: 1.5;
        }

        .study-impact li::before {
          content: '>';
          position: absolute;
          left: 0;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 12px;
        }

        .study-actions {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .btn-icon {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: #fff;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
          transition: all 0.3s ease;
          opacity: 0.7;
          padding: 8px 0;
        }

        .btn-icon:hover {
          opacity: 1;
          color: var(--accent);
        }

        /* Architecture panel */
        .study-architecture {
          position: relative;
          min-width: 0;
        }

        .architecture-label {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text-muted);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          gap: 8px;
          opacity: 0.5;
        }

        .blueprint-container {
          background: rgba(0, 0, 0, 0.6);
          border: 1px solid rgba(0, 163, 255, 0.2);
          border-radius: 8px;
          padding: 24px;
          overflow-x: auto;
          position: relative;
          box-shadow: inset 0 0 40px rgba(0, 163, 255, 0.05);
          -webkit-overflow-scrolling: touch;
          max-height: 480px;
          overflow-y: auto;
        }

        .blueprint-container::-webkit-scrollbar { width: 4px; height: 4px; }
        .blueprint-container::-webkit-scrollbar-thumb {
          background: var(--accent-muted);
          border-radius: 4px;
        }

        .blueprint-text {
          font-family: var(--font-mono);
          font-size: 9.5px;
          line-height: 1.25;
          color: var(--accent);
          white-space: pre;
          opacity: 0.85;
          text-shadow: 0 0 5px var(--accent-glow);
          display: block;
        }

        .blueprint-overlay {
          position: absolute;
          inset: 0;
          background: repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0, 0, 0, 0.08) 2px,
            rgba(0, 0, 0, 0.08) 4px
          );
          pointer-events: none;
          border-radius: 8px;
        }

        .scanline {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 2px;
          background: rgba(0, 163, 255, 0.08);
          animation: scan 4s linear infinite;
          box-shadow: 0 0 15px var(--accent-glow);
          pointer-events: none;
        }

        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }

        /* ── Responsive ── */
        @media (max-width: 1100px) {
          .study-main { grid-template-columns: 1fr; gap: 40px; }
          .case-study-card { padding: 40px; gap: 36px; }
        }

        @media (max-width: 900px) {
          .case-study-card { padding: 32px 24px; gap: 28px; }
          .case-studies-list { gap: 40px; margin-top: 40px; }
          .blueprint-container { padding: 16px; }
          .blueprint-text { font-size: 8px; }
        }

        @media (max-width: 480px) {
          .case-study-card { padding: 20px 16px; gap: 24px; }
          .study-tech { gap: 6px; }
          .tech-chip { font-size: 10px; padding: 4px 10px; }
          .blueprint-text { font-size: 7px; line-height: 1.2; }
          .blueprint-container { padding: 12px; max-height: 320px; }
        }
      `}</style>
    </section>
  );
};

export default CaseStudies;
