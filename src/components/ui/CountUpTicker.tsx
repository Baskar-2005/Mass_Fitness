import React, { useEffect, useState } from 'react';
import { useScrollInView } from '../../hooks/useScrollInView';

interface CountUpTickerProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  durationMs?: number;
  className?: string;
  padTwoDigits?: boolean;
}

/**
 * React Bits CountUp / Magic UI NumberTicker component:
 * Smoothly counts from 0 to target value whenever scrolled into the viewport.
 */
export const CountUpTicker: React.FC<CountUpTickerProps> = ({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  durationMs = 850,
  className = '',
  padTwoDigits = false,
}) => {
  const { ref, isInView } = useScrollInView<HTMLSpanElement>({
    threshold: 0.2,
    once: false,
  });
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setCurrent(value);
      return;
    }

    let startTimestamp: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(value * eased);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      } else {
        setCurrent(value);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, value, durationMs]);

  const formattedNumber =
    decimals > 0
      ? current.toFixed(decimals)
      : padTwoDigits
      ? String(Math.round(current)).padStart(2, '0')
      : String(Math.round(current));

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formattedNumber}
      {suffix}
    </span>
  );
};
