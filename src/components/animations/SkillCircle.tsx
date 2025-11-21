import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SkillCircleProps {
  name: string;
  level: number; // 0-100
  delay?: number;
  icon?: React.ReactNode;
  size?: number;
}

export const SkillCircle = ({
  name,
  level,
  delay = 0,
  icon,
  size = 120,
}: SkillCircleProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayLevel, setDisplayLevel] = useState(0);

  const strokeWidth = 8;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayLevel / 100) * circumference;

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setDisplayLevel(level);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, level, delay]);

  return (
    <div ref={ref} className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            className="text-border"
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            className="text-foreground"
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={
              isInView
                ? { strokeDashoffset: offset }
                : { strokeDashoffset: circumference }
            }
            transition={{
              delay,
              duration: 1.2,
              ease: [0.4, 0, 0.2, 1], // Smooth easing
            }}
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {icon && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
              transition={{ delay: delay + 0.2, duration: 0.3 }}
              className="text-foreground mb-1"
            >
              {icon}
            </motion.div>
          )}
          <motion.span
            className="text-lg font-bold text-foreground"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: delay + 0.3, duration: 0.3 }}
          >
            {displayLevel}%
          </motion.span>
        </div>
      </div>

      <span className="text-sm font-medium text-foreground text-center">{name}</span>
    </div>
  );
};
