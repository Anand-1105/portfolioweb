import { motion, Variants, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollFadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  /**
   * Distance to move from (in pixels)
   * Default is 40px from bottom
   */
  distance?: number;
  /**
   * Viewport margin for triggering animation
   * Negative values trigger earlier, positive values trigger later
   */
  viewportMargin?: string;
}

/**
 * ScrollFadeIn component for fade-in-up animations on scroll
 * Implements viewport detection for animation triggers
 * Respects prefers-reduced-motion for accessibility
 * Requirements: 3.1, 3.2, 3.3, 3.3 (accessibility)
 */
export const ScrollFadeIn = ({ 
  children, 
  delay = 0, 
  duration = 0.6,
  distance = 40,
  viewportMargin = "-100px",
  className = "" 
}: ScrollFadeInProps) => {
  const shouldReduceMotion = useReducedMotion();

  const variants: Variants = {
    hidden: { 
      opacity: shouldReduceMotion ? 1 : 0,
      y: shouldReduceMotion ? 0 : distance
    },
    visible: { 
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1] // Smooth easing curve
      }
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ 
        once: true, // Only animate once when entering viewport
        margin: viewportMargin // Trigger animation before element fully enters viewport
      }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};
