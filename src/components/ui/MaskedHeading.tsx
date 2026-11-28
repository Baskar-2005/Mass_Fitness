import React, { useState } from 'react';
import { useScrollInView } from '../../hooks/useScrollInView';

interface MaskedHeadingProps {
  text: string;
  highlightText?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  highlightClassName?: string;
  staggerDelay?: number;
  once?: boolean;
  interactiveMask?: boolean;
}

/**
 * React Bits MaskedHeading-JS-CSS implementation:
 * - Splits heading words into overflow-hidden clip masks that slide & unclip on scroll
 * - Includes interactive cursor-following electric-lime spotlight mask layer
 */
export const MaskedHeading: React.FC<MaskedHeadingProps> = ({
  text,
  highlightText,
  as: Tag = 'h2',
  className = '',
  highlightClassName = 'text-[#C6FF00]',
  staggerDelay = 0.055,
  once = false,
  interactiveMask = true,
}) => {
  const { ref: containerRef, isInView } = useScrollInView<HTMLDivElement>({
    threshold: 0.15,
    once,
  });
  const [cursor, setCursor] = useState({ x: -200, y: -200, active: false });

  const words = text.trim().split(/\s+/);
  const highlightWords = highlightText ? highlightText.trim().split(/\s+/) : [];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactiveMask || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCursor((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative inline-block w-full"
    >
      <Tag className={`relative ${className}`}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom mr-[0.22em] pb-[0.04em]"
          >
            <span
              style={{
                transform: isInView
                  ? 'translate3d(0, 0%, 0) rotateZ(0deg)'
                  : 'translate3d(0, 108%, 0) rotateZ(2deg)',
                opacity: isInView ? 1 : 0,
                transition: `transform 580ms cubic-bezier(0.16, 1, 0.3, 1) ${
                  idx * staggerDelay
                }s, opacity 420ms ease ${idx * staggerDelay}s`,
              }}
              className="inline-block will-change-transform"
            >
              {word}
            </span>
          </span>
        ))}

        {highlightWords.map((word, idx) => {
          const totalIndex = words.length + idx;
          return (
            <span
              key={`hl-${word}-${idx}`}
              className="inline-block overflow-hidden align-bottom mr-[0.22em] pb-[0.04em]"
            >
              <span
                style={{
                  transform: isInView
                    ? 'translate3d(0, 0%, 0) rotateZ(0deg)'
                    : 'translate3d(0, 108%, 0) rotateZ(2deg)',
                  opacity: isInView ? 1 : 0,
                  transition: `transform 620ms cubic-bezier(0.16, 1, 0.3, 1) ${
                    totalIndex * staggerDelay
                  }s, opacity 450ms ease ${totalIndex * staggerDelay}s`,
                }}
                className={`inline-block will-change-transform ${highlightClassName}`}
              >
                {word}
              </span>
            </span>
          );
        })}
      </Tag>

      {/* Interactive Cursor-Masked Electric Lime Duplicate Overlay */}
      {interactiveMask && cursor.active && (
        <div
          aria-hidden="true"
          style={{
            WebkitMaskImage: `radial-gradient(150px circle at ${cursor.x}px ${cursor.y}px, #000 25%, transparent 100%)`,
            maskImage: `radial-gradient(150px circle at ${cursor.x}px ${cursor.y}px, #000 25%, transparent 100%)`,
          }}
          className={`pointer-events-none absolute inset-0 select-none ${className} !text-[#C6FF00]`}
        >
          {[...words, ...highlightWords].map((word, idx) => (
            <span
              key={`mask-${word}-${idx}`}
              className="inline-block align-bottom mr-[0.22em] pb-[0.04em]"
            >
              {word}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
