import React, { useEffect, useState } from 'react';

export const ScrollProgress: React.FC = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min(Math.max(scrollTop / docHeight, 0), 1));
      }
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `scaleX(${progress})`,
        transition: 'transform 90ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-[#C6FF00] origin-left z-[60] pointer-events-none"
    />
  );
};
