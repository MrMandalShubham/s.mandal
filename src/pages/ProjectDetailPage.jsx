import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import ProjectStatusBadge from '../components/ui/ProjectStatusBadge';
import projectsList from '../data/projects.json';

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const projects = projectsList || [];

  const currentIdx = projects.findIndex(
    (p) => (p.slug || p.id) === slug
  );
  const project = projects[currentIdx];

  if (!project) {
    return (
      <>
        <Helmet><title>Project Not Found — Shubham Mandal</title></Helmet>
        <section className="pd-not-found">
          <div className="section-container" style={{ textAlign: 'center', paddingTop: 200 }}>
            <h1 className="section-title">Project Not Found</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: 32 }}>
              The project you're looking for doesn't exist or has been moved.
            </p>
            <Link to="/systems" className="btn btn-primary">Browse All Systems</Link>
          </div>
        </section>
      </>
    );
  }

  const prevProject = currentIdx > 0 ? projects[currentIdx - 1] : null;
  const nextProject = currentIdx < projects.length - 1 ? projects[currentIdx + 1] : null;

  const techStack = project.techStack || {};
  const hasTechGroups = typeof techStack === 'object' && !Array.isArray(techStack);
  const techGroups = hasTechGroups
    ? Object.entries(techStack)
    : [['stack', Array.isArray(techStack) ? techStack : project.tags || []]];

  return (
    <>
      <Helmet>
        <title>{project.title} — Shubham Mandal</title>
        <meta name="description" content={project.shortDesc || project.desc} />
      </Helmet>

      <section className="pd-page">
        <div className="section-container">

          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link to="/systems" className="pd-back interactive">
              <ArrowLeft size={16} /> Back to Systems
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            className="pd-header"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            <div className="pd-meta">
              {project.category && (
                <span className="pd-category">{project.category}</span>
              )}
              <ProjectStatusBadge status={project.status} />
            </div>

            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-subtitle">{project.shortDesc || project.desc}</p>

            {project.client && (
              <div className="pd-client">
                <span className="pd-client-label">Client</span>
                <span>{project.client}</span>
              </div>
            )}
          </motion.div>

          {/* Tech Stack */}
          <motion.div
            className="pd-tech-section"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h2 className="pd-section-heading">Tech Architecture</h2>
            <div className="pd-tech-groups">
              {techGroups.map(([group, techs]) => (
                <div key={group} className="pd-tech-group glass-panel">
                  <div className="pd-tech-group-label">{group}</div>
                  <div className="pd-tech-list">
                    {techs.map((tech, i) => (
                      <span key={i} className="tech-chip">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Problem */}
          {project.problem && (
            <motion.div
              className="pd-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              <h2 className="pd-section-heading">The Problem</h2>
              <p className="pd-paragraph">{project.problem}</p>
            </motion.div>
          )}

          {/* Solution */}
          {project.solution && (
            <motion.div
              className="pd-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <h2 className="pd-section-heading">The Solution</h2>
              <p className="pd-paragraph">{project.solution}</p>
            </motion.div>
          )}

          {/* Features */}
          {project.features?.length > 0 && (
            <motion.div
              className="pd-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              <h2 className="pd-section-heading">Key Features</h2>
              <ul className="pd-feature-list">
                {project.features.map((feat, i) => (
                  <li key={i}>{feat}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Impact */}
          {project.impact?.length > 0 && (
            <motion.div
              className="pd-block"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <h2 className="pd-section-heading">Impact</h2>
              <ul className="pd-impact-list">
                {project.impact.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          )}

          {/* Links */}
          {(project.links?.github || (project.links?.live && project.links.live !== '#')) && (
            <motion.div
              className="pd-links"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.5 }}
            >
              {project.links.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline pd-link-btn">
                  <GitHubIcon /> View Source
                </a>
              )}
              {project.links.live && project.links.live !== '#' && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn-outline pd-link-btn">
                  <ExternalLink size={18} /> Live Demo
                </a>
              )}
            </motion.div>
          )}

          {/* Prev / Next */}
          <motion.div
            className="pd-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.5 }}
          >
            {prevProject ? (
              <Link to={`/systems/${prevProject.slug || prevProject.id}`} className="pd-nav-link pd-nav-prev interactive">
                <ArrowLeft size={14} />
                <div>
                  <span className="pd-nav-label">Previous</span>
                  <span className="pd-nav-name">{prevProject.title}</span>
                </div>
              </Link>
            ) : <div />}
            {nextProject ? (
              <Link to={`/systems/${nextProject.slug || nextProject.id}`} className="pd-nav-link pd-nav-next interactive">
                <div>
                  <span className="pd-nav-label">Next</span>
                  <span className="pd-nav-name">{nextProject.title}</span>
                </div>
                <ArrowRight size={14} />
              </Link>
            ) : <div />}
          </motion.div>

          {/* Hire CTA */}
          <motion.div
            className="pd-hire glass-panel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.6 }}
          >
            <h3>Interested in building something similar?</h3>
            <p>I'm available for AI engineering contracts & platform development worldwide.</p>
            <Link to="/connect" className="btn btn-primary">Start a Conversation</Link>
          </motion.div>

        </div>
      </section>

      <style>{`
        .pd-page {
          padding-top: 120px;
          min-height: 100vh;
          position: relative;
          z-index: 10;
        }

        .pd-back {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          color: var(--text-muted);
          text-decoration: none;
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 0.1em;
          margin-bottom: 48px;
          transition: color 0.3s;
        }
        .pd-back:hover { color: var(--accent); }

        .pd-header { margin-bottom: 56px; }
        .pd-meta {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }
        .pd-category {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent);
        }
        .pd-title {
          font-size: clamp(28px, 5vw, 52px);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 16px;
          background: linear-gradient(to bottom, #fff, #888);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .pd-subtitle {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 700px;
        }
        .pd-client {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 20px;
          font-size: 13px;
          color: var(--text-muted);
        }
        .pd-client-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: var(--accent);
          opacity: 0.6;
        }

        .pd-section-heading {
          font-family: var(--font-mono);
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.25em;
          color: var(--accent);
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .pd-section-heading::before {
          content: '';
          width: 24px;
          height: 1px;
          background: var(--accent);
          opacity: 0.5;
        }

        .pd-block { margin-bottom: 48px; }

        .pd-paragraph {
          font-size: clamp(14px, 1.8vw, 16px);
          color: var(--text-muted);
          line-height: 1.8;
          max-width: 800px;
        }

        .pd-tech-section { margin-bottom: 56px; }
        .pd-tech-groups {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 16px;
        }
        .pd-tech-group { padding: 24px; }
        .pd-tech-group-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          color: #fff;
          opacity: 0.4;
          margin-bottom: 14px;
        }
        .pd-tech-list { display: flex; flex-wrap: wrap; gap: 8px; }

        .pd-feature-list, .pd-impact-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 12px;
          max-width: 800px;
        }
        .pd-feature-list li, .pd-impact-list li {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.7;
          padding-left: 22px;
          position: relative;
        }
        .pd-feature-list li::before {
          content: '>';
          position: absolute;
          left: 0;
          color: var(--accent);
          font-family: var(--font-mono);
          font-size: 12px;
        }
        .pd-impact-list li::before {
          content: '';
          position: absolute;
          left: 2px;
          top: 10px;
          width: 8px;
          height: 1px;
          background: var(--accent);
        }

        .pd-links {
          display: flex;
          gap: 16px;
          margin-bottom: 72px;
          flex-wrap: wrap;
        }
        .pd-link-btn {
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }

        .pd-nav {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          padding: 36px 0;
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          margin-bottom: 56px;
        }
        .pd-nav-link {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--text-muted);
          transition: color 0.3s;
          max-width: 45%;
        }
        .pd-nav-link:hover { color: var(--accent); }
        .pd-nav-next { text-align: right; margin-left: auto; }
        .pd-nav-label {
          display: block;
          font-family: var(--font-mono);
          font-size: 9px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          opacity: 0.5;
          margin-bottom: 4px;
        }
        .pd-nav-name {
          font-size: 14px;
          font-weight: 500;
          color: #fff;
        }

        .pd-hire {
          text-align: center;
          padding: 56px 36px;
          margin-bottom: 40px;
          border-color: rgba(0, 163, 255, 0.15);
        }
        .pd-hire h3 {
          font-size: clamp(18px, 3vw, 26px);
          font-weight: 600;
          color: #fff;
          margin-bottom: 12px;
        }
        .pd-hire p {
          font-size: 15px;
          color: var(--text-muted);
          margin-bottom: 28px;
        }

        @media (max-width: 900px) {
          .pd-page { padding-top: 100px; }
          .pd-header { margin-bottom: 40px; }
          .pd-tech-groups { grid-template-columns: 1fr 1fr; }
          .pd-hire { padding: 40px 24px; }
        }
        @media (max-width: 640px) {
          .pd-tech-groups { grid-template-columns: 1fr; }
          .pd-nav { flex-direction: column; gap: 24px; }
          .pd-nav-link { max-width: 100%; }
          .pd-nav-next { text-align: left; margin-left: 0; flex-direction: row-reverse; }
        }
        @media (max-width: 480px) {
          .pd-hire { padding: 32px 20px; }
          .pd-back { margin-bottom: 32px; }
        }
      `}</style>
    </>
  );
};

export default ProjectDetailPage;
