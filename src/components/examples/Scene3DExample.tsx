import { Scene3D } from '../Scene3D';
import { InteractiveModel } from '../InteractiveModel';
import { WebGLFallback } from '../WebGLFallback';

/**
 * Example component demonstrating the 3D graphics setup
 * Shows how to use Scene3D, InteractiveModel, and WebGLFallback together
 */
export const Scene3DExample = () => {
  return (
    <div className="w-full h-[600px] bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg overflow-hidden">
      <WebGLFallback
        fallback={
          <div className="flex items-center justify-center w-full h-full">
            <div className="text-center space-y-4 p-8">
              <h3 className="text-xl font-semibold text-white">
                3D Preview Unavailable
              </h3>
              <p className="text-slate-300">
                Your browser doesn't support WebGL. Please use a modern browser to view 3D content.
              </p>
            </div>
          </div>
        }
      >
        <Scene3D
          cameraPosition={[0, 0, 5]}
          cameraFov={75}
          enablePerformanceMonitoring={true}
        >
          <InteractiveModel
            autoRotate={true}
            rotationSpeed={0.01}
            scale={1.5}
            enableMouseInteraction={true}
            enableTouchInteraction={true}
          />
        </Scene3D>
      </WebGLFallback>
    </div>
  );
};
