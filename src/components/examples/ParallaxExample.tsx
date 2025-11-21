import { ParallaxLayer } from "../animations/ParallaxLayer";

/**
 * Example demonstrating ParallaxLayer component usage
 * Shows multiple layers with different speeds for depth effect
 */
export const ParallaxExample = () => {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background layer - slowest */}
      <ParallaxLayer speed={0.3} className="absolute inset-0 z-0">
        <div className="h-full w-full bg-gradient-to-b from-blue-900 to-purple-900 opacity-50" />
      </ParallaxLayer>

      {/* Middle layer - medium speed */}
      <ParallaxLayer speed={0.5} className="absolute inset-0 z-10">
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-6xl font-bold opacity-30">
            Middle Layer
          </div>
        </div>
      </ParallaxLayer>

      {/* Foreground layer - faster */}
      <ParallaxLayer speed={0.8} className="absolute inset-0 z-20">
        <div className="flex items-center justify-center h-full">
          <div className="text-white text-4xl font-bold">
            Foreground Layer
          </div>
        </div>
      </ParallaxLayer>

      {/* Static content - no parallax */}
      <div className="relative z-30 flex items-center justify-center min-h-screen">
        <div className="bg-white p-8 rounded-lg shadow-xl">
          <h1 className="text-3xl font-bold mb-4">Parallax Demo</h1>
          <p className="text-gray-600">
            Scroll to see the parallax effect in action!
          </p>
        </div>
      </div>
    </div>
  );
};
