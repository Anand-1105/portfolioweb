import { useRef, useState, ReactNode } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  /**
   * Magnetic strength (how far the button follows the cursor)
   */
  strength?: number;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Click handler
   */
  onClick?: () => void;
  /**
   * Render as a link
   */
  href?: string;
  /**
   * Link target
   */
  target?: string;
  /**
   * Link rel attribute
   */
  rel?: string;
}

/**
 * MagneticButton component - Button that follows cursor on hover
 * Uses Framer Motion spring animations for smooth cursor-following effect
 * Requirements: 7.1, 7.2
 */
export const MagneticButton = ({
  children,
  strength = 0.3,
  className = "",
  onClick,
  href,
  target,
  rel,
}: MagneticButtonProps) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Motion values for smooth animation
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Spring configuration for smooth, natural movement with refined easing
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current || prefersReducedMotion) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate distance from center
    const distanceX = event.clientX - centerX;
    const distanceY = event.clientY - centerY;

    // Apply magnetic effect with strength multiplier
    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    // Reset position smoothly
    x.set(0);
    y.set(0);
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const Component = href ? motion.a : motion.div;
  const linkProps = href
    ? {
        href,
        target,
        rel,
      }
    : {};

  return (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className={`inline-block cursor-pointer ${className}`}
      style={{
        x: prefersReducedMotion ? 0 : springX,
        y: prefersReducedMotion ? 0 : springY,
      }}
      whileTap={prefersReducedMotion ? {} : { scale: 0.95 }}
      transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
    >
      <Component
        {...linkProps}
        className="block"
        whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
        transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {children}
      </Component>
    </motion.div>
  );
};
