import { motion } from 'framer-motion';

interface WaveTextProps {
  children: string;
  className?: string;
  delay?: number;
  duration?: number;
}

/**
 * WaveText - Creates a wave animation effect on text
 * Each character animates in sequence creating a wave pattern
 */
export const WaveText = ({
  children,
  className = '',
  delay = 0,
  duration = 0.05,
}: WaveTextProps) => {
  const letters = children.split('');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: duration, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
    },
  };

  return (
    <motion.span
      className={`inline-flex ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          variants={child}
          style={{ display: 'inline-block', whiteSpace: 'pre' }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </motion.span>
      ))}
    </motion.span>
  );
};
