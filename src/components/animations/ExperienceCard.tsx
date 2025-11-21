import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface ExperienceCardProps {
  /**
   * Job role or position title
   */
  role: string;
  /**
   * Company or organization name
   */
  company: string;
  /**
   * Time period (e.g., "2023 - Present")
   */
  period: string;
  /**
   * Job description
   */
  description?: string;
  /**
   * List of accomplishments or responsibilities
   */
  accomplishments?: string[];
  /**
   * Company logo URL (optional)
   */
  logo?: string;
  /**
   * Position in timeline (even/odd for alternating layout)
   */
  position: "left" | "right";
  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * ExperienceCard component - Timeline card with alternating slide-in animations
 * Requirements: 1.1, 7.2
 * 
 * Features:
 * - Card with role, company, period
 * - Alternating slide-in animations (left/right)
 * - Hover effects with scale and shadow
 */
export const ExperienceCard = ({
  role,
  company,
  period,
  description,
  accomplishments,
  logo,
  position,
  className = "",
}: ExperienceCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      // Skip animations if user prefers reduced motion
      gsap.set(card, { opacity: 1, x: 0 });
      return;
    }

    // Set initial state based on position
    const fromX = position === "left" ? -60 : 60;
    gsap.set(card, { 
      opacity: 0, 
      x: fromX 
    });

    // Animate card on scroll
    const animation = gsap.to(card, {
      opacity: 1,
      x: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: card,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });

    // Cleanup
    return () => {
      animation.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger === card) {
          trigger.kill();
        }
      });
    };
  }, [position]);

  return (
    <div
      ref={cardRef}
      className={`relative flex items-center ${className}`}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 md:left-1/2 -translate-x-1/2 z-10">
        <motion.div
          className="w-4 h-4 rounded-full bg-primary border-4 border-background"
          whileHover={{ scale: 1.5 }}
          transition={{ duration: 0.2 }}
        />
      </div>

      {/* Card content */}
      <motion.div
        className={`
          w-full md:w-[calc(50%-2rem)]
          ${position === "left" ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}
          p-6 rounded-xl border border-border bg-card
          transition-shadow duration-300
        `}
        whileHover={{ 
          scale: 1.02,
          boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.3)"
        }}
        transition={{ duration: 0.2 }}
      >
        {/* Period badge */}
        <motion.div
          className="inline-block px-3 py-1 mb-3 text-xs font-semibold rounded-full bg-primary/10 text-primary"
          whileHover={{ scale: 1.05 }}
        >
          {period}
        </motion.div>

        {/* Role and company */}
        <div className="mb-3">
          <h3 className="text-xl font-bold text-foreground mb-1">
            {role}
          </h3>
          <p className="text-base font-medium text-muted-foreground">
            {company}
          </p>
        </div>

        {/* Description */}
        {description && (
          <p className="text-sm text-foreground/80 mb-3">
            {description}
          </p>
        )}

        {/* Accomplishments */}
        {accomplishments && accomplishments.length > 0 && (
          <ul className="space-y-2">
            {accomplishments.map((accomplishment, index) => (
              <motion.li
                key={index}
                className="flex items-start gap-2 text-sm text-foreground/70"
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <span className="text-primary mt-1">•</span>
                <span>{accomplishment}</span>
              </motion.li>
            ))}
          </ul>
        )}

        {/* Logo (optional) */}
        {logo && (
          <div className="mt-4">
            <img 
              src={logo} 
              alt={`${company} logo`}
              className="h-8 w-auto opacity-70"
            />
          </div>
        )}
      </motion.div>
    </div>
  );
};
