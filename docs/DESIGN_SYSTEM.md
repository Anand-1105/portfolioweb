# Portfolio Design System Documentation

## Overview

This design system implements a modern, minimalist portfolio design inspired by contemporary web design patterns. It uses the Satoshi variable font family, a monochrome color palette, and a base-8 spacing system for consistent, professional presentation.

## Typography System

### Font Families

The design system uses two primary font families:

- **Satoshi** (Primary): Variable sans-serif font for headings, titles, and UI elements
- **Inter** (Secondary): System font for body text and fallback

### Font Loading

Fonts are loaded via CDN with `font-display: swap` for optimal performance:

```css
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
```

### Typography Scale

The system defines six typography styles with responsive sizing:

#### 1. Display Hero
- **Usage**: Main hero heading (name)
- **Font**: Satoshi
- **Size**: `clamp(2.5rem, 8vw, 5rem)` (40px - 80px)
- **Weight**: 900
- **Line Height**: 1.1
- **Letter Spacing**: -0.02em
- **Class**: `.text-display-hero`

```tsx
<h1 className="text-display-hero font-display">
  Anand Singh
</h1>
```

#### 2. Section Heading
- **Usage**: Numbered section headings (e.g., "01 //Portfolio")
- **Font**: Satoshi
- **Size**: `clamp(2.5rem, 8vw, 5rem)` (40px - 80px)
- **Weight**: 900
- **Line Height**: 1.1
- **Letter Spacing**: -0.02em
- **Transform**: Uppercase
- **Class**: `.text-section-heading`

```tsx
<h2 className="text-section-heading font-display uppercase">
  01 //Portfolio
</h2>
```

#### 3. Project Title
- **Usage**: Project card titles, subsection headings
- **Font**: Satoshi
- **Size**: 1.75rem (28px)
- **Weight**: 700
- **Line Height**: 1.2
- **Letter Spacing**: -0.01em
- **Class**: `.text-project-title`

```tsx
<h3 className="text-project-title font-heading">
  AI-Based Career Counseling Platform
</h3>
```

#### 4. Body Prose
- **Usage**: Paragraph text, descriptions
- **Font**: Satoshi
- **Size**: 1.125rem (18px)
- **Weight**: 400
- **Line Height**: 1.6
- **Class**: `.text-body-prose`

```tsx
<p className="text-body-prose font-body">
  Computer Science student passionate about designing intelligent solutions.
</p>
```

#### 5. Meta Label
- **Usage**: Tags, categories, metadata
- **Font**: Satoshi
- **Size**: 0.875rem (14px)
- **Weight**: 500
- **Line Height**: 1.4
- **Letter Spacing**: 0.05em
- **Transform**: Uppercase
- **Class**: `.text-meta-label`

```tsx
<span className="text-meta-label font-meta uppercase">
  React
</span>
```

#### 6. Button Label
- **Usage**: Button text, CTAs
- **Font**: Satoshi
- **Size**: 1rem (16px)
- **Weight**: 700
- **Line Height**: 1
- **Letter Spacing**: 0.03em
- **Transform**: Uppercase
- **Class**: `.text-button-label`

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

## Color System

### Monochrome Minimalist Theme

The design uses a grayscale color palette with HSL values for consistency:

```css
:root {
  /* Backgrounds */
  --background: 0 0% 4%;        /* #0a0a0a - Main background */
  --background-end: 0 0% 8%;    /* Gradient end */
  --foreground: 0 0% 100%;      /* White text */

  /* Cards & Surfaces */
  --card: 0 0% 8%;
  --card-foreground: 0 0% 100%;
  --card-glass: 0 0% 10% / 0.6;

  /* Primary (White) */
  --primary: 0 0% 100%;
  --primary-foreground: 0 0% 0%;
  --primary-glow: 0 0% 85%;

  /* Secondary (Mid Gray) */
  --secondary: 0 0% 70%;
  --secondary-foreground: 0 0% 0%;
  --secondary-glow: 0 0% 80%;

  /* Muted */
  --muted: 0 0% 20%;
  --muted-foreground: 0 0% 65%;

  /* Borders */
  --border: 0 0% 25% / 0.3;
  --input: 0 0% 12%;
  --ring: 0 0% 100%;
}
```

### Color Usage Guidelines

- **Text**: Use `text-foreground` for primary text, `text-foreground/80` for secondary text
- **Backgrounds**: Use `bg-background` for main areas, `bg-card` for elevated surfaces
- **Borders**: Use `border-border` for subtle borders
- **Interactive Elements**: Use `bg-foreground text-background` for primary buttons

## Layout System

### Container

Maximum width container with centered layout:

```typescript
container: {
  center: true,
  padding: "1rem",
  screens: {
    "2xl": "1440px", // Max-width container
  },
}
```

Usage:
```tsx
<div className="container mx-auto max-w-[1440px]">
  {/* Content */}
</div>
```

### Responsive Breakpoints

```typescript
screens: {
  "sm": "600px",   // Mobile
  "md": "992px",   // Tablet  
  "lg": "1200px",  // Desktop
  "xl": "1440px",  // Large desktop
}
```

### Grid System

#### Two-Column Responsive Grid

Projects and content use a two-column grid that collapses to single column on mobile:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
  {/* Grid items */}
</div>
```

#### Three-Column Responsive Grid

For smaller items like highlights:

```tsx
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
  {/* Grid items */}
</div>
```

## Spacing System

### Base-8 Spacing Scale

All spacing uses multiples of 8px for visual consistency:

```typescript
spacing: {
  '1': '8px',    // 0.25rem equivalent
  '2': '16px',   // 0.5rem equivalent
  '3': '24px',   // 0.75rem equivalent
  '4': '32px',   // 1rem equivalent
  '6': '48px',   // 1.5rem equivalent
  '8': '64px',   // 2rem equivalent
  '12': '96px',  // 3rem equivalent
  '16': '128px', // 4rem equivalent
}
```

### Spacing Usage

- **Component Padding**: Use `p-6` (48px) or `p-8` (64px) for cards
- **Section Spacing**: Use `py-16` (128px) for section vertical spacing
- **Element Gaps**: Use `gap-4` (32px) or `gap-6` (48px) for grid gaps
- **Margins**: Use `mb-12` (96px) for section heading margins

## Component Patterns

### Sticky Header

```tsx
<nav className="sticky top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
  <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
    <div className="flex items-center justify-between">
      {/* Name on left */}
      <div className="text-foreground text-lg sm:text-xl font-heading">
        Anand Singh
      </div>
      
      {/* Navigation on right */}
      <div className="hidden md:flex items-center gap-2">
        {/* Nav items */}
      </div>
    </div>
  </div>
</nav>
```

### Section Structure

```tsx
<section id="section-id" className="min-h-screen flex items-center py-16 px-4">
  <div className="container mx-auto max-w-[1440px]">
    <ScrollFadeIn delay={0.1} className="mb-12">
      <SectionHeading number="01" title="Section Title" subtitle="Optional" />
    </ScrollFadeIn>
    
    {/* Section content */}
  </div>
</section>
```

### Project Card

```tsx
<motion.div
  className="rounded-2xl border border-border transition-all duration-200 group h-full bg-transparent overflow-hidden"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  {/* Image area */}
  <div className="relative w-full aspect-[16/10] bg-gradient-card">
    {/* Image content */}
  </div>

  {/* Content area */}
  <div className="p-6 md:p-8 space-y-4">
    <h3 className="text-project-title font-heading">
      Project Title
    </h3>
    <p className="text-body-prose font-body text-foreground/80">
      Description
    </p>
    
    {/* Tech stack tags */}
    <div className="flex flex-wrap gap-2">
      <span className="text-meta-label font-meta uppercase px-3 py-1.5 rounded-full border border-border">
        React
      </span>
    </div>
  </div>
</motion.div>
```

## Accessibility

### Reduced Motion Support

The design system respects `prefers-reduced-motion`:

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

All animation components check for reduced motion preference:

```tsx
const shouldReduceMotion = useReducedMotion();
```

### Semantic HTML

- Use proper heading hierarchy (h1 → h2 → h3)
- Use semantic elements (`<nav>`, `<section>`, `<article>`)
- Provide alt text for images
- Ensure sufficient color contrast (WCAG AA compliant)

### Keyboard Navigation

- All interactive elements are keyboard accessible
- Focus states are clearly visible
- Tab order follows logical flow

## Performance Optimization

### Font Loading

- Use `font-display: swap` for better performance
- Fonts load from CDN with proper caching
- Fallback to system fonts during load

### Animation Performance

- Use `will-change` sparingly on animated elements
- Remove `will-change` after animation completes
- Animations use GPU-accelerated properties (transform, opacity)

### Image Optimization

- Use appropriate image formats (WebP with fallbacks)
- Implement lazy loading for below-fold images
- Provide responsive image sizes

## Browser Support

The design system supports:

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Design Tokens Reference

### Quick Reference Table

| Token | Value | Usage |
|-------|-------|-------|
| `text-display-hero` | clamp(2.5rem, 8vw, 5rem) | Hero headings |
| `text-section-heading` | clamp(2.5rem, 8vw, 5rem) | Section titles |
| `text-project-title` | 1.75rem | Card titles |
| `text-body-prose` | 1.125rem | Body text |
| `text-meta-label` | 0.875rem | Tags, metadata |
| `text-button-label` | 1rem | Button text |
| `container max-w-[1440px]` | 1440px | Max container width |
| `gap-6` | 48px | Grid gaps |
| `p-8` | 64px | Card padding |
| `py-16` | 128px | Section spacing |

## Migration Guide

### From Old System to New System

1. **Typography**: Replace old font classes with new typography utilities
2. **Spacing**: Update spacing to use base-8 scale
3. **Colors**: Update to use HSL color variables
4. **Breakpoints**: Update responsive classes to new breakpoints
5. **Animations**: Replace old animations with new animation components

### Example Migration

Before:
```tsx
<h1 className="text-6xl font-bold">Title</h1>
```

After:
```tsx
<h1 className="text-display-hero font-display">Title</h1>
```
