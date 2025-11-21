import { ReactNode } from "react";
import { motion } from "framer-motion";
import { TiltCard } from "@/components/animations/TiltCard";
import { cn } from "@/lib/utils";
import { ExternalLink } from "lucide-react";

export interface ProjectCardProps {
  /**
   * Project title
   */
  title: string;
  /**
   * Project description
   */
  description: string;
  /**
   * Project image URL
   */
  image?: string;
  /**
   * Technology tags
   */
  tags?: string[];
  /**
   * Click handler for navigation/expansion
   */
  onClick?: () => void;
  /**
   * Optional link URL
   */
  link?: string;
  /**
   * Additional CSS classes
   */
  className?: string;
  /**
   * Custom content to render in image area
   */
  imageContent?: ReactNode;
}

/**
 * ProjectCard - Card component with image, title, description
 * Features TiltCard hover effect, scale and shadow on hover
 * Supports click handler for navigation/expansion
 * Requirements: 3.2, 3.4, 6.1, 6.2
 */
export const ProjectCard = ({
  title,
  description,
  image,
  tags = [],
  onClick,
  link,
  className,
  imageContent,
}: ProjectCardProps) => {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else if (link) {
      window.open(link, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <TiltCard
      intensity={0.3}
      maxTilt={10}
      scale={1.02}
      className={cn(
        "h-full cursor-pointer",
        (onClick || link) && "cursor-pointer",
        className
      )}
    >
      <motion.div
        className="h-full rounded-2xl border border-border bg-background overflow-hidden group"
        whileHover={{
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        }}
        transition={{ duration: 0.3 }}
        onClick={handleClick}
      >
        {/* Image area */}
        <div className="relative w-full aspect-[16/10] bg-gradient-card overflow-hidden">
          {image ? (
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : imageContent ? (
            <div className="w-full h-full flex items-center justify-center">
              {imageContent}
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-primary/5">
              <div className="text-6xl font-bold text-primary/20">
                {title.charAt(0)}
              </div>
            </div>
          )}

          {/* Hover overlay */}
          {(onClick || link) && (
            <motion.div
              className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              <ExternalLink className="w-8 h-8 text-white" />
            </motion.div>
          )}
        </div>

        {/* Content area */}
        <div className="p-6 space-y-3">
          <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>

          <p className="text-sm text-foreground/70 line-clamp-3">
            {description}
          </p>

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-2">
              {tags.map((tag, index) => (
                <motion.span
                  key={index}
                  className="text-xs px-2 py-1 rounded-full border border-border text-foreground/70 bg-background/50"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </TiltCard>
  );
};
