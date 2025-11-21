import { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type GridSize = "small" | "medium" | "large";

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

interface BentoGridItemProps {
  children: ReactNode;
  size?: GridSize;
  className?: string;
}

/**
 * BentoGrid - Responsive CSS Grid layout system
 * Supports small, medium, large card sizes with responsive breakpoints
 * Requirements: 3.1, 3.5
 */
export const BentoGrid = ({ children, className }: BentoGridProps) => {
  return (
    <div
      className={cn(
        // Base grid setup
        "grid gap-4 md:gap-6",
        // Responsive columns
        "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
        // Auto-flow for better layout
        "auto-rows-[minmax(200px,auto)]",
        className
      )}
    >
      {children}
    </div>
  );
};

/**
 * BentoGridItem - Individual grid item with size variants
 * Automatically spans appropriate columns and rows based on size
 */
export const BentoGridItem = ({
  children,
  size = "medium",
  className,
}: BentoGridItemProps) => {
  // Define grid span classes based on size
  const sizeClasses = {
    small: "col-span-1 row-span-1",
    medium: "col-span-1 sm:col-span-2 lg:col-span-2 row-span-1",
    large: "col-span-1 sm:col-span-2 lg:col-span-4 row-span-2",
  };

  return (
    <div className={cn(sizeClasses[size], className)}>
      {children}
    </div>
  );
};
