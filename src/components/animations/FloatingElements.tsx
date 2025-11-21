import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface FloatingElementsProps {
  children: ReactNode;
  duration?: number;
  delay?: number;
  yOffset?: number;
  xOffset?: number;
}

/**
 * FloatingElements - Creates a smooth floating animation effect
 * Perfect for cards, icons, or any element that should feel weightless
 */
export const FloatingElements = ({
  children,
  duration = 3,
  delay = 0,
  yOffset = 20,
  xOffset = 0,
}: FloatingElementsProps) => {
  return (
    <motion.div
      initial={{ y: 0, x: 0 }}
      animate={{
        y: [0, -yOffset, 0],
        x: [0, xOffset, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
};
