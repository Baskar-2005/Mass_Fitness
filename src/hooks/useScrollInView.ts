import { useEffect, useRef, useState } from 'react';

interface UseScrollInViewOptions {
  threshold?: number;
  once?: boolean;
  rootMargin?: string;
}

export function useScrollInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.05,
  once = false,
  rootMargin = '20px 0px 0px 0px',
}: UseScrollInViewOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            observer.unobserve(el);
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once, rootMargin]);

  return { ref, isInView };
}
