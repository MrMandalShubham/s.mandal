import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Hero from '../components/sections/Hero';

const hubCards = [
  { to: '/overview',     num: '01', label: 'Overview',     desc: 'Who I am, and how I bridge applied AI with resilient enterprise infrastructure.' },
  { to: '/stack',        num: '02', label: 'Stack',        desc: 'The languages, frameworks, and platforms I ship production systems with.' },
  { to: '/deployments',  num: '03', label: 'Deployments',  desc: 'Roles and systems delivered to production across 3+ years.' },
  { to: '/architecture', num: '04', label: 'Architecture', desc: 'Deep dives into how my flagship systems are designed.' },
  { to: '/systems',      num: '05', label: 'Systems',      desc: 'The full archive of products and platforms I have built.' },
  { to: '/connect',      num: '06', label: 'Connect',      desc: 'Start a conversation or commission a build.' },
];

const LandingPage = () => (
  <>
    <Helmet>
      <title>Shubham Mandal — AI Engineer & Platform Architect</title>
      <meta name="description" content="The platform of Shubham Mandal — AI Engineer building production-grade intelligent systems. Explore the stack, deployments, architecture, and full systems archive, or start a contract." />
    </Helmet>

    <Hero />

    <section className="hub section-container" id="index">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="section-label">System Index</div>
        <h2 className="section-title">Explore the Platform</h2>
        <p className="hub-sub">
          This isn&apos;t a résumé — it&apos;s a live map of the systems I design, ship, and operate.
          Pick an entry point.
        </p>
      </motion.div>

      <div className="hub-grid">
        {hubCards.map((c, i) => (
          <motion.div
            key={c.to}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
          >
            <Link to={c.to} className="hub-card glass-panel interactive">
              <div className="hub-card-top">
                <span className="hub-num">{c.num}</span>
                <ArrowUpRight className="hub-arrow" size={18} />
              </div>
              <h3>{c.label}</h3>
              <p>{c.desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="hub-cta glass-panel"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h3>Have a system that needs building?</h3>
          <p>Available for AI engineering contracts & platform development worldwide.</p>
        </div>
        <Link to="/connect" className="btn btn-primary hub-cta-btn">
          Start a Conversation <ArrowRight size={16} />
        </Link>
      </motion.div>
    </section>

    <style>{`
      .hub {
        position: relative;
        z-index: 10;
      }
      .hub-sub {
        font-size: clamp(14px, 2vw, 17px);
        color: var(--text-muted);
        line-height: 1.7;
        max-width: 620px;
        margin-bottom: 56px;
      }
      .hub-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 20px;
        margin-bottom: 56px;
      }
      .hub-card {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 32px;
        text-decoration: none;
        color: inherit;
        height: 100%;
        transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
      }
      .hub-card:hover {
        transform: translateY(-6px);
        border-color: var(--accent);
        box-shadow: 0 20px 40px rgba(0, 163, 255, 0.1);
      }
      .hub-card-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .hub-num {
        font-family: var(--font-mono);
        font-size: 11px;
        color: var(--accent);
        opacity: 0.5;
        letter-spacing: 0.2em;
      }
      .hub-arrow {
        color: var(--text-muted);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), color 0.3s;
      }
      .hub-card:hover .hub-arrow {
        color: var(--accent);
        transform: translate(3px, -3px);
      }
      .hub-card h3 {
        font-size: clamp(18px, 2.5vw, 22px);
        font-weight: 600;
        color: #fff;
      }
      .hub-card p {
        font-size: 14px;
        color: var(--text-muted);
        line-height: 1.65;
      }

      .hub-cta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 28px;
        padding: 40px 44px;
        flex-wrap: wrap;
        border-color: rgba(0, 163, 255, 0.15);
      }
      .hub-cta h3 {
        font-size: clamp(18px, 3vw, 24px);
        font-weight: 600;
        color: #fff;
        margin-bottom: 8px;
      }
      .hub-cta p {
        font-size: 14px;
        color: var(--text-muted);
      }
      .hub-cta-btn {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }

      @media (max-width: 640px) {
        .hub-grid { grid-template-columns: 1fr; gap: 16px; }
        .hub-card { padding: 26px; }
        .hub-cta { padding: 32px 28px; gap: 20px; }
        .hub-cta-btn { width: 100%; justify-content: center; }
      }
    `}</style>
  </>
);

export default LandingPage;
