import { ImageReveal } from '../animations/ImageReveal';

/**
 * Example usage of ImageReveal component
 * Demonstrates different reveal animation types
 */
export const ImageRevealExample = () => {
  return (
    <div className="container mx-auto py-12 space-y-12">
      <h2 className="text-3xl font-bold text-center mb-8">Image Reveal Examples</h2>

      {/* Clip from left */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Clip from Left</h3>
        <ImageReveal
          src="/placeholder.svg"
          alt="Example image with clip-left reveal"
          revealType="clip-left"
          className="h-64 rounded-lg"
        />
      </div>

      {/* Clip from center */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Clip from Center</h3>
        <ImageReveal
          src="/placeholder.svg"
          alt="Example image with clip-center reveal"
          revealType="clip-center"
          className="h-64 rounded-lg"
        />
      </div>

      {/* Scale reveal */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">Scale Reveal</h3>
        <ImageReveal
          src="/placeholder.svg"
          alt="Example image with scale reveal"
          revealType="scale"
          className="h-64 rounded-lg"
        />
      </div>

      {/* With blur-up placeholder */}
      <div className="max-w-2xl mx-auto">
        <h3 className="text-xl font-semibold mb-4">With Blur-up Placeholder</h3>
        <ImageReveal
          src="/placeholder.svg"
          placeholder="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSIjZTVlN2ViIi8+PC9zdmc+"
          alt="Example image with placeholder"
          revealType="clip-bottom"
          className="h-64 rounded-lg"
        />
      </div>
    </div>
  );
};
