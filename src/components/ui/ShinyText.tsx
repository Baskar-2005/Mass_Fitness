import React from 'react';

interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  variant?: 'lime' | 'silver' | 'dark-lime';
  className?: string;
}

/**
 * React Bits ShinyText-JS-CSS component implementation
 * Applies an animated metallic / electric-lime light sweep across text.
 */
export const ShinyText: React.FC<ShinyTextProps> = ({
  text,
  disabled = false,
  speed = 3.2,
  variant = 'lime',
  className = '',
}) => {
  const gradientMap = {
    lime: 'linear-gradient(115deg, #C6FF00 0%, #C6FF00 38%, #FFFFFF 50%, #C6FF00 62%, #C6FF00 100%)',
    silver:
      'linear-gradient(115deg, #B8BCBA 0%, #B8BCBA 38%, #FFFFFF 50%, #C6FF00 58%, #B8BCBA 100%)',
    'dark-lime':
      'linear-gradient(115deg, #090A0A 0%, #090A0A 38%, #5b7500 50%, #090A0A 62%, #090A0A 100%)',
  };

  return (
    <span
      style={{
        backgroundImage: gradientMap[variant],
        backgroundSize: '220% 100%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        animationDuration: `${speed}s`,
      }}
      className={`inline-block ${
        disabled ? '' : 'animate-reactbits-shiny'
      } ${className}`}
    >
      {text}
    </span>
  );
};
