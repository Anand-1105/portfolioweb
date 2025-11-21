# Animation Patterns Guide

## Overview

This guide documents all animation patterns used in the portfolio, including scroll-triggered animations, hover effects, and interactive transitions. All animations are built with Framer Motion and follow accessibility best practices.

## Table of Contents

1. [Core Animation Components](#core-animation-components)
2. [Scroll-Triggered Animations](#scroll-triggered-animations)
3. [Hover & Interaction Animations](#hover--interaction-animations)
4. [Staggered Animations](#staggered-animations)
5. [Custom Animation Patterns](#custom-animation-patterns)
6. [Accessibility Considerations](#accessibility-considerations)
7. [Performance Best Practices](#performance-best-practices)

---

## Core Animation Components

### ScrollFadeIn

**Purpose:** Fade-in-up animation when elements enter the viewport

**Location:** `src/components/animations/ScrollFadeIn.tsx`

**Props:**
```typescript
interface ScrollFadeInProps {
  children: ReactNode;
  delay?: number;           // Delay before animation starts (default: 0)
  duration?: number;        // Animation duration in seconds (default: 0.6)
  distance?: number;        // Distance to move from in pixels (default: 40)
  viewportMargin?: string;  // Viewport margin for trigger (default: "-100px")
  className?: string;
}
```

**Usage Example:**
```tsx
import { ScrollFadeIn } from '@/components/animations/ScrollFadeIn';

<ScrollFadeIn delay={0.2} duration={0.8} distance={50}>
  <h2>This heading fades in from below</h2>
</ScrollFadeIn>
```

**Animation Behavior:**
- Initial state: `opacity: 0, y: 40px`
- Final state: `opacity: 1, y: 0`
- Easing: `[0.25, 0.1, 0.25, 1]` (smooth cubic bezier)
- Triggers once when entering viewport
- Respects `prefers-reduced-motion`

**When to Use:**
- Section headings
- Content blocks
- Individual elements that should animate independently
- Hero section content

---

### StaggeredGrid

**Purpose:** Cascading animations for grid layouts

**Location:** `src/components/animations/StaggeredGrid.tsx`

**Components:**
- `StaggeredGrid` - Container component
- `StaggeredGridItem` - Individual grid item component

**Props:**

**StaggeredGrid:**
```typescript
interface StaggeredGridProps {
  children: ReactNode;
  staggerDelay?: number;    // Delay between each child (default: 0.1s)
  duration?: number;        // Duration of each animation (default: 0.6s)
  distance?: number;        // Distance to move from (default: 30px)
  viewportMargin?: string;  // Viewport margin (default: "-50px")
  className?: string;
}
```

**StaggeredGridItem:**
```typescript
interface StaggeredGridItemProps {
  children: ReactNode;
  className?: string;
  duration?: number;        // Animation duration (default: 0.6s)
  distance?: number;        // Distance to move from (default: 30px)
}
```

**Usage Example:**
```tsx
import { StaggeredGrid, StaggeredGridItem } from '@/components/animations/StaggeredGrid';

<StaggeredGrid 
  staggerDelay={0.1} 
  className="grid grid-cols-2 gap-6"
>
  {projects.map((project, index) => (
    <StaggeredGridItem key={index}>
      <ProjectCard project={project} />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

**Animation Behavior:**
- Each child animates sequentially
- Stagger delay creates cascading effect
- All children use same easing curve
- Respects `prefers-reduced-motion`

**When to Use:**
- Project grids
- Card layouts
- Lists of items
- Any grid where sequential animation enhances UX

---

### ParallaxText

**Purpose:** Subtle parallax effect for text elements

**Location:** `src/components/animations/ParallaxText.tsx`

**Props:**
```typescript
interface ParallaxTextProps {
  children: ReactNode;
  speed?: number;  // Parallax speed multiplier (default: 0.3)
}
```

**Usage Example:**
```tsx
import { ParallaxText } from '@/components/animations/ParallaxText';

<ParallaxText speed={0.3}>
  <h1 className="text-display-hero">Anand Singh</h1>
</ParallaxText>
```

**When to Use:**
- Hero section headings
- Large display text
- Elements that benefit from depth perception

---

## Scroll-Triggered Animations

### Section Heading Animation

**Pattern:** Fade-in-up with slight delay for subtitle

**Implementation:**
```tsx
<motion.h2
  className="text-section-heading"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
>
  01 //Portfolio
</motion.h2>

{subtitle && (
  <motion.p
    className="text-meta-label"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
  >
    {subtitle}
  </motion.p>
)}
```

**Timing:**
- Heading: 0s delay, 0.6s duration
- Subtitle: 0.1s delay, 0.6s duration
- Creates natural reading flow

---

### Content Block Animation

**Pattern:** Fade-in-up for content sections

**Implementation:**
```tsx
<ScrollFadeIn delay={0.2}>
  <div className="space-y-4">
    <h3 className="text-project-title">Content Title</h3>
    <p className="text-body-prose">Content description...</p>
  </div>
</ScrollFadeIn>
```

**Best Practices:**
- Use 0.1-0.3s delays for sequential content
- Keep duration at 0.6-0.8s for smooth feel
- Group related content in single ScrollFadeIn

---

### Grid Item Animation

**Pattern:** Staggered cascade for grid layouts

**Implementation:**
```tsx
<StaggeredGrid staggerDelay={0.1} className="grid grid-cols-2 gap-6">
  {items.map((item, index) => (
    <StaggeredGridItem key={index}>
      <Card>{item.content}</Card>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

**Timing Guidelines:**
- 2-4 items: 0.1s stagger delay
- 5-8 items: 0.08s stagger delay
- 9+ items: 0.05s stagger delay

---

## Hover & Interaction Animations

### Card Hover Effect

**Pattern:** Scale up and lift on hover

**Implementation:**
```tsx
<motion.div
  className="rounded-2xl border border-border"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  {/* Card content */}
</motion.div>
```

**Effect:**
- Scales to 102% of original size
- Lifts 6px upward
- 0.2s transition for snappy feel

---

### Button Hover Effect

**Pattern:** Scale with tap feedback

**Implementation:**
```tsx
<motion.div 
  whileHover={{ scale: 1.02 }} 
  whileTap={{ scale: 0.98 }}
>
  <Button>Click Me</Button>
</motion.div>
```

**Effect:**
- Hover: Scales to 102%
- Tap: Scales to 98%
- Provides tactile feedback

---

### Icon Hover Effect

**Pattern:** Scale and rotate

**Implementation:**
```tsx
<motion.div
  whileHover={{ scale: 1.1, rotate: 5 }}
  whileTap={{ scale: 0.9 }}
  transition={{ duration: 0.2 }}
>
  <Icon className="w-5 h-5" />
</motion.div>
```

**Effect:**
- Scales to 110%
- Rotates 5 degrees
- Tap scales down to 90%

---

### Tag Hover Effect

**Pattern:** Scale up and lift

**Implementation:**
```tsx
<motion.span
  className="text-meta-label px-3 py-1.5 rounded-full border"
  whileHover={{ scale: 1.1, y: -2 }}
  transition={{ duration: 0.2 }}
>
  React
</motion.span>
```

**Effect:**
- Scales to 110%
- Lifts 2px upward
- Quick 0.2s transition

---

## Staggered Animations

### Tech Stack Tags

**Pattern:** Sequential appearance with stagger

**Implementation:**
```tsx
<motion.div 
  className="flex flex-wrap gap-2"
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
>
  {techStack.map((tech, i) => (
    <motion.span
      key={i}
      className="text-meta-label"
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.05 }}
      whileHover={{ scale: 1.1, y: -2 }}
    >
      {tech}
    </motion.span>
  ))}
</motion.div>
```

**Timing:**
- Container fades in at 0.2s
- Each tag appears with 0.05s stagger
- Creates popcorn effect

---

### Social Links

**Pattern:** Sequential scale-in

**Implementation:**
```tsx
<motion.div 
  className="flex gap-4"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ delay: 1, duration: 0.6 }}
>
  {socialLinks.map((social, index) => (
    <motion.a
      key={social.label}
      href={social.href}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
    >
      <social.icon className="w-5 h-5" />
    </motion.a>
  ))}
</motion.div>
```

**Timing:**
- Container appears at 1s
- Each icon appears with 0.1s stagger starting at 1.2s
- Hover adds scale and rotation

---

## Custom Animation Patterns

### Hero Section Entry

**Pattern:** Multi-element choreographed entrance

**Implementation:**
```tsx
// Badge
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.6 }}
>
  <Badge>Welcome</Badge>
</motion.div>

// Main heading with parallax
<ParallaxText speed={0.3}>
  <h1 className="text-display-hero">Anand Singh</h1>
</ParallaxText>

// Subtitle
<motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.6 }}
>
  AI Innovator • Developer • Visionary
</motion.p>

// Description
<motion.p
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.6, duration: 0.6 }}
>
  Computer Science student passionate about...
</motion.p>

// Buttons
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.8, duration: 0.6 }}
>
  <Button>View Resume</Button>
  <Button>Contact Me</Button>
</motion.div>
```

**Timing Sequence:**
1. 0.2s - Badge appears
2. 0.0s - Heading (with parallax)
3. 0.4s - Subtitle appears
4. 0.6s - Description appears
5. 0.8s - Buttons appear
6. 1.0s+ - Social icons stagger in

---

### Project Card Reveal

**Pattern:** Image and content reveal with hover interaction

**Implementation:**
```tsx
<StaggeredGridItem>
  <motion.div
    className="rounded-2xl border"
    whileHover={{ scale: 1.02, y: -6 }}
    transition={{ duration: 0.2 }}
  >
    {/* Image area with icon animation */}
    <div className="aspect-[16/10] bg-gradient-card">
      <motion.div
        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ duration: 0.5 }}
      >
        <Code2 className="w-12 h-12" />
      </motion.div>
    </div>
    
    {/* Content */}
    <div className="p-6 space-y-4">
      <h3 className="text-project-title">{project.name}</h3>
      <p className="text-body-prose">{project.description}</p>
      
      {/* Tech stack with stagger */}
      <motion.div className="flex flex-wrap gap-2">
        {project.techStack.map((tech, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.1, y: -2 }}
          >
            {tech}
          </motion.span>
        ))}
      </motion.div>
    </div>
  </motion.div>
</StaggeredGridItem>
```

**Effects:**
- Card enters with stagger from grid
- Hover scales and lifts entire card
- Icon rotates on hover
- Tech tags appear sequentially
- Individual tag hover effects

---

## Accessibility Considerations

### Reduced Motion Support

All animations respect `prefers-reduced-motion`:

```tsx
import { useReducedMotion } from "framer-motion";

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

**Implementation in CSS:**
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

### Best Practices

1. **Always check `useReducedMotion()`** in animation components
2. **Disable animations** when reduced motion is preferred
3. **Maintain functionality** - animations should enhance, not be required
4. **Test with reduced motion** enabled in browser settings

---

## Performance Best Practices

### Use GPU-Accelerated Properties

**Good (GPU-accelerated):**
```tsx
// Transform and opacity
<motion.div
  animate={{ 
    opacity: 1, 
    transform: 'translateY(0)' 
  }}
/>
```

**Avoid (CPU-intensive):**
```tsx
// Width, height, margin, padding
<motion.div
  animate={{ 
    width: '100%', 
    marginTop: '20px' 
  }}
/>
```

### Use will-change Sparingly

```css
/* Only for elements that will animate */
.animate-float {
  will-change: transform;
}

/* Remove after animation */
.animate-float:hover {
  will-change: auto;
}
```

### Optimize Viewport Detection

```tsx
// Good - triggers before fully in view
<motion.div
  whileInView={{ opacity: 1 }}
  viewport={{ 
    once: true,           // Only animate once
    margin: "-100px"      // Trigger 100px before entering
  }}
/>
```

### Limit Simultaneous Animations

- Keep stagger delays reasonable (0.05s - 0.15s)
- Limit number of simultaneously animating elements
- Use `once: true` to prevent re-animations on scroll

---

## Animation Timing Reference

### Duration Guidelines

- **Micro-interactions:** 0.1s - 0.2s (hover, tap)
- **Standard animations:** 0.4s - 0.6s (fade-in, slide)
- **Complex animations:** 0.8s - 1.2s (multi-step)

### Delay Guidelines

- **Sequential content:** 0.1s - 0.2s between items
- **Staggered grids:** 0.05s - 0.1s per item
- **Hero sequence:** 0.2s - 0.4s between elements

### Easing Curves

**Standard easing:**
```typescript
ease: [0.25, 0.1, 0.25, 1]  // Smooth cubic bezier
```

**Quick interactions:**
```typescript
ease: "easeOut"  // Fast start, slow end
```

**Bouncy effects:**
```typescript
ease: [0.68, -0.55, 0.265, 1.55]  // Slight overshoot
```

---

## Common Patterns Quick Reference

### Fade In Up
```tsx
<ScrollFadeIn delay={0.2}>
  <Content />
</ScrollFadeIn>
```

### Staggered Grid
```tsx
<StaggeredGrid staggerDelay={0.1}>
  {items.map(item => (
    <StaggeredGridItem key={item.id}>
      <Card />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

### Card Hover
```tsx
<motion.div
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  <Card />
</motion.div>
```

### Button Interaction
```tsx
<motion.div
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
>
  <Button />
</motion.div>
```

### Sequential Tags
```tsx
{tags.map((tag, i) => (
  <motion.span
    key={i}
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: i * 0.05 }}
  >
    {tag}
  </motion.span>
))}
```

---

## Testing Animations

### Browser Testing
1. Test in Chrome, Firefox, Safari, Edge
2. Verify smooth 60fps performance
3. Check reduced motion support

### Device Testing
1. Test on mobile devices (touch interactions)
2. Verify performance on lower-end devices
3. Check tablet layouts and animations

### Accessibility Testing
1. Enable "Reduce Motion" in OS settings
2. Verify animations are disabled/simplified
3. Ensure functionality remains intact

---

*Last Updated: November 17, 2025*
*Version: 1.0.0*
