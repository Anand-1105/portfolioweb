import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface ReducedMotionContextType {
  prefersReducedMotion: boolean;
  isReducedMotionEnabled: boolean;
  toggleReducedMotion: () => void;
}

const ReducedMotionContext = createContext<ReducedMotionContextType | undefined>(undefined);

interface ReducedMotionProviderProps {
  children: ReactNode;
}

/**
 * ReducedMotionProvider - Manages reduced motion preferences
 * Detects system preference and allows manual override
 * Requirements: 1.5, 4.5
 */
export const ReducedMotionProvider = ({ children }: ReducedMotionProviderProps) => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [manualOverride, setManualOverride] = useState<boolean | null>(null);

  useEffect(() => {
    // Check system preference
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

  const isReducedMotionEnabled = manualOverride !== null ? manualOverride : prefersReducedMotion;

  const toggleReducedMotion = () => {
    setManualOverride(prev => prev === null ? !prefersReducedMotion : !prev);
  };

  return (
    <ReducedMotionContext.Provider
      value={{
        prefersReducedMotion,
        isReducedMotionEnabled,
        toggleReducedMotion,
      }}
    >
      {children}
    </ReducedMotionContext.Provider>
  );
};

/**
 * Hook to access reduced motion context
 */
export const useReducedMotion = () => {
  const context = useContext(ReducedMotionContext);
  if (context === undefined) {
    throw new Error('useReducedMotion must be used within a ReducedMotionProvider');
  }
  return context;
};
