import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import ProjectStatusBadge from '../ui/ProjectStatusBadge';
import studio from '../../data/studio.json';
import projectsList from '../../data/projects.json';

const FeaturedWork = () => {
  const featuredSlugs = studio.featured || [];
  const projects = projectsList || [];
  const featured = featuredSlugs
    .map((slug) => projects.find((p) => (p.slug || p.id) === slug))
    .filter(Boolean);

  if (featured.length === 0) return null;

  return (
    <section className="featured-section section-container">
      <motion.div
        className="featured-head"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <div className="section-label">Selected Work</div>
          <h2 className="section-title">Systems we've shipped</h2>
        </div>
        <Link to="/work" className="featured-all interactive">
          View all work <ArrowRight size={15} />
        </Link>
      </motion.div>

      <div className="featured-grid">
        {featured.map((p, i) => (
          <motion.div
            key={p.slug || p.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
          >
            <Link to={`/work/${p.slug || p.id}`} className="fw-card glass-panel">
              <div className="fw-card-top">
                <ProjectStatusBadge status={p.status} />
                <ArrowUpRight className="fw-arrow" size={18} />
              </div>
              <h3>{p.title}</h3>
              <p>{p.shortDesc || p.desc}</p>
              <div className="fw-tags">
                {(p.tags || []).slice(0, 3).map((t, idx) => (
                  <span key={idx} className="tag">{t}</span>
                ))}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <style>{`
        .featured-section { position: relative; z-index: 10; }
        .featured-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 20px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }
        .featured-all {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: color 0.3s ease, gap 0.3s ease;
          white-space: nowrap;
          padding-bottom: 8px;
        }
        .featured-all:hover { color: var(--accent); gap: 12px; }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .fw-card {
          display: flex;
          flex-direction: column;
          gap: 14px;
          padding: 32px;
          height: 100%;
          text-decoration: none;
          color: inherit;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.5s, box-shadow 0.5s;
        }
        .fw-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 20px 40px rgba(0, 163, 255, 0.1);
        }
        .fw-card-top { display: flex; align-items: center; justify-content: space-between; }
        .fw-arrow { color: var(--text-muted); transition: transform 0.4s, color 0.3s; }
        .fw-card:hover .fw-arrow { color: var(--accent); transform: translate(3px, -3px); }
        .fw-card h3 {
          font-size: clamp(17px, 2.2vw, 21px);
          font-weight: 600;
          color: #fff;
          line-height: 1.3;
        }
        .fw-card p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.65;
          flex-grow: 1;
        }
        .fw-tags { display: flex; flex-wrap: wrap; gap: 8px; }

        @media (max-width: 980px) {
          .featured-grid { grid-template-columns: 1fr 1fr; }
          .featured-grid > div:last-child { grid-column: 1 / -1; }
        }
        @media (max-width: 640px) {
          .featured-grid { grid-template-columns: 1fr; }
          .featured-grid > div:last-child { grid-column: auto; }
          .fw-card { padding: 26px; }
        }
      `}</style>
    </section>
  );
};

export default FeaturedWork;
