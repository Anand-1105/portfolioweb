import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number; // 0-100
  delay?: number;
  icon?: React.ReactNode;
}

export const SkillBar = ({ name, level, delay = 0, icon }: SkillBarProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [displayLevel, setDisplayLevel] = useState(0);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setDisplayLevel(level);
      }, delay * 1000);
      return () => clearTimeout(timer);
    }
  }, [isInView, level, delay]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-foreground">{icon}</span>}
          <span className="text-sm font-medium text-foreground">{name}</span>
        </div>
        <motion.span
          className="text-sm text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: delay + 0.3, duration: 0.3 }}
        >
          {displayLevel}%
        </motion.span>
      </div>
      <div className="h-2 bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-foreground to-foreground/80 rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${displayLevel}%` } : { width: 0 }}
          transition={{
            delay,
            duration: 1,
            ease: [0.4, 0, 0.2, 1], // Smooth easing
          }}
        />
      </div>
    </div>
  );
};
