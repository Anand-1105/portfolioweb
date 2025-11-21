import React from 'react';
import { cn } from '@/lib/utils';
import Grid from './Grid';

interface ProjectGridProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * ProjectGrid component specifically designed for portfolio projects
 * Implements two-column desktop grid that collapses to single column on mobile
 * As per requirements 2.5 and 6.5
 */
const ProjectGrid: React.FC<ProjectGridProps> = ({
  children,
  className,
}) => {
  return (
    <Grid
      columns={{
        mobile: 1,    // Single column on mobile
        tablet: 2,    // Two columns on tablet (992px+)
        desktop: 2,   // Two columns on desktop (1200px+)
      }}
      gap="md"        // 24px gap using base-8 spacing scale
      className={cn('w-full', className)}
    >
      {children}
    </Grid>
  );
};

export default ProjectGrid;