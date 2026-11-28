import React, { useEffect, useState } from 'react';
import { useScrollInView } from '../../hooks/useScrollInView';

interface DecryptedTextProps {
  text: string;
  className?: string;
  speed?: number;
  once?: boolean;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#·';

/**
 * React Bits DecryptedText component:
 * Scrambles characters rapidly into the target string whenever the element scrolls into view.
 */
export const DecryptedText: React.FC<DecryptedTextProps> = ({
  text,
  className = '',
  speed = 22,
  once = false,
}) => {
  const { ref, isInView } = useScrollInView<HTMLSpanElement>({
    threshold: 0.2,
    once,
  });
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayText(text);
      return;
    }

    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ' || char === '·' || char === '.') return char;
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iteration += 1.5;
      if (iteration >= text.length) {
        setDisplayText(text);
        window.clearInterval(interval);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [isInView, text, speed]);

  return (
    <span ref={ref} className={`inline-block font-mono ${className}`} aria-label={text}>
      {displayText}
    </span>
  );
};
