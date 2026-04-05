import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Identity',     href: '#about'       },
  { name: 'Capabilities', href: '#skills'      },
  { name: 'Trajectory',   href: '#experience'  },
  { name: 'Architecture', href: '#case-studies'},
  { name: 'Systems',      href: '#projects'    },
  { name: 'Link',         href: '#contact'     },
];

const Navbar = () => {
  const [scrolled, setScrolled]         = useState(false);
  const [mobileMenuOpen, setMobileOpen] = useState(false);
  const [activeSection, setActive]      = useState('');

  // Scroll & resize handlers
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  // Active section via IntersectionObserver
  useEffect(() => {
    const ids = navItems.map(n => n.href.replace('#', ''));
    const observers = [];

    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach(o => o.disconnect());
  }, []);

  const close = () => setMobileOpen(false);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
        <a href="#home" className="nav-logo" onClick={close}>
          S<span>.</span>Mandal
        </a>

        <ul className="nav-links desktop-menu" role="list">
          {navItems.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={`nav-link interactive ${isActive ? 'active' : ''}`}
                >
                  {item.name}
                  {isActive && (
                    <span className="nav-active-dot" aria-hidden="true" />
                  )}
                </a>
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
            {navItems.map((item, i) => {
              const id = item.href.replace('#', '');
              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`interactive ${activeSection === id ? 'mob-active' : ''}`}
                    onClick={close}
                  >
                    <span className="nav-num">/0{i + 1}</span>
                    {item.name}
                  </a>
                </li>
              );
            })}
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

        /* Logo */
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

        /* Desktop links */
        .desktop-menu { display: flex; gap: 28px; list-style: none; }
        .nav-link {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 10.5px;
          font-weight: 500;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          font-family: var(--font-mono);
          position: relative;
          padding-bottom: 3px;
          transition: color 0.3s ease;
        }
        .nav-link:hover { color: var(--accent); }
        .nav-link.active { color: var(--accent); }

        /* Active underline dot */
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

        /* Mobile toggle */
        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          padding: 4px;
          line-height: 0;
        }

        /* Mobile overlay */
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

        /* Breakpoints */
        @media (max-width: 1100px) { .desktop-menu { gap: 20px; } }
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
