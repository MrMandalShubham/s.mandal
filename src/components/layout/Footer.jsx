import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import contact from '../../data/contact.json';

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const footerNav = [
  { name: 'Work',     path: '/work'     },
  { name: 'Services', path: '/services' },
  { name: 'About',    path: '/about'    },
  { name: 'Process',  path: '/process'  },
  { name: 'Contact',  path: '/contact'  },
];

const Footer = () => {
  const year = new Date().getFullYear();
  const {
    email = 'shubhammandal00e@gmail.com',
    linkedin = 'https://linkedin.com/in/shubh2023az',
  } = contact || {};
  const github = 'https://github.com/MrMandalShubham';

  return (
    <>
      <footer>
        <div className="footer-inner">
          <div className="footer-brand">
            <div className="footer-logo">Forge<span>&amp;</span>Function</div>
            <p className="footer-tagline">
              An AI engineering studio. We design and ship production-grade intelligent systems for teams worldwide.
            </p>
            <div className="footer-social">
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="interactive">
                <GitHubIcon />
              </a>
              <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="interactive">
                <LinkedInIcon />
              </a>
              <a href={`mailto:${email}`} aria-label="Email" className="interactive">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <nav className="footer-nav" aria-label="Footer">
            <span className="footer-nav-label">Studio</span>
            {footerNav.map((item) => (
              <Link key={item.name} to={item.path} className="interactive">{item.name}</Link>
            ))}
          </nav>
        </div>

        <div className="footer-bottom">
          <span className="copyright">
            &copy; {year} Forge &amp; Function &nbsp;·&nbsp; Founded &amp; led by Shubham Mandal
          </span>
          <span className="status">
            <span className="status-dot" aria-hidden="true" />
            SYSTEM OPERATIONAL
          </span>
        </div>
      </footer>

      <style>{`
        footer {
          border-top: 1px solid var(--border);
          position: relative;
          z-index: 10;
          background: rgba(0, 0, 0, 0.25);
        }
        .footer-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 48px 40px;
          display: flex;
          justify-content: space-between;
          gap: 48px;
          flex-wrap: wrap;
        }
        .footer-brand { max-width: 420px; }
        .footer-logo {
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 700;
          color: #fff;
          letter-spacing: -0.01em;
          margin-bottom: 16px;
        }
        .footer-logo span { color: var(--accent); padding: 0 1px; }
        .footer-tagline {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 24px;
        }
        .footer-social { display: flex; gap: 14px; }
        .footer-social a {
          width: 40px; height: 40px;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-muted);
          transition: all 0.3s ease;
        }
        .footer-social a:hover {
          color: var(--accent);
          border-color: var(--accent);
          transform: translateY(-2px);
        }

        .footer-nav {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .footer-nav-label {
          font-family: var(--font-mono);
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 0.2em;
          color: var(--accent);
          opacity: 0.6;
          margin-bottom: 4px;
        }
        .footer-nav a {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 14px;
          transition: color 0.3s ease;
        }
        .footer-nav a:hover { color: #fff; }

        .footer-bottom {
          max-width: 1200px;
          margin: 0 auto;
          padding: 24px 48px;
          border-top: 1px solid var(--border);
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .copyright {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.1em;
          color: rgba(255,255,255,0.35);
        }
        .status {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.18em;
          color: var(--accent);
          display: flex;
          align-items: center;
          gap: 7px;
          text-transform: uppercase;
        }
        .status-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--accent);
          box-shadow: 0 0 6px var(--accent-glow);
          animation: pulse 2.5s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0.3; }
        }

        @media (max-width: 700px) {
          .footer-inner { padding: 48px 24px 32px; gap: 36px; }
          .footer-bottom {
            padding: 20px 24px;
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }
        }
        @media (max-width: 480px) {
          .footer-inner { padding: 40px 16px 28px; }
          .footer-bottom { padding: 18px 16px; }
        }
      `}</style>
    </>
  );
};

export default Footer;
