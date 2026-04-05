import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';
import contact from '../../data/contact.json';

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="contact-icon"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Contact = () => {
  const {
    email = 'shubhammandal00e@gmail.com',
    phone = '+91 9301782499',
    linkedin = 'https://linkedin.com/in/shubh2023az',
  } = contact || {};

  // Extract handle from LinkedIn URL: "https://linkedin.com/in/shubh2023az" → "in/shubh2023az"
  const linkedinHandle = (() => {
    const match = linkedin.match(/linkedin\.com\/(in\/[^/]+)/);
    return match ? match[1] : 'LinkedIn';
  })();

  const telHref = `tel:${phone.replace(/\s/g, '')}`;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <>
      <section className="contact-section" id="contact">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-label contact-label">Establish Connection</div>
          <h2 className="contact-big">
            Let&apos;s Build<br />
            Something <span>Extraordinary</span>
          </h2>
          <p className="contact-sub">
            Available for AI engineering contracts, infrastructure consulting,
            and high-impact digital architectural roles worldwide.
          </p>

          <motion.div
            className="contact-links"
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.a
              href={`mailto:${email}`}
              className="contact-pill glass-panel interactive"
              variants={itemVariants}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <Mail size={18} className="contact-icon" />
              <span className="pill-text">{email}</span>
            </motion.a>

            <motion.a
              href={telHref}
              className="contact-pill glass-panel interactive"
              variants={itemVariants}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <Phone size={18} className="contact-icon" />
              <span className="pill-text">{phone}</span>
            </motion.a>

            <motion.a
              href={linkedin}
              className="contact-pill glass-panel interactive"
              target="_blank"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ scale: 1.03, borderColor: 'var(--accent)' }}
            >
              <LinkedInIcon />
              <span className="pill-text">{linkedinHandle}</span>
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      <style>{`
        .contact-section {
          text-align: center;
          padding: 160px 48px;
          position: relative;
          z-index: 10;
        }
        .contact-label {
          justify-content: center;
        }
        .contact-big {
          font-family: var(--font-heading);
          font-size: clamp(36px, 8vw, 84px);
          font-weight: 800;
          margin-bottom: 24px;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #fff;
        }
        .contact-big span {
          color: var(--accent);
          text-shadow: 0 0 20px var(--accent-glow);
        }
        .contact-sub {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          margin-bottom: 64px;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          line-height: 1.7;
        }
        .contact-links {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }
        .contact-pill {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 18px 28px;
          border-radius: 12px;
          text-decoration: none;
          color: #fff;
          font-size: 13px;
          font-family: var(--font-mono);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          min-width: 0;
          word-break: break-all;
        }
        .contact-icon {
          color: var(--accent);
          flex-shrink: 0;
        }
        .pill-text {
          letter-spacing: 0.03em;
          opacity: 0.9;
        }

        @media (max-width: 900px) {
          .contact-section { padding: 100px 24px; }
          .contact-links { flex-direction: column; align-items: stretch; }
          .contact-pill {
            width: 100%;
            justify-content: flex-start;
            padding: 16px 24px;
          }
        }
        @media (max-width: 480px) {
          .contact-section { padding: 80px 20px; }
          .contact-big { font-size: clamp(32px, 10vw, 52px); }
          .contact-sub { margin-bottom: 40px; }
          .contact-pill { font-size: 12px; padding: 14px 20px; gap: 10px; }
        }
      `}</style>
    </>
  );
};

export default Contact;
