import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TimelineProps {
  children: ReactNode;
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * Timeline component - Vertical timeline with scroll-triggered progress line
 * Requirements: 1.1, 1.2
 * 
 * Features:
 * - Vertical timeline structure
 * - Progress line that draws on scroll
 * - Scroll-triggered reveals for timeline items
 */
export const Timeline = ({ children, className = "" }: TimelineProps) => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    const progressLine = progressLineRef.current;
    
    if (!timeline || !progressLine) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Show full progress line if user prefers reduced motion
      gsap.set(progressLine, { scaleY: 1 });
      return;
    }

    // Set initial state - line starts at 0 height
    gsap.set(progressLine, { 
      scaleY: 0,
      transformOrigin: "top center"
    });

    // Animate progress line as user scrolls through timeline
    const progressAnimation = gsap.to(progressLine, {
      scaleY: 1,
      ease: "none",
      scrollTrigger: {
        trigger: timeline,
        start: "top center",
        end: "bottom center",
        scrub: 1,
      },
    });

    // Cleanup
    return () => {
      progressAnimation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === timeline) {
          trigger.kill();
        }
      });
    };
  }, []);

  return (
    <div 
      ref={timelineRef}
      className={`relative ${className}`}
    >
      {/* Progress line - draws as user scrolls */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
        {/* Background line */}
        <div className="absolute inset-0 bg-border/30" />
        {/* Animated progress line */}
        <div 
          ref={progressLineRef}
          className="absolute inset-0 bg-primary"
        />
      </div>

      {/* Timeline items */}
      <div className="relative">
        {children}
      </div>
    </div>
  );
};
