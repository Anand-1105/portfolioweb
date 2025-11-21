import { useState, useEffect } from 'react';

/**
 * Hook to detect user's reduced motion preference
 * Returns true if user prefers reduced motion
 * Requirements: 1.5, 4.5
 */
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    const handleChange = (e: MediaQueryListEvent | MediaQueryList) => {
      setPrefersReducedMotion(e.matches);
    };

    // Initial check
    handleChange(mediaQuery);

    // Listen for changes
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  return prefersReducedMotion;
};

/**
 * Get animation config based on reduced motion preference
 * Returns minimal animation config if reduced motion is preferred
 */
export const useAnimationConfig = () => {
  const prefersReducedMotion = useReducedMotion();

  return {
    prefersReducedMotion,
    // Return instant transitions if reduced motion is preferred
    transition: prefersReducedMotion ? { duration: 0 } : undefined,
    // Disable hover/tap animations if reduced motion is preferred
    whileHover: prefersReducedMotion ? {} : undefined,
    whileTap: prefersReducedMotion ? {} : undefined,
    // Return static initial state if reduced motion is preferred
    getInitial: (animatedInitial: any) => 
      prefersReducedMotion ? {} : animatedInitial,
  };
};
