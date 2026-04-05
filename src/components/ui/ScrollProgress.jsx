import { useEffect, useState } from 'react';

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (scrolled / total) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '2px',
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #00a3ff 0%, rgba(0,163,255,0.6) 100%)',
        boxShadow: '0 0 12px rgba(0,163,255,0.7), 0 0 4px rgba(0,163,255,0.4)',
        zIndex: 99999,
        pointerEvents: 'none',
        transition: 'width 0.06s linear',
      }}
    />
  );
};

export default ScrollProgress;
