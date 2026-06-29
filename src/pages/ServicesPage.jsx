import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Phase 1 shell — full Services content (4 pillars) lands in Phase 3.
const ServicesPage = () => (
  <>
    <Helmet>
      <title>Services — Forge & Function</title>
      <meta name="description" content="What Forge & Function builds: AI systems & agents, full-stack platforms, automation & trading systems, and data & infrastructure." />
    </Helmet>

    <section className="route-page section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-label">Services</div>
        <h1 className="section-title">What we build</h1>
        <p className="page-lead">
          From multi-agent AI systems to full-stack platforms and automation — we design,
          build, and ship production software end to end. Detailed capabilities are on the way.
        </p>
        <Link to="/contact" className="btn btn-primary">Start a project</Link>
      </motion.div>

      <style>{`
        .page-lead {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 620px;
          margin-bottom: 36px;
        }
        .route-page.section-container { padding-top: 160px; min-height: 80vh; }
      `}</style>
    </section>
  </>
);

export default ServicesPage;
