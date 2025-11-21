import { motion, Variants, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface StaggeredGridProps {
  children: ReactNode;
  /**
   * Delay between each child animation (in seconds)
   * Default is 0.1s
   */
  staggerDelay?: number;
  /**
   * Duration of each child animation (in seconds)
   * Default is 0.6s
   */
  duration?: number;
  /**
   * Distance to move from (in pixels)
   * Default is 30px from bottom
   */
  distance?: number;
  /**
   * Viewport margin for triggering animation
   */
  viewportMargin?: string;
  className?: string;
}

/**
 * StaggeredGrid component for cascading animations in grid layouts
 * Creates a staggered animation effect where children animate one after another
 * Respects prefers-reduced-motion for accessibility
 * Requirements: 3.1, 3.2, 3.3, 3.3 (accessibility)
 */
export const StaggeredGrid = ({ 
  children, 
  staggerDelay = 0.1,
  duration = 0.6,
  distance = 30,
  viewportMargin = "-50px",
  className = "" 
}: StaggeredGridProps) => {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : staggerDelay, // Delay between each child animation
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ 
        once: true, // Only animate once
        margin: viewportMargin // Trigger animation before fully in viewport
      }}
      variants={containerVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggeredGridItemProps {
  children: ReactNode;
  className?: string;
  /**
   * Duration of animation (in seconds)
   * Default is 0.6s
   */
  duration?: number;
  /**
   * Distance to move from (in pixels)
   * Default is 30px from bottom
   */
  distance?: number;
}

/**
 * StaggeredGridItem component to be used as children of StaggeredGrid
 * Each item will animate with the stagger effect
 * Respects prefers-reduced-motion for accessibility
 */
export const StaggeredGridItem = ({ 
  children, 
  duration = 0.6,
  distance = 30,
  className = "" 
}: StaggeredGridItemProps) => {
  const shouldReduceMotion = useReducedMotion();

  const itemVariants: Variants = {
    hidden: { 
      opacity: shouldReduceMotion ? 1 : 0, 
      y: shouldReduceMotion ? 0 : distance 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : duration,
        ease: [0.25, 0.1, 0.25, 1] // Smooth easing curve
      }
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};
