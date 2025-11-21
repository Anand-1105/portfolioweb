import { motion } from 'framer-motion';

interface MorphingShapeProps {
  className?: string;
  colors?: string[];
  duration?: number;
}

/**
 * MorphingShape - Animated blob that morphs between shapes
 * Perfect for background decorations and visual interest
 */
export const MorphingShape = ({
  className = '',
  colors = ['#8B5CF6', '#EC4899', '#3B82F6'],
  duration = 8,
}: MorphingShapeProps) => {
  const pathVariants = {
    animate: {
      d: [
        'M60,-60C80,-40,100,-20,100,0C100,20,80,40,60,60C40,80,20,100,0,100C-20,100,-40,80,-60,60C-80,40,-100,20,-100,0C-100,-20,-80,-40,-60,-60C-40,-80,-20,-100,0,-100C20,-100,40,-80,60,-60Z',
        'M50,-70C70,-50,90,-30,95,-10C100,10,85,30,70,50C55,70,40,90,20,95C0,100,-20,95,-40,90C-60,85,-80,70,-90,50C-100,30,-100,10,-95,-10C-90,-30,-75,-50,-55,-70C-35,-90,-15,-100,5,-100C25,-100,30,-90,50,-70Z',
        'M70,-60C85,-45,90,-25,90,-5C90,15,85,35,70,50C55,65,35,75,15,80C-5,85,-25,85,-45,75C-65,65,-85,45,-90,25C-95,5,-90,-15,-80,-35C-70,-55,-55,-75,-35,-85C-15,-95,5,-95,25,-85C45,-75,55,-75,70,-60Z',
        'M60,-60C80,-40,100,-20,100,0C100,20,80,40,60,60C40,80,20,100,0,100C-20,100,-40,80,-60,60C-80,40,-100,20,-100,0C-100,-20,-80,-40,-60,-60C-40,-80,-20,-100,0,-100C20,-100,40,-80,60,-60Z',
      ],
      transition: {
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className={`relative ${className}`}>
      <svg
        viewBox="-100 -100 200 200"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="morphGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            {colors.map((color, index) => (
              <stop
                key={index}
                offset={`${(index / (colors.length - 1)) * 100}%`}
                stopColor={color}
                stopOpacity="0.6"
              />
            ))}
          </linearGradient>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
              result="goo"
            />
          </filter>
        </defs>
        <motion.path
          variants={pathVariants}
          animate="animate"
          fill="url(#morphGradient)"
          filter="url(#goo)"
        />
      </svg>
    </div>
  );
};
