import { lazy, Suspense } from 'react';

// Lazy load the complete 3D scene to reduce initial bundle size
// This approach works better than lazy loading individual R3F components
const LazyHero3DScene = lazy(() => 
  import('./Hero3DScene').then(module => ({ default: module.Hero3DScene }))
);

// Loading fallback for 3D components
const Scene3DLoader = () => (
  <div className="flex items-center justify-center h-full w-full">
    <div className="text-muted-foreground animate-pulse">Loading 3D scene...</div>
  </div>
);

// Wrapper component with Suspense for the Hero 3D scene
export const Hero3DSceneLazy = ({ className }: { className?: string }) => (
  <Suspense fallback={<Scene3DLoader />}>
    <LazyHero3DScene className={className} />
  </Suspense>
);
