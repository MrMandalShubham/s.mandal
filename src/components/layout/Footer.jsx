const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <>
      <footer>
        <div className="footer-inner">
          <div className="footer-logo">S<span>.</span>Mandal</div>
          <p className="footer-text">
            <span className="copyright">&copy; {year} Shubham Mandal</span>
            <span className="sep">|</span>
            <span className="status">
              <span className="status-dot" aria-hidden="true" />
              SYSTEM OPERATIONAL
            </span>
          </p>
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
          padding: 40px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 20px;
          flex-wrap: wrap;
        }
        .footer-logo {
          font-family: var(--font-heading);
          font-size: 18px;
          font-weight: 700;
          color: rgba(255,255,255,0.3);
          letter-spacing: -0.02em;
        }
        .footer-logo span { color: var(--accent); }

        .footer-text {
          font-family: var(--font-mono);
          font-size: 10px;
          letter-spacing: 0.18em;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 14px;
          text-transform: uppercase;
          flex-wrap: wrap;
          justify-content: flex-end;
        }
        .copyright { color: rgba(255,255,255,0.3); }
        .sep { color: var(--accent); opacity: 0.3; }
        .status {
          color: var(--accent);
          display: flex;
          align-items: center;
          gap: 7px;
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

        @media (max-width: 900px) {
          .footer-inner {
            padding: 32px 24px;
            flex-direction: column;
            align-items: center;
            text-align: center;
            gap: 16px;
          }
          .footer-text { justify-content: center; }
          .sep { display: none; }
        }
        @media (max-width: 480px) {
          .footer-inner { padding: 28px 16px; }
          .footer-text { flex-direction: column; gap: 10px; }
        }
      `}</style>
    </>
  );
};

export default Footer;
