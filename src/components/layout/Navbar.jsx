import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Overview',     path: '/overview'     },
  { name: 'Stack',        path: '/stack'        },
  { name: 'Deployments',  path: '/deployments'  },
  { name: 'Architecture', path: '/architecture' },
  { name: 'Systems',      path: '/systems'      },
  { name: 'Connect',      path: '/connect'      },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    const onResize = () => { if (window.innerWidth > 900) setMobileOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // Close the mobile menu whenever the route changes
  useEffect(() => { setMobileOpen(false); }, [location.pathname]);

  const close = () => setMobileOpen(false);

  const isActive = (path) =>
    location.pathname === path ||
    (path === '/systems' && location.pathname.startsWith('/systems'));

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
        <Link to="/" className="nav-logo" onClick={close}>
          S<span>.</span>Mandal
        </Link>

        <ul className="nav-links desktop-menu" role="list">
          {navLinks.map((item) => {
            const active = isActive(item.path);
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`nav-link interactive ${active ? 'active' : ''}`}
                >
                  {item.name}
                  {active && <span className="nav-active-dot" aria-hidden="true" />}
                </Link>
              </li>
            );
          })}
        </ul>

        <button
          className="mobile-toggle interactive"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          aria-expanded={mobileMenuOpen}
        >
          <Menu size={22} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={`mobile-menu ${mobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="mobile-menu-inner glass-panel">
          <div className="mobile-top">
            <span className="nav-logo">S<span>.</span>Mandal</span>
            <button
              className="close-menu interactive"
              onClick={close}
              aria-label="Close menu"
            >
              <X size={26} />
            </button>
          </div>

          <ul className="nav-links-mobile" role="list">
            {navLinks.map((item, i) => (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`interactive ${isActive(item.path) ? 'mob-active' : ''}`}
                  onClick={close}
                >
                  <span className="nav-num">/0{i + 1}</span>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 100;
          padding: 26px 48px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .navbar.scrolled {
          background: rgba(5, 5, 5, 0.78);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: 13px 48px;
          border-bottom: 1px solid var(--border);
        }

        .nav-logo {
          font-family: var(--font-heading);
          font-size: 22px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: #fff;
          text-decoration: none;
          flex-shrink: 0;
        }
        .nav-logo span { color: var(--accent); text-shadow: 0 0 10px var(--accent-glow); }

        .desktop-menu { display: flex; gap: 20px; list-style: none; }
        .nav-link {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          font-family: var(--font-mono);
          position: relative;
          padding-bottom: 3px;
          transition: color 0.3s ease;
          white-space: nowrap;
        }
        .nav-link:hover { color: var(--accent); }
        .nav-link.active { color: var(--accent); }

        .nav-active-dot {
          position: absolute;
          bottom: -6px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: var(--accent);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-glow);
          animation: dotPop 0.3s ease;
        }
        @keyframes dotPop {
          from { transform: translateX(-50%) scale(0); opacity: 0; }
          to   { transform: translateX(-50%) scale(1); opacity: 1; }
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 4px;
          line-height: 0;
        }

        .mobile-menu {
          position: fixed;
          inset: 0;
          z-index: 200;
          padding: 14px;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s cubic-bezier(0.16, 1, 0.3, 1),
                      visibility 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          pointer-events: none;
        }
        .mobile-menu.open { opacity: 1; visibility: visible; pointer-events: all; }

        .mobile-menu-inner {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 24px 24px 36px;
          border-radius: 18px;
          overflow-y: auto;
        }
        .mobile-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 44px;
        }
        .close-menu {
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 4px;
          line-height: 0;
        }

        .nav-links-mobile { list-style: none; display: flex; flex-direction: column; gap: 2px; flex: 1; justify-content: center; }
        .nav-links-mobile a {
          text-decoration: none;
          color: rgba(255,255,255,0.7);
          font-family: var(--font-heading);
          font-size: clamp(26px, 8vw, 42px);
          font-weight: 700;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          padding: 10px 0;
          gap: 3px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          transition: color 0.3s ease;
        }
        .nav-links-mobile a:hover,
        .nav-links-mobile a.mob-active { color: var(--accent); }
        .nav-num {
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent);
          opacity: 0.45;
          letter-spacing: 0.15em;
        }

        @media (max-width: 1180px) { .desktop-menu { gap: 16px; } .nav-link { letter-spacing: 0.16em; } }
        @media (max-width: 1000px) { .desktop-menu { gap: 13px; } .nav-link { font-size: 10px; letter-spacing: 0.1em; } }
        @media (max-width: 900px) {
          .navbar { padding: 16px 24px; }
          .navbar.scrolled { padding: 11px 24px; }
          .desktop-menu { display: none; }
          .mobile-toggle { display: block; }
          .nav-logo { font-size: 19px; }
        }
        @media (max-width: 480px) {
          .navbar { padding: 13px 16px; }
          .navbar.scrolled { padding: 9px 16px; }
          .mobile-menu { padding: 10px; }
          .mobile-menu-inner { padding: 20px 20px 32px; border-radius: 14px; }
          .mobile-top { margin-bottom: 32px; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
