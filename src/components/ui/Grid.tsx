import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Responsive Grid Component
 * 
 * Implements requirements 2.5 and 6.5:
 * - Configurable column counts for different breakpoints
 * - Responsive breakpoints: 600px (mobile), 992px (tablet), 1200px (desktop)
 * - Uses base-8 spacing scale for consistent gaps
 * - Two-column desktop grid that collapses to single column on mobile (when configured)
 */
interface GridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;    // Columns at mobile breakpoint (default: 1)
    tablet?: number;    // Columns at tablet breakpoint (992px+)
    desktop?: number;   // Columns at desktop breakpoint (1200px+)
  };
  gap?: 'sm' | 'md' | 'lg' | 'xl';  // Base-8 spacing: 16px, 24px, 32px, 48px
  className?: string;
}

const Grid: React.FC<GridProps> = ({
  children,
  columns = { mobile: 1, tablet: 2, desktop: 2 },
  gap = 'md',
  className,
}) => {
  const gapClasses = {
    sm: 'gap-4', // 16px
    md: 'gap-6', // 24px
    lg: 'gap-8', // 32px
    xl: 'gap-12', // 48px
  };

  const getColumnClasses = () => {
    const classes = ['grid'];
    
    // Mobile columns (default)
    if (columns.mobile) {
      classes.push(`grid-cols-${columns.mobile}`);
    }
    
    // Tablet columns (md breakpoint - 992px)
    if (columns.tablet) {
      classes.push(`md:grid-cols-${columns.tablet}`);
    }
    
    // Desktop columns (lg breakpoint - 1200px)
    if (columns.desktop) {
      classes.push(`lg:grid-cols-${columns.desktop}`);
    }
    
    return classes.join(' ');
  };

  return (
    <div
      className={cn(
        getColumnClasses(),
        gapClasses[gap],
        className
      )}
    >
      {children}
    </div>
  );
};

export default Grid;