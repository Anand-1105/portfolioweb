import { Scene3D } from "@/components/Scene3D";
import { InteractiveModel } from "@/components/InteractiveModel";

interface Hero3DSceneProps {
  className?: string;
}

/**
 * Wrapper component for the Hero section's 3D scene
 * This allows lazy loading the entire 3D scene as a unit
 */
export const Hero3DScene = ({ className }: Hero3DSceneProps) => {
  return (
    <Scene3D 
      className={className}
      cameraPosition={[0, 0, 5]}
      enablePerformanceMonitoring={false}
    >
      <InteractiveModel
        autoRotate={true}
        rotationSpeed={0.003}
        scale={2}
        position={[0, 0, 0]}
        enableMouseInteraction={true}
        enableTouchInteraction={true}
      />
    </Scene3D>
  );
};
