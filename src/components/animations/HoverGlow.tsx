import { motion } from 'framer-motion';
import { ReactNode, useState } from 'react';

interface HoverGlowProps {
  children: ReactNode;
  glowColor?: string;
  glowSize?: number;
  intensity?: number;
  className?: string;
}

/**
 * HoverGlow - Adds a glowing effect that follows the mouse cursor
 * Creates an interactive spotlight effect on hover
 */
export const HoverGlow = ({
  children,
  glowColor = 'rgba(139, 92, 246, 0.5)',
  glowSize = 200,
  intensity = 0.8,
  className = '',
}: HoverGlowProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
          width: glowSize,
          height: glowSize,
          background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          opacity: isHovered ? intensity : 0,
          scale: isHovered ? 1 : 0.5,
        }}
        transition={{
          duration: 0.3,
          ease: 'easeOut',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
