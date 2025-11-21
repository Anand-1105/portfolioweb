import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { applyWillChange, prefersReducedMotion as checkReducedMotion } from "@/lib/animation-performance";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ParallaxLayerProps {
  children: ReactNode;
  /**
   * Parallax speed multiplier
   * Positive values move slower than scroll (background effect)
   * Negative values move faster than scroll (foreground effect)
   * Default: 0.5 (moves at half scroll speed)
   */
  speed?: number;
  /**
   * Direction of parallax movement
   * 'vertical' - moves up/down with scroll
   * 'horizontal' - moves left/right with scroll
   */
  direction?: "vertical" | "horizontal";
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Enable markers for development debugging
   */
  markers?: boolean;
}

/**
 * ParallaxLayer component - Creates parallax scrolling effects using GSAP
 * Supports configurable speed and direction for depth perception
 * Optimized with GPU-accelerated transforms
 * Requirements: 4.1, 4.2, 4.3, 4.4
 */
export const ParallaxLayer = ({
  children,
  speed = 0.5,
  direction = "vertical",
  className = "",
  markers = false,
}: ParallaxLayerProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check for reduced motion preference
    if (checkReducedMotion()) {
      // Skip parallax if user prefers reduced motion
      return;
    }

    // Apply will-change for transform property
    const cleanupWillChange = applyWillChange(element, ['transform']);

    // Calculate parallax distance based on speed
    // Negative speed because we want slower movement for background layers
    const distance = -100 * speed;

    // Create parallax animation
    const animation = gsap.to(element, {
      [direction === "vertical" ? "y" : "x"]: distance,
      ease: "none",
      force3D: true, // Force GPU acceleration
      scrollTrigger: {
        trigger: element,
        start: "top bottom", // Start when element enters viewport
        end: "bottom top", // End when element leaves viewport
        scrub: true, // Smooth scrubbing for parallax effect
        markers,
        invalidateOnRefresh: true, // Recalculate on window resize
      },
    });

    // Cleanup
    return () => {
      cleanupWillChange();
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === element) {
          trigger.kill();
        }
      });
    };
  }, [speed, direction, markers]);

  return (
    <div
      ref={elementRef}
      className={className}
      style={{
        transform: 'translate3d(0, 0, 0)', // GPU acceleration
        backfaceVisibility: 'hidden',
      }}
    >
      {children}
    </div>
  );
};
