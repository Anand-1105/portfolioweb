# ImageReveal Component

## Overview

The `ImageReveal` component combines lazy loading with GSAP-powered clip-path reveal animations. It provides a sophisticated image loading experience with blur-up placeholders, error handling, and multiple reveal animation types.

## Features

- **Blur-up Loading**: Shows low-resolution placeholder while full image loads
- **Clip-path Reveal Animations**: Multiple reveal animation types (left, right, top, bottom, center)
- **Lazy Loading**: Uses Intersection Observer for performance optimization
- **Error Handling**: Automatic retry with exponential backoff
- **Reduced Motion Support**: Respects user's motion preferences
- **Scroll-triggered**: Optional ScrollTrigger integration
- **Fallback Support**: Shows fallback image or error state on failure

## Requirements

Validates Requirements: 6.5, 10.3

## Usage

### Basic Usage

```tsx
import { ImageReveal } from '@/components/animations/ImageReveal';

<ImageReveal
  src="/path/to/image.jpg"
  alt="Description of image"
  revealType="clip-center"
/>
```

### With Blur-up Placeholder

```tsx
<ImageReveal
  src="/path/to/image.jpg"
  placeholder="data:image/svg+xml;base64,..."
  alt="Description of image"
  revealType="clip-left"
  duration={1.5}
/>
```

### With Error Handling

```tsx
<ImageReveal
  src="/path/to/image.jpg"
  alt="Description of image"
  fallbackSrc="/fallback.jpg"
  maxRetries={3}
  onError={() => console.log('Image failed to load')}
  onLoad={() => console.log('Image loaded successfully')}
/>
```

### Without Scroll Trigger

```tsx
<ImageReveal
  src="/path/to/image.jpg"
  alt="Description of image"
  revealType="scale"
  scrollTrigger={false}
  delay={0.5}
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `src` | `string` | Required | Image source URL |
| `alt` | `string` | Required | Alt text for accessibility |
| `placeholder` | `string` | - | Blur-up placeholder (low-res or base64) |
| `revealType` | `RevealAnimation` | `'clip-center'` | Type of reveal animation |
| `duration` | `number` | `1.2` | Animation duration in seconds |
| `delay` | `number` | `0` | Animation delay in seconds |
| `className` | `string` | `''` | Additional CSS classes |
| `rootMargin` | `string` | `'50px'` | Intersection Observer root margin |
| `maxRetries` | `number` | `3` | Number of retry attempts for failed loads |
| `fallbackSrc` | `string` | - | Fallback image to show on error |
| `onLoad` | `() => void` | - | Callback when image loads successfully |
| `onError` | `() => void` | - | Callback when image fails to load |
| `scrollTrigger` | `boolean` | `true` | Enable scroll-triggered animation |
| `triggerStart` | `string` | `'top 80%'` | ScrollTrigger start position |

## Reveal Animation Types

- `clip-left`: Reveals from left to right
- `clip-right`: Reveals from right to left
- `clip-top`: Reveals from bottom to top
- `clip-bottom`: Reveals from top to bottom
- `clip-center`: Reveals from center outward
- `fade`: Simple fade-in effect
- `scale`: Scale up with fade-in

## Performance Considerations

- Uses Intersection Observer for lazy loading
- Only loads images when they enter viewport
- GPU-accelerated animations with GSAP
- Automatic cleanup of animations and timeouts
- Respects `prefers-reduced-motion` setting

## Accessibility

- Requires `alt` text for all images
- Placeholder images are marked `aria-hidden`
- Error states provide visual feedback
- Supports reduced motion preferences

## Error Handling

The component implements robust error handling:

1. **Automatic Retry**: Failed loads are retried with exponential backoff (1s, 2s, 4s)
2. **Fallback Image**: Shows fallback image after all retries exhausted
3. **Error State**: Displays user-friendly error message if no fallback provided
4. **Loading Indicator**: Shows loading spinner and retry count

## Examples

See `src/components/examples/ImageRevealExample.tsx` for complete examples.
