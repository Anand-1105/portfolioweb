# Responsive Grid Components

This directory contains the responsive grid system components that implement the portfolio redesign requirements.

## Components

### Grid
A flexible, responsive grid component with configurable column counts for different breakpoints.

**Features:**
- Configurable columns for mobile (600px), tablet (992px), and desktop (1200px) breakpoints
- Base-8 spacing scale for consistent gaps (16px, 24px, 32px, 48px)
- Responsive design that adapts to different screen sizes

**Usage:**
```tsx
<Grid
  columns={{
    mobile: 1,
    tablet: 2,
    desktop: 3,
  }}
  gap="md"
>
  {/* Grid items */}
</Grid>
```

### ProjectGrid
A specialized grid component for portfolio projects that implements the exact requirements:
- Two columns on desktop (1200px+)
- Two columns on tablet (992px+)
- Single column on mobile (600px and below)

**Usage:**
```tsx
<ProjectGrid>
  {projects.map(project => (
    <ProjectCard key={project.id} {...project} />
  ))}
</ProjectGrid>
```

### Section
A wrapper component that provides consistent section structure and spacing.

**Features:**
- Single-column centered layout with configurable max-width
- Base-8 vertical spacing system
- Responsive container system
- Support for navigation anchors

**Usage:**
```tsx
<Section id="portfolio" spacing="lg" containerSize="lg">
  <h2>Portfolio</h2>
  <ProjectGrid>
    {/* Project items */}
  </ProjectGrid>
</Section>
```

## Requirements Implemented

- **2.5**: Two-column responsive grid for project cards that collapses to single column on mobile
- **6.5**: Multi-column grids for individual sections with proper responsive behavior
- **2.1**: 1440px maximum container width with centered layout
- **2.2**: Base-8 spacing scale (8px, 16px, 24px, 32px, 48px, 64px, 96px, 128px)
- **2.3**: Responsive breakpoints at 600px (mobile), 992px (tablet), and 1200px (desktop)
- **2.4**: Proper spacing and layout structure

## Breakpoints

- **Mobile**: 600px and below (1 column)
- **Tablet**: 992px and above (configurable, default 2 columns)
- **Desktop**: 1200px and above (configurable, default 2 columns)
- **Max Container**: 1440px maximum width with centered layout