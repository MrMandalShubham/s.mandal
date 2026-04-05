import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const check = () => setVisible(window.scrollY > window.innerHeight * 0.75);
    window.addEventListener('scroll', check, { passive: true });
    return () => window.removeEventListener('scroll', check);
  }, []);

  return (
    <>
      <AnimatePresence>
        {visible && (
          <motion.button
            className="btt-btn interactive"
            initial={{ opacity: 0, scale: 0.4, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.4, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.88 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
          >
            <ArrowUp size={17} />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`
        .btt-btn {
          position: fixed;
          bottom: 32px;
          right: 32px;
          z-index: 500;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(0, 163, 255, 0.1);
          border: 1px solid rgba(0, 163, 255, 0.3);
          color: var(--accent);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .btt-btn:hover {
          background: var(--accent);
          color: #000;
          border-color: var(--accent);
          box-shadow: 0 0 24px var(--accent-glow), 0 8px 20px rgba(0,163,255,0.25);
        }
        @media (max-width: 480px) {
          .btt-btn { bottom: 20px; right: 16px; width: 42px; height: 42px; }
        }
      `}</style>
    </>
  );
};

export default BackToTop;
