import { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  useEffect(() => {
    const onMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Update CSS variables for mouse-tracking effects in other components
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' ||
        target.tagName.toLowerCase() === 'button' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('interactive')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseDown = () => setIsMouseDown(true);
    const handleMouseUp = () => setIsMouseDown(false);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  return (
    <>
      <div 
        className={`cursor-dot ${isMouseDown ? 'pressed' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      ></div>
      <div 
        className={`cursor-ring ${isHovered ? 'hovered' : ''} ${isMouseDown ? 'pressed' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      ></div>
      <style>{`
        .cursor-dot {
          position: fixed;
          width: 4px;
          height: 4px;
          background-color: var(--accent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 10001;
          transform: translate(-50%, -50%);
          transition: transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.3s;
          box-shadow: 0 0 10px var(--accent-glow);
        }
        .cursor-dot.pressed {
          transform: translate(-50%, -50%) scale(0.5);
        }
        .cursor-ring {
          position: fixed;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(0, 163, 255, 0.3);
          border-radius: 50%;
          pointer-events: none;
          z-index: 10000;
          transform: translate(-50%, -50%);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cursor-ring::after {
          content: '';
          position: absolute;
          inset: -4px;
          border: 1px solid var(--accent);
          border-radius: 50%;
          opacity: 0;
          transform: scale(1.2);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .cursor-ring.hovered {
          width: 64px;
          height: 64px;
          background-color: rgba(0, 163, 255, 0.05);
          border-color: var(--accent);
        }
        .cursor-ring.hovered::after {
          opacity: 0.2;
          transform: scale(1);
        }
        .cursor-ring.pressed {
          transform: translate(-50%, -50%) scale(0.8);
          border-color: var(--accent);
        }
        body {
          cursor: none !important;
        }
        a, button, .interactive {
          cursor: none !important;
        }
        @media (max-width: 900px) {
          .cursor-dot, .cursor-ring {
            display: none;
          }
          body, a, button, .interactive {
            cursor: auto !important;
          }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
