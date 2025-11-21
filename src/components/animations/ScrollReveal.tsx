import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { applyWillChange, prefersReducedMotion as checkReducedMotion } from "@/lib/animation-performance";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export type AnimationType = "fade" | "slide" | "scale" | "rotate";
export type SlideDirection = "up" | "down" | "left" | "right";

interface ScrollRevealProps {
  children: ReactNode;
  /**
   * Type of animation to apply
   */
  type?: AnimationType;
  /**
   * Direction for slide animations
   */
  slideDirection?: SlideDirection;
  /**
   * Animation duration in seconds
   */
  duration?: number;
  /**
   * Delay before animation starts in seconds
   */
  delay?: number;
  /**
   * Stagger delay between child elements in seconds
   */
  stagger?: number;
  /**
   * GSAP easing function
   */
  easing?: string;
  /**
   * ScrollTrigger start position (e.g., "top 80%")
   */
  start?: string;
  /**
   * ScrollTrigger end position (e.g., "bottom 20%")
   */
  end?: string;
  /**
   * Enable markers for development debugging
   */
  markers?: boolean;
  /**
   * Scrub animation with scroll (true, false, or number for smoothness)
   */
  scrub?: boolean | number;
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * ScrollReveal component - GSAP ScrollTrigger wrapper for scroll-triggered animations
 * Supports fade, slide, scale, rotate animations with stagger support
 * Requirements: 1.1, 1.2, 1.3
 */
export const ScrollReveal = ({
  children,
  type = "fade",
  slideDirection = "up",
  duration = 1,
  delay = 0,
  stagger = 0,
  easing = "power2.out",
  start = "top 80%",
  end = "bottom 20%",
  markers = false,
  scrub = false,
  className = "",
}: ScrollRevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check for reduced motion preference
    if (checkReducedMotion()) {
      // Skip animations if user prefers reduced motion
      gsap.set(element, { opacity: 1, x: 0, y: 0, scale: 1, rotation: 0 });
      return;
    }

    // Apply will-change for animation properties
    const cleanupWillChange = applyWillChange(element, ['transform', 'opacity']);

    // Define initial state based on animation type
    const fromState: gsap.TweenVars = {};
    const toState: gsap.TweenVars = {
      duration,
      delay,
      ease: easing,
    };

    switch (type) {
      case "fade":
        fromState.opacity = 0;
        toState.opacity = 1;
        break;

      case "slide":
        fromState.opacity = 0;
        toState.opacity = 1;
        switch (slideDirection) {
          case "up":
            fromState.y = 60;
            toState.y = 0;
            break;
          case "down":
            fromState.y = -60;
            toState.y = 0;
            break;
          case "left":
            fromState.x = 60;
            toState.x = 0;
            break;
          case "right":
            fromState.x = -60;
            toState.x = 0;
            break;
        }
        break;

      case "scale":
        fromState.opacity = 0;
        fromState.scale = 0.8;
        toState.opacity = 1;
        toState.scale = 1;
        break;

      case "rotate":
        fromState.opacity = 0;
        fromState.rotation = -15;
        toState.opacity = 1;
        toState.rotation = 0;
        break;
    }

    // Set initial state
    gsap.set(element, fromState);

    // Determine if we should animate children with stagger
    const target = stagger > 0 ? element.children : element;

    // Create ScrollTrigger animation
    const animation = gsap.to(target, {
      ...toState,
      stagger: stagger > 0 ? stagger : undefined,
      scrollTrigger: {
        trigger: element,
        start,
        end,
        markers,
        scrub,
        toggleActions: "play none none none",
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
  }, [
    type,
    slideDirection,
    duration,
    delay,
    stagger,
    easing,
    start,
    end,
    markers,
    scrub,
  ]);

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
