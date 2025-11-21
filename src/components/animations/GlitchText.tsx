import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface GlitchTextProps {
  children: string;
  className?: string;
  glitchOnHover?: boolean;
  autoGlitch?: boolean;
  glitchInterval?: number;
}

/**
 * GlitchText - Creates a cyberpunk-style glitch effect on text
 * Great for headings and attention-grabbing elements
 */
export const GlitchText = ({
  children,
  className = '',
  glitchOnHover = false,
  autoGlitch = false,
  glitchInterval = 3000,
}: GlitchTextProps) => {
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    if (!autoGlitch) return;

    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => setIsGlitching(false), 200);
    }, glitchInterval);

    return () => clearInterval(interval);
  }, [autoGlitch, glitchInterval]);

  const glitchVariants = {
    normal: {
      x: 0,
      textShadow: 'none',
    },
    glitch: {
      x: [-2, 2, -2, 2, 0],
      textShadow: [
        '2px 2px 0px rgba(255, 0, 0, 0.7), -2px -2px 0px rgba(0, 255, 255, 0.7)',
        '-2px 2px 0px rgba(255, 0, 0, 0.7), 2px -2px 0px rgba(0, 255, 255, 0.7)',
        '2px -2px 0px rgba(255, 0, 0, 0.7), -2px 2px 0px rgba(0, 255, 255, 0.7)',
        'none',
      ],
      transition: {
        duration: 0.2,
        times: [0, 0.25, 0.5, 0.75, 1],
      },
    },
  };

  return (
    <motion.span
      className={`inline-block ${className}`}
      variants={glitchVariants}
      animate={isGlitching ? 'glitch' : 'normal'}
      onHoverStart={() => glitchOnHover && setIsGlitching(true)}
      onHoverEnd={() => glitchOnHover && setIsGlitching(false)}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.span>
  );
};
