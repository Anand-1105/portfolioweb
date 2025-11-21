# Portfolio Design System Documentation

## Overview

This document provides comprehensive documentation for the portfolio design system implemented based on the Tamanna Mundhra portfolio reference. The design system includes typography, layout grids, spacing, animations, and reusable components built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Table of Contents

1. [Typography System](#typography-system)
2. [Layout & Grid System](#layout--grid-system)
3. [Spacing System](#spacing-system)
4. [Color System](#color-system)
5. [Animation Patterns](#animation-patterns)
6. [Component Library](#component-library)
7. [Responsive Breakpoints](#responsive-breakpoints)
8. [Accessibility](#accessibility)
9. [Performance Optimization](#performance-optimization)

---

## Typography System

### Font Family

The design system uses **Satoshi** as the primary typeface, a modern variable sans-serif font family.

**Implementation:**
```css
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap');

font-family: 'Satoshi', sans-serif;
```

**Font Loading Strategy:**
- Uses `font-display: swap` for optimal performance
- Fallback to system sans-serif fonts during loading
- Loaded via Fontshare CDN with all weight variants (300-900)

### Typography Scales

The system defines six typography scales for different use cases:

#### 1. Display Hero
**Usage:** Main hero section headings, primary page titles

```css
.text-display-hero {
  font-family: 'Satoshi', sans-serif;
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
}
```

**Tailwind Classes:**
```tsx
<h1 className="text-display-hero font-display">Anand Singh</h1>
```

#### 2. Section Heading
**Usage:** Numbered section headings (e.g., "01 //Portfolio")

```css
.text-section-heading {
  font-family: 'Satoshi', sans-serif;
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 900;
  line-height: 1.1;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}
```

**Tailwind Classes:**
```tsx
<h2 className="text-section-heading font-display uppercase">
  01 //Portfolio
</h2>
```

#### 3. Project Title
**Usage:** Project card titles, subsection headings

```css
.text-project-title {
  font-family: 'Satoshi', sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
```

**Tailwind Classes:**
```tsx
<h3 className="text-project-title font-heading">
  AI-Based Career Counseling Platform
</h3>
```

#### 4. Body Prose
**Usage:** Paragraph text, descriptions, body content

```css
.text-body-prose {
  font-family: 'Satoshi', sans-serif;
  font-size: 1.125rem;
  font-weight: 400;
  line-height: 1.6;
}
```

**Tailwind Classes:**
```tsx
<p className="text-body-prose font-body">
  Computer Science student passionate about designing intelligent solutions.
</p>
```

#### 5. Meta Label
**Usage:** Tags, categories, metadata, small labels

```css
.text-meta-label {
  font-family: 'Satoshi', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.4;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}
```

**Tailwind Classes:**
```tsx
<span className="text-meta-label font-meta uppercase">
  React
</span>
```

#### 6. Button Label
**Usage:** Button text, call-to-action labels

```css
.text-button-label {
  font-family: 'Satoshi', sans-serif;
  font-size: 1rem;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
}
```

**Tailwind Classes:**
```tsx
<Button className="text-button-label font-heading uppercase">
  View Resume
</Button>
```

### Font Weight Utilities

```typescript
fontWeight: {
  'display': '900',  // For display-hero and section-heading
  'heading': '700',  // For project-title and button-label
  'body': '400',     // For body-prose
  'meta': '500',     // For meta-label
}
```

---

## Layout & Grid System

### Container System

**Maximum Width:** 1440px
**Centering:** Automatic horizontal centering
**Padding:** 1rem (16px) on all sides

```typescript
container: {
  center: true,
  padding: "1rem",
  screens: {
    "2xl": "1440px",
  },
}
```

**Usage:**
```tsx
<div className="container mx-auto max-w-[1440px]">
  {/* Content */}
</div>
```

### Grid Component

The `Grid` component provides a flexible, responsive grid system.

**Props:**
```typescript
interface GridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;    // Default: 1
    tablet?: number;    // Default: 2
    desktop?: number;   // Default: 2
  };
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
```

**Gap Sizes (Base-8 Scale):**
- `sm`: 16px (gap-4)
- `md`: 24px (gap-6)
- `lg`: 32px (gap-8)
- `xl`: 48px (gap-12)

**Example Usage:**
```tsx
import Grid from '@/components/ui/Grid';

<Grid 
  columns={{ mobile: 1, tablet: 2, desktop: 2 }}
  gap="md"
>
  {items.map(item => (
    <div key={item.id}>{item.content}</div>
  ))}
</Grid>
```

### Section Component

The `Section` component provides consistent section structure and spacing.

**Props:**
```typescript
interface SectionProps {
  children: React.ReactNode;
  className?: string;
  spacing?: 'sm' | 'md' | 'lg' | 'xl';
  containerSize?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  id?: string;
}
```

**Spacing Options:**
- `sm`: 48px vertical padding
- `md`: 64px vertical padding
- `lg`: 80px vertical padding (default)
- `xl`: 96px vertical padding

**Container Sizes:**
- `sm`: max-w-2xl
- `md`: max-w-4xl
- `lg`: max-w-6xl (default)
- `xl`: max-w-7xl
- `full`: max-w-none

**Example Usage:**
```tsx
import Section from '@/components/ui/Section';

<Section id="about" spacing="lg" containerSize="lg">
  <SectionHeading number="02" title="About" />
  {/* Section content */}
</Section>
```

---

## Spacing System

The design system uses a **base-8 spacing scale** for consistent spacing throughout the application.

### Spacing Scale

```typescript
spacing: {
  '1': '8px',
  '2': '16px',
  '3': '24px',
  '4': '32px',
  '6': '48px',
  '8': '64px',
  '12': '96px',
  '16': '128px',
}
```

### Usage Examples

```tsx
// Margin
<div className="mt-4 mb-8">  {/* 32px top, 64px bottom */}

// Padding
<div className="p-6">  {/* 48px all sides */}

// Gap (for flex/grid)
<div className="gap-3">  {/* 24px gap */}
```

---

## Color System

The portfolio uses a **monochrome minimalist theme** with grayscale colors.

### Color Palette

```css
:root {
  /* Background */
  --background: 0 0% 4%;        /* #0a0a0a */
  --background-end: 0 0% 8%;
  --foreground: 0 0% 100%;      /* white */

  /* Card */
  --card: 0 0% 8%;
  --card-foreground: 0 0% 100%;

  /* Primary */
  --primary: 0 0% 100%;         /* white */
  --primary-foreground: 0 0% 0%; /* black */

  /* Secondary */
  --secondary: 0 0% 70%;        /* mid gray */
  --secondary-foreground: 0 0% 0%;

  /* Muted */
  --muted: 0 0% 20%;
  --muted-foreground: 0 0% 65%;

  /* Border */
  --border: 0 0% 25% / 0.3;
}
```

### Usage

```tsx
// Text colors
<p className="text-foreground">Primary text</p>
<p className="text-muted-foreground">Secondary text</p>

// Background colors
<div className="bg-background">Dark background</div>
<div className="bg-card">Card background</div>

// Border
<div className="border border-border">Bordered element</div>
```

---

## Animation Patterns

The design system uses **Framer Motion** for scroll-triggered animations.

### ScrollFadeIn Component

Implements fade-in-up animations when elements enter the viewport.

**Props:**
```typescript
interface ScrollFadeInProps {
  children: ReactNode;
  delay?: number;           // Default: 0
  duration?: number;        // Default: 0.6
  distance?: number;        // Default: 40px
  viewportMargin?: string;  // Default: "-100px"
  className?: string;
}
```

**Example Usage:**
```tsx
import { ScrollFadeIn } from '@/components/animations/ScrollFadeIn';

<ScrollFadeIn delay={0.2} duration={0.8}>
  <h2>This content fades in on scroll</h2>
</ScrollFadeIn>
```

**Features:**
- Triggers when element enters viewport
- Respects `prefers-reduced-motion` for accessibility
- Animates only once (viewport: { once: true })
- Smooth easing curve: [0.25, 0.1, 0.25, 1]

### StaggeredGrid Component

Creates cascading animations for grid layouts.

**Props:**
```typescript
interface StaggeredGridProps {
  children: ReactNode;
  staggerDelay?: number;    // Default: 0.1s
  duration?: number;        // Default: 0.6s
  distance?: number;        // Default: 30px
  viewportMargin?: string;  // Default: "-50px"
  className?: string;
}
```

**Example Usage:**
```tsx
import { StaggeredGrid, StaggeredGridItem } from '@/components/animations/StaggeredGrid';

<StaggeredGrid staggerDelay={0.1} className="grid grid-cols-2 gap-6">
  {items.map(item => (
    <StaggeredGridItem key={item.id}>
      <div>{item.content}</div>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

**Features:**
- Staggered timing between child animations
- Each child animates sequentially
- Respects `prefers-reduced-motion`
- Perfect for project grids and card layouts

### Animation Best Practices

1. **Use `viewport: { once: true }`** - Animations should trigger only once
2. **Respect reduced motion** - Always check `useReducedMotion()` hook
3. **Smooth easing** - Use `[0.25, 0.1, 0.25, 1]` for natural motion
4. **Stagger delays** - Keep between 0.05s - 0.15s for optimal effect
5. **Performance** - Use `will-change` sparingly, remove after animation

---

## Component Library

### SectionHeading Component

Displays numbered section headings with consistent styling.

**Props:**
```typescript
interface SectionHeadingProps {
  number: string;      // e.g., "01", "02", "03"
  title: string;       // e.g., "Portfolio", "About"
  className?: string;
  subtitle?: string;   // Optional subtitle
}
```

**Example Usage:**
```tsx
import { SectionHeading } from '@/components/ui';

<SectionHeading 
  number="01" 
  title="Portfolio" 
  subtitle="2022 - 2025"
/>
```

**Output:**
```
01 //PORTFOLIO
2022 - 2025
```

**Features:**
- Automatic uppercase transformation
- Built-in scroll animations
- Consistent typography (text-section-heading)
- Optional subtitle with meta-label styling

### Navbar Component

Sticky header navigation with smooth scrolling.

**Features:**
- Sticky positioning (`position: sticky; top: 0`)
- Developer name on left, navigation links on right
- White background with subtle bottom border
- Active section highlighting
- Smooth scroll behavior
- Responsive design (mobile menu hidden on small screens)

**Structure:**
```tsx
<nav className="sticky top-0 z-50 bg-white border-b">
  <div className="container mx-auto">
    <div className="flex items-center justify-between">
      {/* Name on left */}
      <div className="font-heading">Anand Singh</div>
      
      {/* Navigation links on right */}
      <div className="hidden md:flex gap-2">
        {navItems.map(item => (
          <button onClick={() => scrollToSection(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
    </div>
  </div>
</nav>
```

### Project Card Pattern

Standard pattern for displaying project cards in the portfolio.

**Structure:**
```tsx
<motion.div className="rounded-2xl border border-border">
  {/* Large image area - 16:10 aspect ratio */}
  <div className="aspect-[16/10] bg-gradient-card">
    {/* Project image or icon */}
  </div>
  
  {/* Content area */}
  <div className="p-6 md:p-8 space-y-4">
    {/* Project title */}
    <h3 className="text-project-title font-heading">
      {project.name}
    </h3>
    
    {/* Description */}
    <p className="text-body-prose font-body">
      {project.description}
    </p>
    
    {/* Tech stack tags */}
    <div className="flex flex-wrap gap-2">
      {project.techStack.map(tech => (
        <span className="text-meta-label font-meta uppercase">
          {tech}
        </span>
      ))}
    </div>
  </div>
</motion.div>
```

**Features:**
- Large image area with 16:10 aspect ratio
- Project title with text-project-title
- Description with text-body-prose
- Tech stack tags with text-meta-label
- Hover animations (scale, lift effect)
- Responsive padding

---

## Responsive Breakpoints

The design system uses custom breakpoints optimized for the portfolio layout.

### Breakpoint Configuration

```typescript
screens: {
  "sm": "600px",   // Mobile breakpoint
  "md": "992px",   // Tablet breakpoint
  "lg": "1200px",  // Desktop breakpoint
  "xl": "1440px",  // Large desktop
}
```

### Responsive Patterns

#### Two-Column Grid (Desktop) → Single Column (Mobile)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Grid items */}
</div>
```

#### Responsive Typography

Typography scales automatically use `clamp()` for fluid sizing:

```css
font-size: clamp(2.5rem, 8vw, 5rem);
/* Min: 2.5rem (40px) */
/* Preferred: 8vw (viewport-based) */
/* Max: 5rem (80px) */
```

#### Responsive Spacing

```tsx
<div className="p-4 md:p-6 lg:p-8">
  {/* Padding increases with screen size */}
</div>
```

---

## Accessibility

The design system prioritizes accessibility compliance.

### Reduced Motion Support

All animations respect the `prefers-reduced-motion` media query:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Implementation in Components:**
```tsx
const shouldReduceMotion = useReducedMotion();

const variants = {
  hidden: { 
    opacity: shouldReduceMotion ? 1 : 0,
    y: shouldReduceMotion ? 0 : 40
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: shouldReduceMotion ? 0 : 0.6
    }
  }
};
```

### Semantic HTML

- Use proper heading hierarchy (h1 → h2 → h3)
- Section elements with descriptive IDs
- Proper button and link elements
- Alt text for all images

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Focus states clearly visible
- Smooth scroll navigation with keyboard support

### Color Contrast

- Foreground text on background: High contrast (white on near-black)
- Muted text maintains WCAG AA compliance
- Border colors provide sufficient contrast

---

## Performance Optimization

### Font Loading

**Strategy:** `font-display: swap`
- Shows fallback font immediately
- Swaps to Satoshi when loaded
- Prevents layout shift with similar fallback metrics

```css
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap');
```

### Animation Performance

**will-change Property:**
```css
.animate-float,
.animate-glow {
  will-change: transform, box-shadow;
}

/* Remove after animation */
.animate-float:hover {
  will-change: auto;
}
```

**GPU Acceleration:**
- Use `transform` instead of `top/left` for positioning
- Use `opacity` for fade effects
- Avoid animating `width`, `height`, or `margin`

### Image Optimization

- Lazy loading for project images
- Appropriate image formats (WebP with fallbacks)
- Responsive images with srcset
- Proper aspect ratios to prevent layout shift

### Bundle Optimization

- Tree-shaking enabled for Tailwind CSS
- Framer Motion imported selectively
- Component code-splitting where appropriate

---

## Usage Guidelines

### Starting a New Section

```tsx
import Section from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui';
import { ScrollFadeIn } from '@/components/animations/ScrollFadeIn';

const MySection = () => {
  return (
    <Section id="my-section" spacing="lg">
      <ScrollFadeIn>
        <SectionHeading number="04" title="My Section" />
      </ScrollFadeIn>
      
      {/* Section content */}
    </Section>
  );
};
```

### Creating a Grid Layout

```tsx
import Grid from '@/components/ui/Grid';
import { StaggeredGrid, StaggeredGridItem } from '@/components/animations/StaggeredGrid';

<StaggeredGrid 
  staggerDelay={0.1}
  className="grid grid-cols-1 md:grid-cols-2 gap-6"
>
  {items.map(item => (
    <StaggeredGridItem key={item.id}>
      <div className="rounded-2xl border border-border p-6">
        {/* Card content */}
      </div>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

### Typography Hierarchy

```tsx
{/* Page title */}
<h1 className="text-display-hero font-display">
  Main Title
</h1>

{/* Section heading */}
<h2 className="text-section-heading font-display uppercase">
  01 //Section
</h2>

{/* Subsection heading */}
<h3 className="text-project-title font-heading">
  Subsection Title
</h3>

{/* Body text */}
<p className="text-body-prose font-body">
  Paragraph content with good readability.
</p>

{/* Metadata */}
<span className="text-meta-label font-meta uppercase">
  Tag
</span>
```

---

## Maintenance Notes

### Adding New Typography Scales

1. Add to `tailwind.config.ts` under `theme.extend.fontSize`
2. Create utility class in `src/index.css` under `@layer base`
3. Document in this file with usage examples

### Adding New Components

1. Create component in appropriate directory
2. Export from `src/components/ui/index.ts` if UI component
3. Add TypeScript interfaces for props
4. Include JSDoc comments for documentation
5. Add usage examples in this document

### Updating Breakpoints

1. Update `tailwind.config.ts` under `theme.screens`
2. Test all responsive layouts at new breakpoints
3. Update documentation with new breakpoint values

### Color Theme Changes

1. Update CSS variables in `src/index.css` under `:root`
2. Maintain HSL format for all colors
3. Test contrast ratios for accessibility
4. Update color palette documentation

---

## Quick Reference

### Typography Classes
- `text-display-hero` - Hero headings (clamp 2.5rem-5rem, weight 900)
- `text-section-heading` - Section headings (clamp 2.5rem-5rem, weight 900, uppercase)
- `text-project-title` - Project titles (1.75rem, weight 700)
- `text-body-prose` - Body text (1.125rem, weight 400)
- `text-meta-label` - Tags/labels (0.875rem, weight 500, uppercase)
- `text-button-label` - Button text (1rem, weight 700, uppercase)

### Spacing (Base-8)
- `1` = 8px
- `2` = 16px
- `3` = 24px
- `4` = 32px
- `6` = 48px
- `8` = 64px
- `12` = 96px
- `16` = 128px

### Breakpoints
- `sm` = 600px (mobile)
- `md` = 992px (tablet)
- `lg` = 1200px (desktop)
- `xl` = 1440px (large desktop)

### Key Components
- `<Section>` - Section wrapper with spacing
- `<SectionHeading>` - Numbered section headings
- `<Grid>` - Responsive grid layout
- `<ScrollFadeIn>` - Fade-in-up animation
- `<StaggeredGrid>` - Cascading grid animations

---

## Support & Resources

- **Tailwind CSS Documentation:** https://tailwindcss.com/docs
- **Framer Motion Documentation:** https://www.framer.com/motion/
- **Satoshi Font:** https://www.fontshare.com/fonts/satoshi
- **shadcn/ui Components:** https://ui.shadcn.com/

---

*Last Updated: November 17, 2025*
*Version: 1.0.0*
