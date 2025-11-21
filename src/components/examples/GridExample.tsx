import React from 'react';
import { Grid, Section, ProjectGrid } from '@/components/ui';

/**
 * Example component demonstrating the usage of responsive grid components
 * This shows how the components implement the requirements:
 * - Two-column desktop grid that collapses to single column on mobile
 * - Proper spacing using base-8 scale
 * - Section wrapper with proper layout
 */
const GridExample: React.FC = () => {
  return (
    <Section id="grid-example" spacing="lg" containerSize="lg">
      <div className="space-y-16">
        {/* Example 1: Basic Grid with custom column configuration */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Custom Grid Example</h3>
          <Grid
            columns={{
              mobile: 1,
              tablet: 2,
              desktop: 3,
            }}
            gap="lg"
          >
            <div className="p-6 border border-border rounded-lg bg-card">
              <h4 className="font-semibold mb-2">Item 1</h4>
              <p className="text-muted-foreground">This grid adapts from 1 column on mobile to 3 on desktop.</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h4 className="font-semibold mb-2">Item 2</h4>
              <p className="text-muted-foreground">Responsive breakpoints: 600px, 992px, 1200px.</p>
            </div>
            <div className="p-6 border border-border rounded-lg bg-card">
              <h4 className="font-semibold mb-2">Item 3</h4>
              <p className="text-muted-foreground">Uses base-8 spacing scale for consistent gaps.</p>
            </div>
          </Grid>
        </div>

        {/* Example 2: ProjectGrid specifically for portfolio items */}
        <div>
          <h3 className="text-2xl font-semibold mb-8 text-center">Project Grid Example</h3>
          <ProjectGrid>
            <div className="p-8 border border-border rounded-lg bg-card">
              <h4 className="text-xl font-semibold mb-4">Project 1</h4>
              <p className="text-muted-foreground mb-4">
                This ProjectGrid component implements the exact requirements: 
                two columns on desktop, single column on mobile.
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">React</span>
                <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">TypeScript</span>
              </div>
            </div>
            <div className="p-8 border border-border rounded-lg bg-card">
              <h4 className="text-xl font-semibold mb-4">Project 2</h4>
              <p className="text-muted-foreground mb-4">
                Responsive breakpoints match the design system: 
                600px (mobile), 992px (tablet), 1200px (desktop).
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">Tailwind</span>
                <span className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">Framer Motion</span>
              </div>
            </div>
          </ProjectGrid>
        </div>
      </div>
    </Section>
  );
};

export default GridExample;