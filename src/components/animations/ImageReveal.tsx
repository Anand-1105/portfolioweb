import { useState, useEffect, useRef, ImgHTMLAttributes } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion as checkReducedMotion } from '@/lib/animation-performance';

gsap.registerPlugin(ScrollTrigger);

export type RevealAnimation = 'clip-left' | 'clip-right' | 'clip-top' | 'clip-bottom' | 'clip-center' | 'fade' | 'scale';

interface ImageRevealProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> {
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
   * Type of reveal animation
   */
  revealType?: RevealAnimation;
  /**
   * Animation duration in seconds
   */
  duration?: number;
  /**
   * Animation delay in seconds
   */
  delay?: number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Intersection Observer root margin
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
  /**
   * Enable scroll-triggered animation
   */
  scrollTrigger?: boolean;
  /**
   * ScrollTrigger start position
   */
  triggerStart?: string;
}

/**
 * ImageReveal component with blur-up loading and clip-path reveal animations
 * Combines lazy loading with GSAP-powered reveal effects
 * Requirements: 6.5, 10.3
 */
export const ImageReveal = ({
  src,
  placeholder,
  alt,
  revealType = 'clip-center',
  duration = 1.2,
  delay = 0,
  className = '',
  rootMargin = '50px',
  maxRetries = 3,
  fallbackSrc,
  onLoad,
  onError,
  scrollTrigger = true,
  triggerStart = 'top 80%',
  ...props
}: ImageRevealProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [currentSrc, setCurrentSrc] = useState(src);
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const retryTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const animationRef = useRef<gsap.core.Tween | null>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (!containerRef.current) return;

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

    observer.observe(containerRef.current);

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
      if (animationRef.current) {
        animationRef.current.kill();
      }
    };
  }, []);
  // Handle image load and trigger reveal animation
  const handleLoad = () => {
    setIsLoaded(true);
    setHasError(false);
    setRetryCount(0);

    if (onLoad) {
      onLoad();
    }

    // Trigger reveal animation after image loads
    if (imgRef.current && !checkReducedMotion()) {
      animateReveal();
    }
  };

  // Handle image error with retry logic
  const handleError = () => {
    if (retryCount < maxRetries) {
      const delay = Math.pow(2, retryCount) * 1000;
      
      retryTimeoutRef.current = setTimeout(() => {
        setRetryCount((prev) => prev + 1);
        setCurrentSrc(`${src}?retry=${retryCount + 1}`);
      }, delay);
    } else {
      if (fallbackSrc) {
        setCurrentSrc(fallbackSrc);
        setRetryCount(0);
      } else {
        setHasError(true);
      }
      
      if (onError) {
        onError();
      }
    }
  };

  // Animate reveal based on type
  const animateReveal = () => {
    if (!imgRef.current || !containerRef.current) return;

    const img = imgRef.current;
    const container = containerRef.current;
    // Define clip-path animations
    const clipPaths: Record<string, { from: string; to: string }> = {
      'clip-left': {
        from: 'inset(0 100% 0 0)',
        to: 'inset(0 0% 0 0)',
      },
      'clip-right': {
        from: 'inset(0 0 0 100%)',
        to: 'inset(0 0% 0 0)',
      },
      'clip-top': {
        from: 'inset(0 0 100% 0)',
        to: 'inset(0 0 0% 0)',
      },
      'clip-bottom': {
        from: 'inset(100% 0 0 0)',
        to: 'inset(0% 0 0 0)',
      },
      'clip-center': {
        from: 'inset(50% 50% 50% 50%)',
        to: 'inset(0% 0% 0% 0%)',
      },
    };

    let animationProps: gsap.TweenVars = {
      duration,
      delay,
      ease: 'power3.out',
    };

    // Set initial state and animation based on reveal type
    if (revealType.startsWith('clip-')) {
      const clipPath = clipPaths[revealType];
      gsap.set(img, { clipPath: clipPath.from });
      animationProps = {
        ...animationProps,
        clipPath: clipPath.to,
      };
    } else if (revealType === 'fade') {
      gsap.set(img, { opacity: 0 });
      animationProps = {
        ...animationProps,
        opacity: 1,
      };
    } else if (revealType === 'scale') {
      gsap.set(img, { opacity: 0, scale: 0.8 });
      animationProps = {
        ...animationProps,
        opacity: 1,
        scale: 1,
      };
    }
    // Create animation with optional ScrollTrigger
    if (scrollTrigger) {
      animationRef.current = gsap.to(img, {
        ...animationProps,
        scrollTrigger: {
          trigger: container,
          start: triggerStart,
          toggleActions: 'play none none none',
        },
      });
    } else {
      animationRef.current = gsap.to(img, animationProps);
    }
  };

  // Apply reveal immediately if reduced motion is preferred
  useEffect(() => {
    if (isLoaded && checkReducedMotion() && imgRef.current) {
      gsap.set(imgRef.current, {
        opacity: 1,
        scale: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
    }
  }, [isLoaded]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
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
        className="w-full h-full object-cover"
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
