import { motion } from 'framer-motion';
import skillsList from '../../data/skills.json';
import educationList from '../../data/education.json';
import certificationsList from '../../data/certifications.json';

const containerVariants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.88, y: 6 },
  show:   { opacity: 1, scale: 1,    y: 0, transition: { duration: 0.38 } },
};

const Skills = () => {
  const skills         = skillsList       || [];
  const education      = educationList    || [];
  const certifications = certificationsList || [];

  return (
    <>
      <section className="skills-wrap skills-section" id="skills">
        <div className="section-container">

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label">Capabilities</div>
            <h2 className="section-title">Technological Stack</h2>
          </motion.div>

          <div className="skills-grid">
            {skills.map((category, idx) => (
              <motion.div
                className={`skill-category glass-panel ${
                  category.category === 'Soft Skills' ? 'soft-skills' :
                  idx === 0 ? 'large' : ''
                }`}
                key={idx}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
              >
                <div className="category-header">
                  <span className="category-num">0{idx + 1}</span>
                  <h3>{category.category}</h3>
                </div>

                <motion.div
                  className="skills-list"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {category.items.map((skill, sIdx) => (
                    <motion.div
                      key={sIdx}
                      className="skill-tag"
                      variants={itemVariants}
                      whileHover={{ scale: 1.06 }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </motion.div>

                <div className="category-glow" />
              </motion.div>
            ))}
          </div>

          {/* Credentials */}
          <div className="credentials-row">
            <motion.div
              className="credential-block glass-panel"
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="credential-label">Academic Foundation</div>
              {education.map((edu, i) => (
                <div key={i} className="edu-item">
                  <div className="edu-icon-wrap">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                      stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                  </div>
                  <div className="edu-info">
                    <h4>{edu.degree}</h4>
                    <p className="edu-inst">{edu.institution}</p>
                    <div className="edu-meta">
                      <span>{edu.date}</span>
                      <span className="separator">|</span>
                      <span>GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              className="credential-block glass-panel"
              initial={{ opacity: 0, x: 22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.18 }}
            >
              <div className="credential-label">Professional Credentials</div>
              <div className="certs-lists">
                {certifications.map((group, gIdx) => (
                  <div key={gIdx} className="cert-group">
                    <h5>{group.type}</h5>
                    <ul className="cert-list">
                      {group.items.map((cert, cIdx) => (
                        <li key={cIdx}>
                          <span className="cert-bullet" />
                          {cert}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      <style>{`
        .skills-section {
          position: relative;
          overflow: visible;
        }
        /* Section glow — top-right */
        .skills-section::before {
          content: '';
          position: absolute;
          top: -5%;
          right: -5%;
          width: 50%;
          height: 80%;
          background: radial-gradient(ellipse, rgba(0,163,255,0.04) 0%, transparent 65%);
          pointer-events: none;
          z-index: 0;
        }

        .skills-wrap { position: relative; z-index: 2; }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 20px;
          margin-bottom: 20px;
          position: relative;
          z-index: 1;
        }
        .skill-category {
          padding: 36px;
          min-height: 240px;
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
          overflow: hidden;
          transition: transform 0.4s ease, border-color 0.4s ease;
        }
        .skill-category:hover {
          transform: translateY(-5px);
          border-color: rgba(0, 163, 255, 0.4);
        }
        .skill-category.large { grid-column: span 2; }
        .soft-skills {
          background: rgba(0, 163, 255, 0.03);
          border-color: rgba(0, 163, 255, 0.12);
        }

        .category-header { display: flex; flex-direction: column; gap: 6px; }
        .category-num {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          opacity: 0.45;
        }
        .skill-category h3 {
          font-size: clamp(17px, 2.4vw, 21px);
          font-weight: 600;
          color: #fff;
        }

        .skills-list { display: flex; flex-wrap: wrap; gap: 10px; }

        /* ── Skill tag with sparkle glow on hover ── */
        .skill-tag {
          font-size: 12px;
          color: var(--text-muted);
          background: rgba(255,255,255,0.03);
          padding: 7px 14px;
          border-radius: 7px;
          border: 1px solid rgba(255,255,255,0.06);
          cursor: default;
          font-family: var(--font-mono);
          position: relative;
          overflow: hidden;
          transition: color 0.3s ease, border-color 0.3s ease,
                      background 0.3s ease, box-shadow 0.3s ease;
        }
        .skill-tag:hover {
          color: var(--accent);
          border-color: rgba(0,163,255,0.35);
          background: rgba(0,163,255,0.06);
          box-shadow: 0 0 14px rgba(0,163,255,0.18),
                      inset 0 0 12px rgba(0,163,255,0.05);
        }
        /* Shimmer sweep on hover */
        .skill-tag::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(0,163,255,0.12),
            transparent
          );
          transition: none;
          pointer-events: none;
        }
        .skill-tag:hover::after {
          animation: shimmer 0.55s ease forwards;
        }
        @keyframes shimmer {
          from { left: -60%; }
          to   { left: 130%; }
        }

        .category-glow {
          position: absolute;
          bottom: -20px; right: -20px;
          width: 110px; height: 110px;
          background: radial-gradient(circle, var(--accent-muted), transparent 70%);
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        .skill-category:hover .category-glow { opacity: 1; }

        /* Credentials */
        .credentials-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          position: relative;
          z-index: 1;
        }
        .credential-block { padding: 36px; }
        .credential-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--accent);
          margin-bottom: 28px;
        }

        .edu-item { display: flex; gap: 18px; align-items: flex-start; }
        .edu-icon-wrap {
          width: 46px; height: 46px;
          display: flex; align-items: center; justify-content: center;
          border-radius: 10px;
          background: var(--accent-muted);
          border: 1px solid rgba(0,163,255,0.15);
          flex-shrink: 0;
        }
        .edu-info h4 { font-size: clamp(13px, 2vw, 16px); margin-bottom: 5px; color: #fff; line-height: 1.3; }
        .edu-inst { font-size: 12px; color: var(--text-muted); margin-bottom: 9px; line-height: 1.4; }
        .edu-meta {
          display: flex; flex-wrap: wrap; gap: 8px;
          font-family: var(--font-mono); font-size: 11px;
          color: var(--text-muted); opacity: 0.7;
        }
        .separator { color: var(--accent); opacity: 0.45; }

        .certs-lists { display: flex; flex-direction: column; gap: 18px; }
        .cert-group h5 {
          font-size: 10px; text-transform: uppercase; color: #fff;
          margin-bottom: 9px; opacity: 0.38; letter-spacing: 0.12em;
        }
        .cert-list { list-style: none; display: flex; flex-direction: column; gap: 8px; }
        .cert-list li {
          font-size: 13px; color: var(--text-muted);
          display: flex; align-items: center; gap: 10px; line-height: 1.4;
        }
        .cert-bullet {
          width: 5px; height: 5px; border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 8px var(--accent-glow);
          flex-shrink: 0;
        }

        /* Responsive */
        @media (max-width: 1100px) { .skill-category.large { grid-column: span 1; } }
        @media (max-width: 900px) {
          .skill-category { padding: 28px; gap: 18px; min-height: auto; }
          .credential-block { padding: 28px; }
          .credentials-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 640px) {
          .skills-grid { grid-template-columns: 1fr; gap: 14px; }
          .credentials-row { gap: 14px; }
        }
        @media (max-width: 480px) {
          .skill-category { padding: 20px; }
          .credential-block { padding: 20px; }
          .edu-item { gap: 12px; }
          .edu-icon-wrap { width: 38px; height: 38px; }
        }
      `}</style>
    </>
  );
};

export default Skills;
