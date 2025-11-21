/**
 * Image Optimization Utilities
 * Provides helpers for optimizing image loading and formats
 * Requirements: 6.5, 8.5
 */

/**
 * Image format priorities
 */
export const IMAGE_FORMATS = {
  WEBP: 'image/webp',
  AVIF: 'image/avif',
  JPEG: 'image/jpeg',
  PNG: 'image/png',
} as const;

/**
 * Responsive image breakpoints
 */
export const IMAGE_BREAKPOINTS = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
  ultrawide: 1920,
} as const;

/**
 * Generate responsive image sizes attribute
 */
export function generateSizes(config: {
  mobile?: string;
  tablet?: string;
  desktop?: string;
  default?: string;
}): string {
  const sizes: string[] = [];

  if (config.mobile) {
    sizes.push(`(max-width: ${IMAGE_BREAKPOINTS.mobile}px) ${config.mobile}`);
  }
  if (config.tablet) {
    sizes.push(
      `(max-width: ${IMAGE_BREAKPOINTS.tablet}px) ${config.tablet}`
    );
  }
  if (config.desktop) {
    sizes.push(
      `(max-width: ${IMAGE_BREAKPOINTS.desktop}px) ${config.desktop}`
    );
  }
  if (config.default) {
    sizes.push(config.default);
  }

  return sizes.join(', ');
}

/**
 * Create a low-quality image placeholder (LQIP) data URL
 */
export function createLQIP(
  width: number,
  height: number,
  color = '#e5e7eb'
): string {
  // Create a simple SVG placeholder
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
      <rect width="${width}" height="${height}" fill="${color}"/>
    </svg>
  `;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

/**
 * Calculate aspect ratio padding for responsive images
 */
export function calculateAspectRatio(
  width: number,
  height: number
): string {
  const ratio = (height / width) * 100;
  return `${ratio}%`;
}

/**
 * Intersection Observer options for lazy loading
 */
export const LAZY_LOAD_OPTIONS: IntersectionObserverInit = {
  root: null,
  rootMargin: '50px',
  threshold: 0.01,
};

/**
 * Check if image format is supported
 */
export async function checkImageFormatSupport(
  format: string
): Promise<boolean> {
  const testImages: Record<string, string> = {
    'image/webp':
      'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA',
    'image/avif':
      'data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=',
  };

  const testImage = testImages[format];
  if (!testImage) return false;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = testImage;
  });
}

/**
 * Get optimal image format based on browser support
 */
export async function getOptimalImageFormat(): Promise<string> {
  // Check AVIF support first (best compression)
  if (await checkImageFormatSupport(IMAGE_FORMATS.AVIF)) {
    return 'avif';
  }

  // Check WebP support (good compression, wide support)
  if (await checkImageFormatSupport(IMAGE_FORMATS.WEBP)) {
    return 'webp';
  }

  // Fallback to JPEG
  return 'jpg';
}

/**
 * Preload critical images
 */
export function preloadCriticalImages(urls: string[]): void {
  urls.forEach((url) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = url;
    document.head.appendChild(link);
  });
}

/**
 * Image loading priority levels
 */
export enum ImagePriority {
  HIGH = 'high',
  LOW = 'low',
  AUTO = 'auto',
}

/**
 * Determine image loading priority based on position
 */
export function determineImagePriority(
  element: HTMLElement
): ImagePriority {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  // Images in first viewport should be high priority
  if (rect.top < viewportHeight) {
    return ImagePriority.HIGH;
  }

  // Images just below viewport should be auto
  if (rect.top < viewportHeight * 2) {
    return ImagePriority.AUTO;
  }

  // Images far below should be low priority
  return ImagePriority.LOW;
}
