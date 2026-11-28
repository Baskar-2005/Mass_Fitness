import React, { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#151818] via-[#090A0A] to-[#1d2222] text-[#F1F2EF] p-6 overflow-hidden ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex flex-col items-center text-center gap-3 z-10">
          <Dumbbell className="w-8 h-8 text-[#C6FF00]" aria-hidden="true" />
          <span className="font-display text-lg tracking-wide uppercase text-[#F1F2EF]">
            {fallbackTitle || 'MASS FITNESS'}
          </span>
          <span className="text-xs text-[#B8BCBA] max-w-xs">{alt}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#151818] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    </div>
  );
};
