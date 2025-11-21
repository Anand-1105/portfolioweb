import { LazyImage } from './LazyImage';

interface OptimizedImageProps {
  /**
   * Base image path (without extension)
   */
  src: string;
  /**
   * Alt text for accessibility
   */
  alt: string;
  /**
   * Image width for responsive sizing
   */
  width?: number;
  /**
   * Image height for responsive sizing
   */
  height?: number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Blur-up placeholder
   */
  placeholder?: string;
  /**
   * Priority loading (disable lazy loading for above-fold images)
   */
  priority?: boolean;
  /**
   * Fallback image source if main image fails
   */
  fallbackSrc?: string;
  /**
   * Maximum retry attempts
   */
  maxRetries?: number;
}

/**
 * OptimizedImage component with WebP support and responsive sizing
 * Automatically serves WebP when supported, falls back to original format
 * Includes network error handling with retry logic
 * Requirements: 6.4, 6.5, 8.5
 */
export const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className = '',
  placeholder,
  priority = false,
  fallbackSrc = '/placeholder.svg',
  maxRetries = 3,
}: OptimizedImageProps) => {
  // Extract file extension
  const lastDotIndex = src.lastIndexOf('.');
  const basePath = lastDotIndex > -1 ? src.substring(0, lastDotIndex) : src;
  const extension = lastDotIndex > -1 ? src.substring(lastDotIndex) : '.jpg';

  // Generate WebP path
  const webpSrc = `${basePath}.webp`;
  const fallbackSrc = src;

  // If priority is set, use regular img tag without lazy loading
  if (priority) {
    return (
      <picture className={className}>
        <source srcSet={webpSrc} type="image/webp" />
        <img
          src={fallbackSrc}
          alt={alt}
          width={width}
          height={height}
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
      </picture>
    );
  }

  // Use LazyImage for non-priority images
  return (
    <picture className={className}>
      <source srcSet={webpSrc} type="image/webp" />
      <LazyImage
        src={fallbackSrc}
        alt={alt}
        placeholder={placeholder}
        width={width}
        height={height}
        fallbackSrc={fallbackSrc}
        maxRetries={maxRetries}
      />
    </picture>
  );
};

/**
 * Generate srcset for responsive images
 */
export const generateSrcSet = (basePath: string, widths: number[]): string => {
  return widths
    .map((width) => `${basePath}-${width}w.webp ${width}w`)
    .join(', ');
};

/**
 * Check if browser supports WebP
 */
export const supportsWebP = (): Promise<boolean> => {
  return new Promise((resolve) => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 2);
    };
    webP.src =
      'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
};
