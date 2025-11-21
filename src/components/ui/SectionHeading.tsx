import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  number: string;
  title: string;
  className?: string;
  subtitle?: string;
}

export const SectionHeading = ({ number, title, className, subtitle }: SectionHeadingProps) => {
  return (
    <div className={cn("space-y-4", className)}>
      <motion.h2
        className="text-section-heading font-display uppercase tracking-tight text-foreground"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {number} //{title}
      </motion.h2>
      {subtitle && (
        <motion.p
          className="text-meta-label font-meta uppercase text-muted-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
