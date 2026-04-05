import { motion } from 'framer-motion';
import { useState } from 'react';
import projectsList from '../../data/projects.json';

const ProjectCard = ({ project, variants }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      className="project-card glass-panel"
      variants={variants}
      onMouseMove={handleMouseMove}
      whileHover={{
        y: -8,
        borderColor: 'var(--accent)',
        boxShadow: '0 20px 40px rgba(0, 163, 255, 0.1)',
      }}
      style={{
        '--m-x': `${mousePos.x}px`,
        '--m-y': `${mousePos.y}px`,
      }}
    >
      <div className="project-id">SYSTEM_{project?.id}</div>
      <h3>{project?.title}</h3>
      <p>{project?.desc}</p>
      <div className="project-tags">
        {project?.tags?.map((tag, tIdx) => (
          <span key={tIdx} className="tag">{tag}</span>
        ))}
      </div>
      <div className="card-border-glow" />
    </motion.div>
  );
};

const Projects = () => {
  const projects = projectsList || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <>
      <section id="projects" className="section-container">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label">Engineering Log</div>
          <h2 className="section-title">AI Solutions &amp; Digital Systems</h2>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
        >
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} variants={itemVariants} />
          ))}
        </motion.div>

      </section>

      <style>{`
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
          margin-top: 56px;
        }
        .project-card {
          padding: 40px;
          display: flex;
          flex-direction: column;
          gap: 18px;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
        }
        .project-id {
          font-family: var(--font-mono);
          font-size: 10px;
          color: var(--accent);
          letter-spacing: 0.2em;
          opacity: 0.55;
        }
        .project-card h3 {
          font-size: clamp(18px, 2.5vw, 22px);
          font-weight: 600;
          color: #fff;
          line-height: 1.3;
        }
        .project-card p {
          font-size: clamp(13px, 1.8vw, 15px);
          color: var(--text-muted);
          line-height: 1.7;
          flex-grow: 1;
        }
        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
        }
        .tag {
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.03);
          padding: 5px 12px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          font-family: var(--font-mono);
          transition: color 0.3s ease, border-color 0.3s ease;
        }
        .project-card:hover .tag {
          border-color: rgba(0, 163, 255, 0.15);
        }
        .card-border-glow {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at var(--m-x) var(--m-y), rgba(0, 163, 255, 0.12), transparent 45%);
          opacity: 0;
          transition: opacity 0.4s;
          pointer-events: none;
        }
        .project-card:hover .card-border-glow { opacity: 1; }

        @media (max-width: 900px) {
          .projects-grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
          .project-card { padding: 28px; }
        }
        @media (max-width: 640px) {
          .projects-grid { grid-template-columns: 1fr; gap: 16px; margin-top: 40px; }
        }
        @media (max-width: 480px) {
          .project-card { padding: 22px; gap: 14px; }
        }
      `}</style>
    </>
  );
};

export default Projects;
