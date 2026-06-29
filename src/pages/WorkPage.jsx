import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowRight } from 'lucide-react';
import ProjectStatusBadge from '../components/ui/ProjectStatusBadge';
import projectsList from '../data/projects.json';

const STATUS_ORDER = ['shipped', 'ongoing', 'active', 'beta'];

const WorkPage = () => {
  const projects = projectsList || [];
  const [status, setStatus] = useState('all');
  const [category, setCategory] = useState('all');

  // Derive filter options straight from the data so they stay in sync as it's edited
  const statuses = useMemo(() => {
    const set = [...new Set(projects.map((p) => p.status).filter(Boolean))];
    return set.sort((a, b) => STATUS_ORDER.indexOf(a) - STATUS_ORDER.indexOf(b));
  }, [projects]);

  const categories = useMemo(
    () => [...new Set(projects.map((p) => p.category).filter(Boolean))].sort(),
    [projects]
  );

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (status === 'all' || p.status === status) &&
          (category === 'all' || p.category === category)
      ),
    [projects, status, category]
  );

  const reset = () => { setStatus('all'); setCategory('all'); };
  const hasFilter = status !== 'all' || category !== 'all';

  return (
    <>
      <Helmet>
        <title>Work — Forge & Function</title>
        <meta name="description" content="Selected work from Forge & Function — production AI systems, full-stack platforms, and automation we've designed and shipped. Filter by status and domain, then open any case study." />
      </Helmet>

      <section className="systems-page">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="section-label">Selected Work</div>
            <h1 className="section-title">Systems we&apos;ve shipped</h1>
            <p className="systems-page-sub">
              Every project is a production system we designed and built — from enterprise AI platforms
              to trading engines and full-stack products. Open any one for the problem, the architecture, and the impact.
            </p>
          </motion.div>

          {/* ── Filters ── */}
          <motion.div
            className="sys-filters"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <div className="filter-group">
              <span className="filter-label">Status</span>
              <div className="filter-pills">
                <button
                  className={`filter-pill interactive ${status === 'all' ? 'on' : ''}`}
                  onClick={() => setStatus('all')}
                >
                  All
                </button>
                {statuses.map((s) => (
                  <button
                    key={s}
                    className={`filter-pill interactive ${status === s ? 'on' : ''}`}
                    onClick={() => setStatus(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <span className="filter-label">Domain</span>
              <div className="filter-pills">
                <button
                  className={`filter-pill interactive ${category === 'all' ? 'on' : ''}`}
                  onClick={() => setCategory('all')}
                >
                  All
                </button>
                {categories.map((c) => (
                  <button
                    key={c}
                    className={`filter-pill interactive ${category === c ? 'on' : ''}`}
                    onClick={() => setCategory(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="sys-count">
            <span>{filtered.length} project{filtered.length !== 1 ? 's' : ''}</span>
            {hasFilter && (
              <button className="sys-reset interactive" onClick={reset}>
                Clear filters
              </button>
            )}
          </div>

          {/* ── Grid ── */}
          <motion.div className="systems-page-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((project, idx) => (
                <motion.div
                  key={project.slug || project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={`/work/${project.slug || project.id}`}
                    className="sys-card glass-panel"
                  >
                    <div className="sys-card-top">
                      <span className="sys-card-num">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <ProjectStatusBadge status={project.status} />
                    </div>

                    <h2>{project.title}</h2>
                    <p>{project.shortDesc || project.desc}</p>

                    <div className="sys-tags">
                      {(project.tags || []).map((tag, i) => (
                        <span key={i} className="tag">{tag}</span>
                      ))}
                    </div>

                    <div className="sys-card-footer">
                      <span className="sys-card-cat">{project.category}</span>
                      <span className="sys-view">
                        View Case Study <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <motion.div
              className="sys-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p>No projects match these filters.</p>
              <button className="btn btn-outline interactive" onClick={reset}>
                Clear filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <style>{`
        .systems-page {
          padding-top: 120px;
          min-height: 100vh;
          position: relative;
          z-index: 10;
        }
        .systems-page-sub {
          font-size: clamp(14px, 2vw, 17px);
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 660px;
          margin-bottom: 40px;
        }

        /* ── Filters ── */
        .sys-filters {
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-bottom: 28px;
          padding-bottom: 28px;
          border-bottom: 1px solid var(--border);
        }
        .filter-group {
          display: flex;
          align-items: baseline;
          gap: 18px;
          flex-wrap: wrap;
        }
        .filter-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          opacity: 0.6;
          min-width: 56px;
          flex-shrink: 0;
        }
        .filter-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .filter-pill {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-muted);
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border);
          padding: 7px 14px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
        }
        .filter-pill:hover { color: #fff; border-color: rgba(255,255,255,0.25); }
        .filter-pill.on {
          color: var(--accent);
          border-color: var(--accent);
          background: rgba(0,163,255,0.08);
          box-shadow: 0 0 12px rgba(0,163,255,0.12);
        }

        .sys-count {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 28px;
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }
        .sys-reset {
          background: none;
          border: none;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 0.1em;
          cursor: pointer;
          padding: 0;
          opacity: 0.8;
          transition: opacity 0.3s;
        }
        .sys-reset:hover { opacity: 1; text-decoration: underline; }

        /* ── Grid ── */
        .systems-page-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 24px;
        }

        .sys-card {
          display: flex;
          flex-direction: column;
          gap: 16px;
          padding: 36px;
          text-decoration: none;
          color: inherit;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          height: 100%;
        }
        .sys-card:hover {
          transform: translateY(-6px);
          border-color: var(--accent);
          box-shadow: 0 20px 40px rgba(0, 163, 255, 0.1);
        }
        .sys-card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .sys-card-num {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--accent);
          opacity: 0.5;
          letter-spacing: 0.2em;
        }
        .sys-card h2 {
          font-size: clamp(18px, 2.5vw, 22px);
          font-weight: 600;
          color: #fff;
          line-height: 1.3;
        }
        .sys-card p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.7;
          flex-grow: 1;
        }
        .sys-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        .sys-card-footer {
          padding-top: 14px;
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .sys-card-cat {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--text-muted);
          opacity: 0.6;
          letter-spacing: 0.05em;
        }
        .sys-view {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: color 0.3s;
          flex-shrink: 0;
        }
        .sys-card:hover .sys-view { color: var(--accent); }

        .sys-empty {
          text-align: center;
          padding: 80px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
        }
        .sys-empty p {
          color: var(--text-muted);
          font-size: 15px;
        }

        @media (max-width: 900px) {
          .systems-page { padding-top: 100px; }
          .systems-page-grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
          .sys-card { padding: 28px; }
        }
        @media (max-width: 640px) {
          .systems-page-grid { grid-template-columns: 1fr; gap: 16px; }
          .filter-group { gap: 10px; }
          .filter-label { min-width: auto; width: 100%; }
        }
        @media (max-width: 480px) {
          .sys-card { padding: 22px; gap: 14px; }
        }
      `}</style>
    </>
  );
};

export default WorkPage;
