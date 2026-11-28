import React from 'react';
import { useScrollInView } from '../../hooks/useScrollInView';

interface BlurTextProps {
  text: string;
  className?: string;
  delayStep?: number;
  once?: boolean;
}

/**
 * React Bits BlurText component:
 * Animates each word from blurred + offset to crisp focus when scrolled into view.
 */
export const BlurText: React.FC<BlurTextProps> = ({
  text,
  className = '',
  delayStep = 0.022,
  once = false,
}) => {
  const { ref, isInView } = useScrollInView<HTMLParagraphElement>({
    threshold: 0.12,
    once,
  });
  const words = text.trim().split(/\s+/);

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translate3d(0, 0px, 0)' : 'translate3d(0, 12px, 0)',
            filter: isInView ? 'blur(0px)' : 'blur(7px)',
            transition: `opacity 450ms cubic-bezier(0.16, 1, 0.3, 1) ${
              index * delayStep
            }s, transform 480ms cubic-bezier(0.16, 1, 0.3, 1) ${
              index * delayStep
            }s, filter 450ms cubic-bezier(0.16, 1, 0.3, 1) ${index * delayStep}s`,
          }}
          className="inline-block mr-[0.28em] will-change-[transform,opacity,filter]"
        >
          {word}
        </span>
      ))}
    </p>
  );
};
