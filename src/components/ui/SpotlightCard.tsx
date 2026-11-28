import React, { useState } from 'react';
import { useScrollInView } from '../../hooks/useScrollInView';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  index?: number;
  spotlightColor?: string;
  enableTilt?: boolean;
  as?: 'div' | 'article' | 'figure';
}

/**
 * React Bits SpotlightCard + Scroll-Triggered Reveal + 3D Tilt:
 * - Reveals with staggered cubic-bezier motion on scroll
 * - Tracks mouse cursor to render a radial spotlight glow and 3D perspective tilt
 */
export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  index = 0,
  spotlightColor = 'rgba(198, 255, 0, 0.14)',
  enableTilt = false,
  as: Tag = 'div',
}) => {
  const { ref, isInView } = useScrollInView<HTMLElement>({
    threshold: 0.12,
    once: false,
  });
  const [pos, setPos] = useState({ x: 0, y: 0, opacity: 0, rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    let rx = 0;
    let ry = 0;
    if (enableTilt) {
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      rx = ((y - cy) / cy) * -3.5;
      ry = ((x - cx) / cx) * 3.5;
    }
    setPos({ x, y, opacity: 1, rx, ry });
  };

  const handleMouseLeave = () => {
    setPos((prev) => ({ ...prev, opacity: 0, rx: 0, ry: 0 }));
  };

  const delaySec = (index % 6) * 0.065;
  const scrollTranslateY = isInView ? 0 : 28;
  const scrollScale = isInView ? 1 : 0.97;

  const transformString = enableTilt
    ? `perspective(1000px) translate3d(0, ${scrollTranslateY}px, 0) scale(${scrollScale}) rotateX(${pos.rx}deg) rotateY(${pos.ry}deg)`
    : `translate3d(0, ${scrollTranslateY}px, 0) scale(${scrollScale})`;

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        opacity: isInView ? 1 : 0,
        transform: transformString,
        transition: `opacity 520ms cubic-bezier(0.16, 1, 0.3, 1) ${delaySec}s, transform ${
          pos.opacity ? '150ms' : '540ms'
        } cubic-bezier(0.16, 1, 0.3, 1) ${pos.opacity ? '0s' : `${delaySec}s`}`,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Dynamic Cursor Spotlight Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
        style={{
          opacity: pos.opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      {children}
    </Tag>
  );
};
