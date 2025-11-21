/**
 * Animation Performance Utilities
 * Provides helpers for GPU-accelerated animations and performance monitoring
 * Requirements: 2.3, 8.3, 8.4
 */

/**
 * Debounce function for scroll and resize handlers
 * Limits function execution rate for better performance
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null;

  return function executedFunction(...args: Parameters<T>) {
    const later = () => {
      timeout = null;
      func(...args);
    };

    if (timeout) {
      clearTimeout(timeout);
    }
    timeout = setTimeout(later, wait);
  };
}

/**
 * Throttle function for high-frequency events
 * Ensures function is called at most once per specified time period
 */
export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean = false;

  return function executedFunction(...args: Parameters<T>) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

/**
 * Apply GPU-accelerated transform styles to an element
 * Uses translate3d and other GPU-friendly properties
 */
export function applyGPUAcceleration(element: HTMLElement): void {
  element.style.transform = 'translate3d(0, 0, 0)';
  element.style.backfaceVisibility = 'hidden';
  element.style.perspective = '1000px';
}

/**
 * Strategically apply will-change property
 * Only applies during animation to avoid memory issues
 */
export function applyWillChange(
  element: HTMLElement,
  properties: string[]
): () => void {
  element.style.willChange = properties.join(', ');

  // Return cleanup function to remove will-change
  return () => {
    element.style.willChange = 'auto';
  };
}

/**
 * FPS Monitor class for tracking animation performance
 * Monitors frame rate and warns if it drops below threshold
 */
export class FPSMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 60;
  private threshold = 50;
  private rafId: number | null = null;
  private onFPSUpdate?: (fps: number) => void;
  private onLowFPS?: (fps: number) => void;

  constructor(
    threshold = 50,
    onFPSUpdate?: (fps: number) => void,
    onLowFPS?: (fps: number) => void
  ) {
    this.threshold = threshold;
    this.onFPSUpdate = onFPSUpdate;
    this.onLowFPS = onLowFPS;
  }

  start(): void {
    const measure = () => {
      this.frameCount++;
      const currentTime = performance.now();
      const elapsed = currentTime - this.lastTime;

      // Update FPS every second
      if (elapsed >= 1000) {
        this.fps = Math.round((this.frameCount * 1000) / elapsed);
        
        if (this.onFPSUpdate) {
          this.onFPSUpdate(this.fps);
        }

        // Warn if FPS drops below threshold
        if (this.fps < this.threshold && this.onLowFPS) {
          this.onLowFPS(this.fps);
        }

        this.frameCount = 0;
        this.lastTime = currentTime;
      }

      this.rafId = requestAnimationFrame(measure);
    };

    this.rafId = requestAnimationFrame(measure);
  }

  stop(): void {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  getFPS(): number {
    return this.fps;
  }
}

/**
 * Check if user prefers reduced motion
 */
export function prefersReducedMotion(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Get optimal animation duration based on device performance
 * Reduces duration on lower-end devices
 */
export function getOptimalDuration(baseDuration: number): number {
  // Check if device is low-end based on hardware concurrency
  const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  
  if (isLowEnd) {
    return baseDuration * 0.7; // Reduce duration by 30% on low-end devices
  }
  
  return baseDuration;
}

/**
 * Request idle callback wrapper with fallback
 * Schedules non-critical work during browser idle time
 */
export function requestIdleCallback(
  callback: () => void,
  options?: { timeout?: number }
): number {
  if ('requestIdleCallback' in window) {
    return window.requestIdleCallback(callback, options);
  }
  
  // Fallback to setTimeout
  return setTimeout(callback, 1) as unknown as number;
}

/**
 * Cancel idle callback with fallback
 */
export function cancelIdleCallback(id: number): void {
  if ('cancelIdleCallback' in window) {
    window.cancelIdleCallback(id);
  } else {
    clearTimeout(id);
  }
}
