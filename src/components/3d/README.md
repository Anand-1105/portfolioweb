# 3D Graphics Components

This directory contains components for rendering and interacting with 3D graphics using React Three Fiber.

## Components

### Scene3D

A wrapper component that sets up a React Three Fiber Canvas with default camera, lighting, and performance monitoring.

**Props:**
- `children`: React nodes to render inside the 3D scene
- `className`: Optional CSS classes
- `cameraPosition`: Camera position as [x, y, z] (default: [0, 0, 5])
- `cameraFov`: Camera field of view (default: 75)
- `enablePerformanceMonitoring`: Show FPS counter (default: false)

**Example:**
```tsx
<Scene3D cameraPosition={[0, 0, 5]} enablePerformanceMonitoring={true}>
  <InteractiveModel />
</Scene3D>
```

### InteractiveModel

A 3D model component with mouse/touch interaction and auto-rotation support.

**Props:**
- `modelPath`: Optional path to GLTF model file
- `autoRotate`: Enable auto-rotation (default: true)
- `rotationSpeed`: Speed of auto-rotation (default: 0.005)
- `scale`: Model scale (default: 1)
- `position`: Model position as [x, y, z] (default: [0, 0, 0])
- `enableMouseInteraction`: Enable mouse interaction (default: true)
- `enableTouchInteraction`: Enable touch interaction (default: true)

**Example:**
```tsx
<InteractiveModel
  autoRotate={true}
  rotationSpeed={0.01}
  scale={1.5}
  enableMouseInteraction={true}
/>
```

### WebGLFallback

Detects WebGL support and shows fallback content if unavailable.

**Props:**
- `children`: Content to show when WebGL is supported
- `fallback`: Optional custom fallback content

**Example:**
```tsx
<WebGLFallback>
  <Scene3D>
    <InteractiveModel />
  </Scene3D>
</WebGLFallback>
```

### useWebGLSupport Hook

A hook to check WebGL support in your components.

**Returns:** `boolean | null` (null while checking, true/false after)

**Example:**
```tsx
const hasWebGL = useWebGLSupport();

if (hasWebGL === false) {
  return <div>WebGL not supported</div>;
}
```

## Complete Example

```tsx
import { Scene3D, InteractiveModel, WebGLFallback } from '@/components/3d';

export const My3DScene = () => {
  return (
    <div className="w-full h-[600px]">
      <WebGLFallback>
        <Scene3D
          cameraPosition={[0, 0, 5]}
          enablePerformanceMonitoring={true}
        >
          <InteractiveModel
            autoRotate={true}
            rotationSpeed={0.01}
            scale={1.5}
          />
        </Scene3D>
      </WebGLFallback>
    </div>
  );
};
```

## Performance Considerations

- The Scene3D component uses GPU acceleration for optimal performance
- Performance monitoring can be enabled during development to track FPS
- InteractiveModel automatically disposes of Three.js resources on unmount
- WebGL detection happens once on mount and is cached

## Testing

Property-based tests verify that:
- Mouse/touch interactions respond within 16ms (60fps)
- Rotation calculations complete within frame budget
- Auto-rotation calculations are efficient

Run tests with:
```bash
npm test -- src/components/InteractiveModel.property.test.tsx
```
