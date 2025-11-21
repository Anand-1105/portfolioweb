import { useRef, ReactNode } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  /**
   * Tilt intensity multiplier (0-1)
   * Higher values = more dramatic tilt
   * Default: 0.5
   */
  intensity?: number;
  /**
   * Maximum tilt angle in degrees
   * Default: 15
   */
  maxTilt?: number;
  /**
   * Spring configuration for smooth animations
   */
  springConfig?: {
    stiffness?: number;
    damping?: number;
  };
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Scale on hover
   * Default: 1.02
   */
  scale?: number;
  /**
   * Enable/disable tilt effect
   * Useful for respecting reduced motion preferences
   * Default: true
   */
  enableTilt?: boolean;
}

/**
 * TiltCard component - Creates 3D tilt effect with mouse/touch tracking
 * Uses Framer Motion for smooth transforms and spring animations
 * Supports configurable tilt intensity and touch interactions
 * Requirements: 6.2, 7.2
 */
export const TiltCard = ({
  children,
  intensity = 0.5,
  maxTilt = 15,
  springConfig = { stiffness: 300, damping: 30 },
  className = "",
  scale = 1.02,
  enableTilt = true,
}: TiltCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values for rotation
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  // Spring animations for smooth movement
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  // Transform for scale on hover
  const cardScale = useMotionValue(1);
  const springScale = useSpring(cardScale, springConfig);

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const shouldEnableTilt = enableTilt && !prefersReducedMotion;

  /**
   * Calculate tilt based on mouse/touch position
   */
  const handleMove = (clientX: number, clientY: number) => {
    if (!shouldEnableTilt || !cardRef.current) return;

    const card = cardRef.current;
    const rect = card.getBoundingClientRect();

    // Calculate position relative to card center (0 to 1)
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Normalize to -1 to 1 range
    const normalizedX = (clientX - centerX) / (rect.width / 2);
    const normalizedY = (clientY - centerY) / (rect.height / 2);

    // Apply intensity and max tilt
    const tiltY = normalizedX * maxTilt * intensity;
    const tiltX = -normalizedY * maxTilt * intensity;

    rotateX.set(tiltX);
    rotateY.set(tiltY);
    cardScale.set(scale);
  };

  /**
   * Reset tilt to neutral position
   */
  const handleReset = () => {
    rotateX.set(0);
    rotateY.set(0);
    cardScale.set(1);
  };

  /**
   * Mouse move handler
   */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    handleMove(e.clientX, e.clientY);
  };

  /**
   * Touch move handler for mobile support
   */
  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    }
  };

  /**
   * Mouse enter handler
   */
  const handleMouseEnter = () => {
    if (shouldEnableTilt) {
      cardScale.set(scale);
    }
  };

  /**
   * Mouse/touch leave handler
   */
  const handleLeave = () => {
    handleReset();
  };

  return (
    <motion.div
      ref={cardRef}
      className={className}
      style={{
        rotateX: shouldEnableTilt ? springRotateX : 0,
        rotateY: shouldEnableTilt ? springRotateY : 0,
        scale: shouldEnableTilt ? springScale : 1,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleLeave}
      onTouchCancel={handleLeave}
    >
      {children}
    </motion.div>
  );
};
