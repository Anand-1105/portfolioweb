# Animation Implementation Guide

## Overview

This guide documents all animation patterns used in the portfolio, including scroll-triggered animations, hover interactions, and page transitions. All animations are built with Framer Motion and respect user accessibility preferences.

## Animation Philosophy

### Core Principles

1. **Purposeful**: Every animation serves a purpose (guide attention, provide feedback, enhance UX)
2. **Subtle**: Animations are noticeable but not distracting
3. **Performant**: Use GPU-accelerated properties (transform, opacity)
4. **Accessible**: Respect `prefers-reduced-motion` user preference
5. **Consistent**: Use consistent timing and easing across similar animations

### Performance Considerations

- **Use transform and opacity**: These properties are GPU-accelerated
- **Avoid animating**: width, height, top, left, margin, padding
- **Use will-change sparingly**: Only on elements that will definitely animate
- **Limit simultaneous animations**: Don't animate too many elements at once

## Animation Components

### 1. ScrollFadeIn

Fade-in-up animation triggered when element enters viewport.

#### Usage

```tsx
import { ScrollFadeIn } from "@/components/animations/ScrollFadeIn";

<ScrollFadeIn delay={0.1} duration={0.6}>
  <div>Content that fades in on scroll</div>
</ScrollFadeIn>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Content to animate |
| `delay` | number | 0 | Delay before animation starts (seconds) |
| `duration` | number | 0.6 | Animation duration (seconds) |
| `distance` | number | 40 | Distance to move from (pixels) |
| `viewportMargin` | string | "-100px" | Viewport margin for trigger |
| `className` | string | "" | Additional CSS classes |

#### Implementation Details

```tsx
const variants: Variants = {
  hidden: { 
    opacity: shouldReduceMotion ? 1 : 0,
    y: shouldReduceMotion ? 0 : distance
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: shouldReduceMotion ? 0 : duration,
      delay: shouldReduceMotion ? 0 : delay,
      ease: [0.25, 0.1, 0.25, 1] // Smooth easing curve
    }
  }
};
```

#### Best Practices

```tsx
// ✅ Good - section heading
<ScrollFadeIn delay={0.1} className="mb-12">
  <SectionHeading number="01" title="Portfolio" />
</ScrollFadeIn>

// ✅ Good - content block
<ScrollFadeIn delay={0.2}>
  <p className="text-body-prose">Content</p>
</ScrollFadeIn>

// ❌ Bad - too many nested ScrollFadeIn
<ScrollFadeIn>
  <ScrollFadeIn>
    <ScrollFadeIn>
      <div>Over-animated</div>
    </ScrollFadeIn>
  </ScrollFadeIn>
</ScrollFadeIn>
```

#### Common Patterns

```tsx
// Section heading
<ScrollFadeIn delay={0.1} className="mb-12">
  <SectionHeading number="01" title="Portfolio" />
</ScrollFadeIn>

// Content with staggered delays
<ScrollFadeIn delay={0.2}>
  <p>First paragraph</p>
</ScrollFadeIn>
<ScrollFadeIn delay={0.3}>
  <p>Second paragraph</p>
</ScrollFadeIn>

// Trigger earlier with viewport margin
<ScrollFadeIn viewportMargin="-200px">
  <div>Animates before fully in view</div>
</ScrollFadeIn>
```

### 2. StaggeredGrid

Cascading animation for grid layouts where children animate sequentially.

#### Usage

```tsx
import { StaggeredGrid, StaggeredGridItem } from "@/components/animations/StaggeredGrid";

<StaggeredGrid staggerDelay={0.1} className="grid grid-cols-2 gap-6">
  {items.map((item, index) => (
    <StaggeredGridItem key={index}>
      <div>Grid item content</div>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

#### Props

**StaggeredGrid:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Grid items (StaggeredGridItem) |
| `staggerDelay` | number | 0.1 | Delay between each child (seconds) |
| `duration` | number | 0.6 | Animation duration per item (seconds) |
| `distance` | number | 30 | Distance to move from (pixels) |
| `viewportMargin` | string | "-50px" | Viewport margin for trigger |
| `className` | string | "" | Grid CSS classes |

**StaggeredGridItem:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Item content |
| `duration` | number | 0.6 | Animation duration (seconds) |
| `distance` | number | 30 | Distance to move from (pixels) |
| `className` | string | "" | Additional CSS classes |

#### Implementation Details

```tsx
// Container manages stagger timing
const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
    },
  },
};

// Items animate individually
const itemVariants: Variants = {
  hidden: { 
    opacity: shouldReduceMotion ? 1 : 0, 
    y: shouldReduceMotion ? 0 : distance 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: shouldReduceMotion ? 0 : duration,
      ease: [0.25, 0.1, 0.25, 1]
    }
  },
};
```

#### Best Practices

```tsx
// ✅ Good - project grid
<StaggeredGrid 
  staggerDelay={0.1} 
  className="grid grid-cols-1 md:grid-cols-2 gap-6"
>
  {projects.map((project, index) => (
    <StaggeredGridItem key={index}>
      <ProjectCard project={project} />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>

// ✅ Good - highlights grid
<StaggeredGrid 
  staggerDelay={0.15} 
  className="grid sm:grid-cols-2 md:grid-cols-3 gap-4"
>
  {highlights.map((highlight, index) => (
    <StaggeredGridItem key={index}>
      <HighlightCard highlight={highlight} />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>

// ❌ Bad - too many items (slow animation)
<StaggeredGrid staggerDelay={0.2}>
  {/* 20+ items = 4+ seconds total animation */}
</StaggeredGrid>
```

#### Timing Guidelines

| Grid Size | Stagger Delay | Total Time |
|-----------|---------------|------------|
| 2-4 items | 0.15s | ~0.6s |
| 4-6 items | 0.1s | ~0.6s |
| 6-8 items | 0.08s | ~0.6s |
| 8+ items | 0.05s | ~0.5s |

### 3. ParallaxText

Subtle parallax effect for text elements.

#### Usage

```tsx
import { ParallaxText } from "@/components/animations/ParallaxText";

<ParallaxText speed={0.3}>
  <h1 className="text-display-hero">Anand Singh</h1>
</ParallaxText>
```

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | required | Content to parallax |
| `speed` | number | 0.5 | Parallax speed multiplier |
| `className` | string | "" | Additional CSS classes |

#### Implementation Details

```tsx
const { scrollYProgress } = useScroll({
  target: ref,
  offset: ["start end", "end start"]
});

const y = useTransform(scrollYProgress, [0, 1], [0, -50 * speed]);
```

#### Best Practices

```tsx
// ✅ Good - hero heading
<ParallaxText speed={0.3}>
  <h1 className="text-display-hero">Anand Singh</h1>
</ParallaxText>

// ✅ Good - subtle effect
<ParallaxText speed={0.2}>
  <p>Subtle parallax text</p>
</ParallaxText>

// ❌ Bad - too fast (disorienting)
<ParallaxText speed={2}>
  <h1>Too much movement</h1>
</ParallaxText>
```

### 4. SectionHeading Animation

Built-in animation for section headings.

#### Usage

```tsx
import { SectionHeading } from "@/components/ui/SectionHeading";

<SectionHeading 
  number="01" 
  title="Portfolio" 
  subtitle="2022 - 2025"
/>
```

#### Implementation

```tsx
<motion.h2
  className="text-section-heading font-display uppercase"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
>
  {number} //{title}
</motion.h2>
```

## Hover Interactions

### Card Hover

Standard hover animation for cards:

```tsx
<motion.div
  className="rounded-2xl border border-border p-6"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  {/* Card content */}
</motion.div>
```

#### Hover Patterns

```tsx
// Subtle lift (cards)
whileHover={{ scale: 1.02, y: -6 }}
transition={{ duration: 0.2 }}

// Scale only (buttons)
whileHover={{ scale: 1.05 }}
transition={{ duration: 0.2 }}

// Rotate (icons)
whileHover={{ scale: 1.1, rotate: 5 }}
transition={{ duration: 0.3 }}

// Complex (tech tags)
whileHover={{ scale: 1.1, y: -2 }}
transition={{ duration: 0.2 }}
```

### Button Interactions

```tsx
<motion.div 
  whileHover={{ scale: 1.02 }} 
  whileTap={{ scale: 0.98 }}
>
  <Button>Click Me</Button>
</motion.div>
```

### Icon Interactions

```tsx
<motion.a
  className="p-3 rounded-full"
  whileHover={{ scale: 1.1, rotate: 5 }}
  whileTap={{ scale: 0.9 }}
>
  <Icon className="w-5 h-5" />
</motion.a>
```

## Page Entrance Animations

### Hero Section

```tsx
<motion.div 
  className="space-y-8"
  initial={{ opacity: 0, x: -50 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
>
  {/* Hero content */}
</motion.div>
```

### Staggered Elements

```tsx
// Badge
<motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.6 }}
>
  <Badge>Welcome</Badge>
</motion.div>

// Heading
<motion.h1 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.4, duration: 0.6 }}
>
  Title
</motion.h1>

// Description
<motion.p 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.6, duration: 0.6 }}
>
  Description
</motion.p>
```

### Social Icons

```tsx
{socialLinks.map((social, index) => (
  <motion.a
    key={social.label}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.2 + index * 0.1, duration: 0.4 }}
    whileHover={{ scale: 1.1, rotate: 5 }}
    whileTap={{ scale: 0.9 }}
  >
    <social.icon />
  </motion.a>
))}
```

## Animation Timing Reference

### Easing Curves

```typescript
// Smooth (default)
ease: [0.25, 0.1, 0.25, 1]

// Ease out
ease: "easeOut"

// Ease in out
ease: "easeInOut"

// Spring
type: "spring"
stiffness: 100
damping: 10
```

### Duration Guidelines

| Animation Type | Duration | Use Case |
|----------------|----------|----------|
| Micro-interaction | 0.1-0.2s | Hover, tap feedback |
| Element entrance | 0.4-0.6s | Fade in, slide in |
| Section entrance | 0.6-0.8s | Large content blocks |
| Page transition | 0.8-1.0s | Route changes |

### Delay Patterns

```tsx
// Sequential content
delay: 0.2  // First element
delay: 0.4  // Second element
delay: 0.6  // Third element

// Staggered grid
staggerDelay: 0.1  // 2-4 items
staggerDelay: 0.08 // 4-6 items
staggerDelay: 0.05 // 6+ items

// Social icons
delay: 1.2 + index * 0.1
```

## Accessibility

### Reduced Motion Support

All animation components automatically respect `prefers-reduced-motion`:

```tsx
const shouldReduceMotion = useReducedMotion();

const variants: Variants = {
  hidden: { 
    opacity: shouldReduceMotion ? 1 : 0,
    y: shouldReduceMotion ? 0 : distance
  },
  visible: { 
    opacity: 1,
    y: 0,
    transition: {
      duration: shouldReduceMotion ? 0 : duration,
    }
  }
};
```

### CSS Fallback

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

### Testing Reduced Motion

**macOS:**
System Preferences → Accessibility → Display → Reduce motion

**Windows:**
Settings → Ease of Access → Display → Show animations

**Browser DevTools:**
Chrome: Rendering tab → Emulate CSS media feature prefers-reduced-motion

## Performance Optimization

### Will-Change Property

```css
/* Applied to animated elements */
.animate-float,
.animate-glow {
  will-change: transform, box-shadow;
}

/* Remove after animation */
.animate-float:hover,
.animate-glow:hover {
  will-change: auto;
}
```

### GPU Acceleration

```tsx
// ✅ Good - GPU accelerated
transform: "translateY(20px)"
opacity: 0

// ❌ Bad - not GPU accelerated
top: "20px"
marginTop: "20px"
```

### Layout Shift Prevention

```tsx
// Reserve space for animated content
<div className="min-h-[400px]">
  <ScrollFadeIn>
    <Content />
  </ScrollFadeIn>
</div>
```

## Common Animation Patterns

### Section Entrance

```tsx
<section className="min-h-screen flex items-center py-16 px-4">
  <div className="container mx-auto max-w-[1440px]">
    <ScrollFadeIn delay={0.1} className="mb-12">
      <SectionHeading number="01" title="Section" />
    </ScrollFadeIn>
    
    <ScrollFadeIn delay={0.2}>
      <p className="text-body-prose">Content</p>
    </ScrollFadeIn>
  </div>
</section>
```

### Grid with Stagger

```tsx
<StaggeredGrid 
  staggerDelay={0.1} 
  className="grid grid-cols-1 md:grid-cols-2 gap-6"
>
  {items.map((item, index) => (
    <StaggeredGridItem key={index}>
      <motion.div
        whileHover={{ scale: 1.02, y: -6 }}
        transition={{ duration: 0.2 }}
      >
        <Card item={item} />
      </motion.div>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

### Interactive Card

```tsx
<motion.div
  className="rounded-2xl border border-border p-6"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  <h3 className="text-project-title">Title</h3>
  
  <motion.div 
    className="flex flex-wrap gap-2"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2 }}
  >
    {tags.map((tag, i) => (
      <motion.span
        key={i}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: i * 0.05 }}
        whileHover={{ scale: 1.1, y: -2 }}
      >
        {tag}
      </motion.span>
    ))}
  </motion.div>
</motion.div>
```

## Troubleshooting

### Animation Not Triggering

1. Check viewport settings: `viewport={{ once: true }}`
2. Verify element is in viewport
3. Check `viewportMargin` value
4. Ensure parent has proper height

### Animation Too Slow

1. Reduce `duration` value
2. Decrease `staggerDelay` for grids
3. Remove unnecessary delays
4. Simplify animation variants

### Layout Shift Issues

1. Reserve space for animated content
2. Use `min-h-[...]` on containers
3. Avoid animating layout properties
4. Use `transform` instead of `top/left`

### Performance Issues

1. Limit simultaneous animations
2. Use `will-change` sparingly
3. Animate only `transform` and `opacity`
4. Reduce number of animated elements
5. Check for memory leaks in useEffect

## Best Practices Summary

✅ **Do:**
- Use ScrollFadeIn for section entrances
- Use StaggeredGrid for grid layouts
- Keep hover animations subtle (scale: 1.02-1.05)
- Respect reduced motion preferences
- Animate transform and opacity only
- Use consistent timing and easing
- Test on various devices

❌ **Don't:**
- Animate too many elements simultaneously
- Use long durations (>1s)
- Animate layout properties (width, height, margin)
- Ignore accessibility preferences
- Over-animate small UI elements
- Use complex easing curves unnecessarily
- Forget to test on mobile devices

## Resources

- **Framer Motion Docs**: https://www.framer.com/motion/
- **Animation Principles**: https://www.framer.com/motion/animation/
- **Accessibility**: https://www.framer.com/motion/accessibility/
- **Performance**: https://web.dev/animations/
