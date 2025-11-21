import { useState, useEffect, useRef, ImgHTMLAttributes } from 'react';

interface LazyImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  /**
   * Image source URL
   */
  src: string;
  /**
   * Blur-up placeholder (low-res or base64 encoded image)
   */
  placeholder?: string;
  /**
   * Alt text for accessibility
   */
  alt: string;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Intersection Observer root margin
   * Controls when image starts loading relative to viewport
   */
  rootMargin?: string;
  /**
   * Number of retry attempts for failed loads
   */
  maxRetries?: number;
  /**
   * Fallback image to show on error
   */
  fallbackSrc?: string;
  /**
   * Callback when image loads successfully
   */
  onLoad?: () => void;
  /**
   * Callback when image fails to load
   */
  onError?: () => void;
}

/**
 * LazyImage component with Intersection Observer and blur-up placeholders
 * Optimizes image loading for performance with retry logic
 * Requirements: 6.4, 6.5, 8.5
 */
export const LazyImage = ({
  src,
  placeholder,
  alt,
  className = '',
  rootMargin = '50px',
  maxRetries = 3,
  fallbackSrc,
  onLoad,
  onError,
  ...props
}: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!imgRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        rootMargin,
        threshold: 0.01,
      }
    );

    observer.observe(imgRef.current);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  // Cleanup retry timeout on unmount
  useEffect(() => {
    return () => {
      if (retryTimeoutRef.current) {
        clearTimeout(retryTimeoutRef.current);
      }
    };
  }, []);

  // Handle image load
  const handleLoad = () => {
    setIsLoaded(true);
    setHasError(false);
    setRetryCount(0);
    if (onLoad) {
      onLoad();
    }
  };

  // Handle image error with retry logic
  const handleError = () => {
    if (retryCount < maxRetries) {
      // Exponential backoff: 1s, 2s, 4s
      const delay = Math.pow(2, retryCount) * 1000;
      
      retryTimeoutRef.current = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        // Force reload by adding cache-busting parameter
        setCurrentSrc(`${src}?retry=${retryCount + 1}`);
      }, delay);
    } else {
      // All retries exhausted
      if (fallbackSrc) {
        setCurrentSrc(fallbackSrc);
        setRetryCount(0); // Reset for fallback
      } else {
        setHasError(true);
      }
      
      if (onError) {
        onError();
      }
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Blur-up placeholder */}
      {placeholder && !isLoaded && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover blur-sm scale-110 transition-opacity duration-300"
          style={{
            opacity: isInView ? 0.5 : 1,
          }}
        />
      )}

      {/* Main image */}
      <img
        ref={imgRef}
        src={isInView ? currentSrc : placeholder || ''}
        alt={alt}
        onLoad={handleLoad}
        onError={handleError}
        className={`w-full h-full object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
        decoding="async"
        {...props}
      />

      {/* Error state */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted p-4 text-center">
          <svg
            className="w-12 h-12 text-muted-foreground/50 mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-muted-foreground text-sm">
            Unable to load image
          </span>
        </div>
      )}

      {/* Loading/Retry state */}
      {!isLoaded && !hasError && isInView && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-muted/50">
          <div className="w-8 h-8 border-2 border-foreground/20 border-t-foreground rounded-full animate-spin" />
          {retryCount > 0 && (
            <span className="text-xs text-muted-foreground mt-2">
              Retrying... ({retryCount}/{maxRetries})
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Generate a blur-up placeholder from an image URL
 * This is a helper function - in production, placeholders should be pre-generated
 */
export const generatePlaceholder = (imageUrl: string, width = 20): string => {
  // In a real implementation, this would use a service like Cloudinary or imgix
  // For now, return a data URL or low-res version
  return imageUrl; // Placeholder - implement based on your image service
};

/**
 * Preload an image for faster display
 */
export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};
