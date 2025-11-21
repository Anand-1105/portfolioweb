import { Canvas } from '@react-three/fiber';
import { ReactNode, useEffect, useState } from 'react';
import { PerspectiveCamera } from '@react-three/drei';

export interface Scene3DProps {
  children: ReactNode;
  className?: string;
  cameraPosition?: [number, number, number];
  cameraFov?: number;
  enablePerformanceMonitoring?: boolean;
}

/**
 * Scene3D wrapper component for React Three Fiber
 * Provides a configured Canvas with camera, lighting, and performance monitoring
 */
export const Scene3D = ({
  children,
  className = '',
  cameraPosition = [0, 0, 5],
  cameraFov = 75,
  enablePerformanceMonitoring = false,
}: Scene3DProps) => {
  const [fps, setFps] = useState<number>(60);
  const [frameCount, setFrameCount] = useState<number>(0);

  useEffect(() => {
    if (!enablePerformanceMonitoring) return;

    let lastTime = performance.now();
    let frames = 0;
    let animationFrameId: number;

    const measureFPS = () => {
      frames++;
      const currentTime = performance.now();
      const elapsed = currentTime - lastTime;

      // Update FPS every second
      if (elapsed >= 1000) {
        const currentFps = Math.round((frames * 1000) / elapsed);
        setFps(currentFps);
        setFrameCount((prev) => prev + frames);
        frames = 0;
        lastTime = currentTime;

        // Log performance warning if FPS drops below 50
        if (currentFps < 50) {
          console.warn(`[Scene3D] Performance warning: FPS dropped to ${currentFps}`);
        }
      }

      animationFrameId = requestAnimationFrame(measureFPS);
    };

    animationFrameId = requestAnimationFrame(measureFPS);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [enablePerformanceMonitoring]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <Canvas
        className="w-full h-full"
        gl={{
          antialias: window.devicePixelRatio <= 1, // Disable AA on high DPI for performance
          alpha: true,
          powerPreference: 'high-performance',
          stencil: false, // Disable stencil buffer if not needed
          depth: true,
          logarithmicDepthBuffer: false, // Disable unless needed for large scenes
        }}
        dpr={[1, Math.min(window.devicePixelRatio, 2)]} // Cap DPR at 2 for performance
        resize={{ scroll: false }} // Prevent scroll-based resizing
        frameloop="demand" // Only render when needed (change to 'always' if continuous animation needed)
        performance={{
          min: 0.5, // Minimum performance threshold
          max: 1, // Maximum performance threshold
          debounce: 200, // Debounce performance adjustments
        }}
      >
        {/* Camera setup */}
        <PerspectiveCamera
          makeDefault
          position={cameraPosition}
          fov={cameraFov}
          near={0.1}
          far={1000}
        />

        {/* Optimized lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1}
          castShadow={false} // Disable shadows for performance
        />
        <pointLight 
          position={[-10, -10, -5]} 
          intensity={0.5}
          castShadow={false}
        />

        {children}
      </Canvas>

      {/* Performance monitor overlay */}
      {enablePerformanceMonitoring && (
        <div className="absolute top-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded font-mono z-10">
          <div>FPS: {fps}</div>
          <div>Frames: {frameCount}</div>
          {fps < 50 && (
            <div className="text-yellow-400">⚠ Low FPS</div>
          )}
        </div>
      )}
    </div>
  );
};
