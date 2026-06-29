import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Phase 1 shell — full Process content (engagement steps) lands in Phase 3.
const ProcessPage = () => (
  <>
    <Helmet>
      <title>Process — Forge & Function</title>
      <meta name="description" content="How Forge & Function works: discovery, architecture, build, and ship & support — a clear engagement model from idea to production." />
    </Helmet>

    <section className="route-page section-container">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-label">Process</div>
        <h1 className="section-title">How we work</h1>
        <p className="page-lead">
          A clear path from idea to production: discovery, architecture, build, and ship &amp; support.
          The full engagement model is on the way.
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

export default ProcessPage;
