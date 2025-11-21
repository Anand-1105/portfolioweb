import { ReactNode, useEffect, useState } from 'react';
import { checkWebGLSupport } from '@/lib/browser-compatibility';

interface WebGLFallbackProps {
  children: ReactNode;
  fallback?: ReactNode;
}

/**
 * Detects WebGL support and shows fallback content if unavailable
 * Requirements: 2.1, 8.1
 */
export const WebGLFallback = ({ children, fallback }: WebGLFallbackProps) => {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    setHasWebGL(checkWebGLSupport());
  }, []);

  // Show nothing while checking
  if (hasWebGL === null) {
    return (
      <div className="flex items-center justify-center w-full h-full">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  // Show fallback if WebGL is not supported
  if (!hasWebGL) {
    return (
      <>
        {fallback || (
          <div className="flex flex-col items-center justify-center w-full h-full p-8 text-center">
            <div className="max-w-md space-y-4">
              <div className="text-2xl font-semibold text-foreground">
                3D Graphics Not Available
              </div>
              <p className="text-muted-foreground">
                Your browser doesn't support WebGL, which is required for 3D graphics.
                Please try using a modern browser like Chrome, Firefox, Safari, or Edge.
              </p>
              <div className="pt-4">
                <a
                  href="https://get.webgl.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary/90 transition-colors"
                >
                  Learn More About WebGL
                </a>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  // Show 3D content if WebGL is supported
  return <>{children}</>;
};

/**
 * Hook to check WebGL support
 */
export const useWebGLSupport = (): boolean | null => {
  const [hasWebGL, setHasWebGL] = useState<boolean | null>(null);

  useEffect(() => {
    setHasWebGL(checkWebGLSupport());
  }, []);

  return hasWebGL;
};
