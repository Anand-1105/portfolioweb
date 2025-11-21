import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Section Wrapper Component
 * 
 * Implements requirements 2.1, 2.2, 2.3, 2.4:
 * - Single-column centered layout with 1440px maximum container width
 * - Proper spacing using base-8 scale
 * - Responsive container system
 * - Consistent section structure across the portfolio
 */
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: 'sm' | 'md' | 'lg' | 'xl';  // Base-8 vertical spacing
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';  // Max container width
  id?: string;  // For navigation anchors
}

const Section: React.FC<SectionProps> = ({
  children,
  className,
  spacing = 'lg',
  containerSize = 'lg',
  id,
}) => {
  const spacingClasses = {
    sm: 'py-12', // 48px top/bottom
    md: 'py-16', // 64px top/bottom
    lg: 'py-20', // 80px top/bottom (custom value for better visual spacing)
    xl: 'py-24', // 96px top/bottom
  };

  const containerClasses = {
    sm: 'max-w-2xl',
    md: 'max-w-4xl',
    lg: 'max-w-6xl',
    xl: 'max-w-7xl',
    full: 'max-w-none',
  };

  return (
    <section
      id={id}
      className={cn(
        'min-h-screen flex items-center px-6',
        spacingClasses[spacing],
        className
      )}
    >
      <div className={cn(
        'container mx-auto',
        containerClasses[containerSize]
      )}>
        {children}
      </div>
    </section>
  );
};

export default Section;