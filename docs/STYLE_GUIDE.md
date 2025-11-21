# Portfolio Style Guide

## Purpose

This style guide provides practical guidelines for maintaining and extending the portfolio design system. It ensures consistency across all components and helps developers make design decisions aligned with the established patterns.

## Design Principles

### 1. Minimalism
- Use whitespace generously
- Avoid unnecessary decorative elements
- Let content breathe with proper spacing
- Keep color palette simple (monochrome)

### 2. Consistency
- Use design tokens for all values
- Follow established patterns for similar components
- Maintain visual hierarchy across sections
- Apply spacing system uniformly

### 3. Responsiveness
- Mobile-first approach
- Test at all breakpoints (600px, 992px, 1200px)
- Ensure touch targets are at least 44x44px
- Collapse complex layouts to single column on mobile

### 4. Performance
- Optimize images and assets
- Use CSS transforms for animations
- Lazy load below-fold content
- Minimize JavaScript bundle size

### 5. Accessibility
- Maintain WCAG AA contrast ratios
- Support keyboard navigation
- Respect reduced motion preferences
- Use semantic HTML

## Typography Guidelines

### Heading Hierarchy

Always maintain proper heading hierarchy:

```tsx
// ✅ Correct
<h1 className="text-display-hero">Anand Singh</h1>
<h2 className="text-section-heading">01 //Portfolio</h2>
<h3 className="text-project-title">Project Name</h3>

// ❌ Incorrect - skipping levels
<h1 className="text-display-hero">Anand Singh</h1>
<h3 className="text-project-title">Project Name</h3>
```

### Typography Usage Rules

1. **Display Hero**: Only use once per page (main hero heading)
2. **Section Heading**: Use for major section titles with numbering
3. **Project Title**: Use for card titles and subsection headings
4. **Body Prose**: Default for all paragraph text
5. **Meta Label**: Use for tags, categories, and metadata (always uppercase)
6. **Button Label**: Use for all button text (always uppercase)

### Font Weight Pairing

```tsx
// ✅ Correct - using semantic weight classes
<h1 className="text-display-hero font-display">Title</h1>
<h3 className="text-project-title font-heading">Subtitle</h3>
<p className="text-body-prose font-body">Body text</p>

// ❌ Incorrect - mixing arbitrary weights
<h1 className="text-display-hero font-bold">Title</h1>
```

### Text Color Guidelines

```tsx
// Primary text
<p className="text-foreground">Main content</p>

// Secondary text (80% opacity)
<p className="text-foreground/80">Supporting content</p>

// Muted text
<p className="text-muted-foreground">Less important content</p>

// Always maintain sufficient contrast
```

## Spacing Guidelines

### Component Spacing

Use the base-8 spacing scale consistently:

```tsx
// Card padding
<div className="p-6 md:p-8">  // 48px mobile, 64px desktop

// Section spacing
<section className="py-16 px-4">  // 128px vertical, 32px horizontal

// Grid gaps
<div className="gap-6 md:gap-8">  // 48px mobile, 64px desktop

// Element margins
<div className="mb-12">  // 96px bottom margin
```

### Spacing Patterns

| Context | Mobile | Desktop | Class |
|---------|--------|---------|-------|
| Section vertical padding | 64px | 128px | `py-8 md:py-16` |
| Section horizontal padding | 16px | 32px | `px-2 md:px-4` |
| Card padding | 24px | 32px | `p-3 md:p-4` |
| Grid gap | 24px | 32px | `gap-3 md:gap-4` |
| Element spacing | 16px | 24px | `space-y-2 md:space-y-3` |

### Responsive Spacing

```tsx
// ✅ Correct - responsive spacing
<div className="p-4 md:p-6 lg:p-8">

// ❌ Incorrect - fixed spacing
<div className="p-8">
```

## Color Guidelines

### Background Colors

```tsx
// Main background
<div className="bg-background">

// Card/elevated surface
<div className="bg-card">

// Glass effect (subtle)
<div className="glass">
```

### Border Colors

```tsx
// Standard border
<div className="border border-border">

// Hover state
<div className="border border-border hover:border-foreground/20">
```

### Interactive Elements

```tsx
// Primary button
<Button className="bg-foreground text-background hover:bg-foreground/90">

// Outline button
<Button className="border-border hover:bg-foreground hover:text-background">

// Link hover
<a className="text-foreground hover:text-foreground/80">
```

## Layout Guidelines

### Container Usage

Always use the container for content:

```tsx
// ✅ Correct
<section className="py-16 px-4">
  <div className="container mx-auto max-w-[1440px]">
    {/* Content */}
  </div>
</section>

// ❌ Incorrect - no container
<section className="py-16 px-4">
  {/* Content */}
</section>
```

### Grid Layouts

#### Two-Column Grid (Projects)

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
  {items.map(item => (
    <div key={item.id}>{/* Item */}</div>
  ))}
</div>
```

#### Three-Column Grid (Highlights)

```tsx
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
  {items.map(item => (
    <div key={item.id}>{/* Item */}</div>
  ))}
</div>
```

### Responsive Patterns

```tsx
// Stack on mobile, side-by-side on desktop
<div className="flex flex-col lg:flex-row gap-6">

// Hide on mobile, show on desktop
<div className="hidden md:flex">

// Show on mobile, hide on desktop
<div className="flex md:hidden">
```

## Component Guidelines

### Section Structure

Every section should follow this structure:

```tsx
<section 
  id="section-id" 
  className="min-h-screen flex items-center py-16 px-4"
>
  <div className="container mx-auto max-w-[1440px]">
    {/* Section heading with animation */}
    <ScrollFadeIn delay={0.1} className="mb-12">
      <SectionHeading 
        number="01" 
        title="Section Title" 
        subtitle="Optional Subtitle"
      />
    </ScrollFadeIn>
    
    {/* Section content */}
    <div className="space-y-8">
      {/* Content blocks */}
    </div>
  </div>
</section>
```

### Card Components

Standard card pattern:

```tsx
<motion.div
  className="rounded-2xl border border-border p-6 md:p-8 transition-all duration-200 group"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  {/* Card content */}
</motion.div>
```

### Button Patterns

```tsx
// Primary CTA
<Button 
  variant="default" 
  size="lg" 
  className="bg-foreground text-background hover:bg-foreground/90 text-button-label font-heading uppercase"
>
  View Resume
</Button>

// Secondary CTA
<Button 
  variant="outline" 
  size="lg" 
  className="border-border text-button-label font-heading uppercase"
>
  Contact Me
</Button>
```

## Animation Guidelines

### When to Animate

✅ **Do animate:**
- Section entrances (fade-in-up)
- Grid items (staggered)
- Interactive elements (hover, tap)
- Page transitions

❌ **Don't animate:**
- Critical content (above fold)
- Form inputs during typing
- Frequently changing content
- Small UI elements excessively

### Animation Timing

```tsx
// Section entrance
<ScrollFadeIn delay={0.1} duration={0.6}>

// Staggered grid
<StaggeredGrid staggerDelay={0.1} duration={0.6}>

// Hover interactions
whileHover={{ scale: 1.02, y: -6 }}
transition={{ duration: 0.2 }}
```

### Animation Best Practices

1. **Use ScrollFadeIn for sections**: Animate content as it enters viewport
2. **Use StaggeredGrid for lists**: Create cascading effect for grid items
3. **Keep hover animations subtle**: Small scale (1.02-1.05) and movement
4. **Respect reduced motion**: All animations automatically respect user preferences
5. **Animate once**: Use `viewport={{ once: true }}` to prevent re-triggering

## Responsive Design Guidelines

### Breakpoint Strategy

```tsx
// Mobile-first approach
<div className="text-base md:text-lg lg:text-xl">

// Show/hide at breakpoints
<div className="hidden md:block">  // Desktop only
<div className="block md:hidden">  // Mobile only

// Grid columns
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

### Touch Targets

Ensure all interactive elements meet minimum touch target size:

```tsx
// ✅ Correct - adequate touch target
<button className="p-3 rounded-full">  // 48x48px minimum
  <Icon className="w-5 h-5" />
</button>

// ❌ Incorrect - too small
<button className="p-1">
  <Icon className="w-3 h-3" />
</button>
```

### Mobile Considerations

1. **Reduce padding on mobile**: Use responsive padding classes
2. **Stack layouts vertically**: Use `flex-col` on mobile
3. **Simplify navigation**: Hide secondary nav items on mobile
4. **Optimize images**: Serve smaller images for mobile devices
5. **Test touch interactions**: Ensure hover states work on touch devices

## Code Style Guidelines

### Component Organization

```tsx
// 1. Imports
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

// 2. Types/Interfaces
interface ComponentProps {
  title: string;
  description: string;
}

// 3. Component
const Component = ({ title, description }: ComponentProps) => {
  // 4. Hooks
  const [state, setState] = useState();
  
  // 5. Handlers
  const handleClick = () => {};
  
  // 6. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 7. Export
export default Component;
```

### Class Name Organization

Use consistent order for Tailwind classes:

```tsx
// Layout → Spacing → Sizing → Typography → Colors → Effects
<div className="flex items-center gap-4 p-6 w-full text-lg font-bold text-foreground bg-background rounded-lg shadow-lg">
```

### Naming Conventions

- **Components**: PascalCase (`HeroSection`, `ProjectCard`)
- **Files**: PascalCase for components (`HeroSection.tsx`)
- **Utilities**: camelCase (`formatDate`, `cn`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_WIDTH`, `API_URL`)

## Common Patterns

### Loading States

```tsx
{isLoading ? (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-foreground" />
  </div>
) : (
  <Content />
)}
```

### Error States

```tsx
{error && (
  <div className="p-4 rounded-lg border border-destructive/50 bg-destructive/10">
    <p className="text-body-prose text-destructive">{error.message}</p>
  </div>
)}
```

### Empty States

```tsx
{items.length === 0 && (
  <div className="text-center p-12">
    <p className="text-body-prose text-muted-foreground">
      No items found
    </p>
  </div>
)}
```

## Testing Guidelines

### Visual Testing Checklist

- [ ] Test at all breakpoints (600px, 992px, 1200px, 1440px)
- [ ] Verify typography scales correctly
- [ ] Check spacing consistency
- [ ] Test animations (including reduced motion)
- [ ] Verify color contrast ratios
- [ ] Test keyboard navigation
- [ ] Check touch targets on mobile
- [ ] Verify hover states work on touch devices

### Browser Testing

Test in:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS)
- Chrome Mobile (Android)

## Maintenance Guidelines

### Adding New Components

1. Follow existing component patterns
2. Use design tokens (no hardcoded values)
3. Implement responsive behavior
4. Add animations where appropriate
5. Test accessibility
6. Document usage in comments

### Updating Existing Components

1. Maintain backward compatibility when possible
2. Update documentation if behavior changes
3. Test across all breakpoints
4. Verify animations still work
5. Check accessibility hasn't regressed

### Design Token Updates

When updating design tokens:

1. Update in `tailwind.config.ts` or `index.css`
2. Test impact across all components
3. Update documentation
4. Verify responsive behavior
5. Check accessibility compliance

## Quick Reference

### Common Class Combinations

```tsx
// Section wrapper
className="min-h-screen flex items-center py-16 px-4"

// Container
className="container mx-auto max-w-[1440px]"

// Card
className="rounded-2xl border border-border p-6 md:p-8"

// Grid (2 columns)
className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"

// Button
className="bg-foreground text-background text-button-label font-heading uppercase"

// Tag
className="text-meta-label font-meta uppercase px-3 py-1.5 rounded-full border border-border"
```

### Animation Patterns

```tsx
// Section entrance
<ScrollFadeIn delay={0.1}>

// Grid with stagger
<StaggeredGrid staggerDelay={0.1}>
  <StaggeredGridItem>

// Hover effect
whileHover={{ scale: 1.02, y: -6 }}
transition={{ duration: 0.2 }}
```

## Resources

- **Design System**: See `DESIGN_SYSTEM.md` for complete design tokens
- **Animation Guide**: See `ANIMATION_GUIDE.md` for animation patterns
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion Docs**: https://www.framer.com/motion/
