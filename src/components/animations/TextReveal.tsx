import { useEffect, useRef, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export type SplitType = "characters" | "words" | "lines";
export type AnimationEffect = "typewriter" | "fade-in" | "slide-up";

interface TextRevealProps {
  children: ReactNode;
  /**
   * How to split the text for animation
   */
  splitType?: SplitType;
  /**
   * Animation effect to apply
   */
  effect?: AnimationEffect;
  /**
   * Stagger delay between each unit (character/word/line) in seconds
   */
  stagger?: number;
  /**
   * Animation duration for each unit in seconds
   */
  duration?: number;
  /**
   * Delay before animation starts in seconds
   */
  delay?: number;
  /**
   * GSAP easing function
   */
  easing?: string;
  /**
   * ScrollTrigger start position (e.g., "top 80%")
   */
  start?: string;
  /**
   * Enable markers for development debugging
   */
  markers?: boolean;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Trigger animation on scroll (true) or immediately on mount (false)
   */
  triggerOnScroll?: boolean;
}

/**
 * TextReveal component - Splits text and animates with staggered effects
 * Supports character, word, and line splitting with typewriter, fade-in, and slide-up effects
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5
 */
export const TextReveal = ({
  children,
  splitType = "words",
  effect = "fade-in",
  stagger = 0.03,
  duration = 0.6,
  delay = 0,
  easing = "power2.out",
  start = "top 80%",
  markers = false,
  className = "",
  triggerOnScroll = true,
}: TextRevealProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const originalTextRef = useRef<string>("");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Skip animations if user prefers reduced motion
      return;
    }

    // Store original text content
    if (!originalTextRef.current) {
      originalTextRef.current = container.textContent || "";
    }

    // Split text based on splitType
    const splitText = () => {
      const text = originalTextRef.current;
      let units: string[] = [];

      switch (splitType) {
        case "characters":
          units = text.split("");
          break;
        case "words":
          units = text.split(/(\s+)/); // Keep whitespace
          break;
        case "lines":
          // For lines, we'll split by newlines or use the container's natural line breaks
          units = text.split("\n");
          break;
      }

      return units;
    };

    const units = splitText();

    // Clear container and create span elements for each unit
    container.innerHTML = "";
    const spans: HTMLSpanElement[] = [];

    units.forEach((unit, index) => {
      const span = document.createElement("span");
      span.textContent = unit;
      
      // Add inline-block for proper animation, but preserve whitespace
      if (unit.trim() === "") {
        span.style.whiteSpace = "pre";
      } else {
        span.style.display = "inline-block";
      }

      // Set initial state based on effect
      switch (effect) {
        case "typewriter":
          span.style.opacity = "0";
          break;
        case "fade-in":
          span.style.opacity = "0";
          break;
        case "slide-up":
          span.style.opacity = "0";
          span.style.transform = "translateY(20px)";
          break;
      }

      container.appendChild(span);
      
      // Only animate non-whitespace spans
      if (unit.trim() !== "") {
        spans.push(span);
      }
    });

    // Define animation properties based on effect
    const animationProps: gsap.TweenVars = {
      duration,
      ease: easing,
      stagger,
    };

    switch (effect) {
      case "typewriter":
        animationProps.opacity = 1;
        animationProps.onStart = function(this: any) {
          // Add cursor effect for typewriter
          const targets = this.targets();
          if (targets && targets.length > 0) {
            const span = targets[0] as HTMLSpanElement;
            if (span) {
              span.style.borderRight = "2px solid currentColor";
            }
          }
        };
        animationProps.onComplete = function(this: any) {
          // Remove cursor after animation
          const targets = this.targets();
          if (targets && targets.length > 0) {
            const span = targets[0] as HTMLSpanElement;
            if (span) {
              span.style.borderRight = "none";
            }
          }
        };
        break;
      case "fade-in":
        animationProps.opacity = 1;
        break;
      case "slide-up":
        animationProps.opacity = 1;
        animationProps.y = 0;
        break;
    }

    // Create animation timeline
    const timeline = gsap.timeline({
      delay,
      scrollTrigger: triggerOnScroll
        ? {
            trigger: container,
            start,
            markers,
            toggleActions: "play none none none",
          }
        : undefined,
    });

    timeline.to(spans, animationProps);

    // Cleanup
    return () => {
      timeline.kill();
      if (triggerOnScroll) {
        ScrollTrigger.getAll().forEach((trigger) => {
          if (trigger.trigger === container) {
            trigger.kill();
          }
        });
      }
      
      // Restore original text to ensure final readable state
      if (container && originalTextRef.current) {
        container.textContent = originalTextRef.current;
        container.style.opacity = "1";
      }
    };
  }, [
    splitType,
    effect,
    stagger,
    duration,
    delay,
    easing,
    start,
    markers,
    triggerOnScroll,
  ]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
};
