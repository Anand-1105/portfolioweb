# Component Usage Guide

## Overview

This guide provides detailed documentation on how to use the custom components built for the portfolio design system. Each component includes props, usage examples, and best practices.

## Table of Contents

1. [Layout Components](#layout-components)
2. [Typography Components](#typography-components)
3. [Animation Components](#animation-components)
4. [UI Components](#ui-components)
5. [Section Components](#section-components)
6. [Best Practices](#best-practices)

---

## Layout Components

### Section

**Purpose:** Wrapper component for main page sections with consistent spacing and layout.

**Location:** `src/components/ui/Section.tsx`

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

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Section content |
| `className` | string | - | Additional CSS classes |
| `spacing` | 'sm' \| 'md' \| 'lg' \| 'xl' | 'lg' | Vertical padding (48px, 64px, 80px, 96px) |
| `containerSize` | 'sm' \| 'md' \| 'lg' \| 'xl' \| 'full' | 'lg' | Max container width |
| `id` | string | - | Section ID for navigation anchors |

**Usage Example:**
```tsx
import Section from '@/components/ui/Section';

<Section id="about" spacing="lg" containerSize="lg">
  <div className="space-y-8">
    <SectionHeading number="02" title="About" />
    <p className="text-body-prose">About content...</p>
  </div>
</Section>
```

**Features:**
- Automatic centering with max-width container
- Consistent vertical spacing using base-8 scale
- Min-height of 100vh for full-screen sections
- Horizontal padding of 1.5rem (24px)
- Flexbox centering for content

**When to Use:**
- Main page sections (About, Portfolio, Contact)
- Any full-width section that needs consistent spacing
- Sections that should be full viewport height

---

### Grid

**Purpose:** Responsive grid layout with configurable columns per breakpoint.

**Location:** `src/components/ui/Grid.tsx`

**Props:**
```typescript
interface GridProps {
  children: React.ReactNode;
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  gap?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
```

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Grid items |
| `columns.mobile` | number | 1 | Columns at mobile breakpoint (<600px) |
| `columns.tablet` | number | 2 | Columns at tablet breakpoint (992px+) |
| `columns.desktop` | number | 2 | Columns at desktop breakpoint (1200px+) |
| `gap` | 'sm' \| 'md' \| 'lg' \| 'xl' | 'md' | Gap between items (16px, 24px, 32px, 48px) |
| `className` | string | - | Additional CSS classes |

**Usage Example:**
```tsx
import Grid from '@/components/ui/Grid';

<Grid 
  columns={{ mobile: 1, tablet: 2, desktop: 3 }}
  gap="lg"
  className="mt-8"
>
  {items.map(item => (
    <div key={item.id} className="p-6 border rounded-2xl">
      {item.content}
    </div>
  ))}
</Grid>
```

**Common Patterns:**

**Two-column desktop, single-column mobile:**
```tsx
<Grid columns={{ mobile: 1, desktop: 2 }} gap="md">
  {/* Items */}
</Grid>
```

**Three-column desktop, two-column tablet, single-column mobile:**
```tsx
<Grid 
  columns={{ mobile: 1, tablet: 2, desktop: 3 }} 
  gap="lg"
>
  {/* Items */}
</Grid>
```

**When to Use:**
- Project grids
- Feature lists
- Card layouts
- Any content that needs responsive columns

---

## Typography Components

### SectionHeading

**Purpose:** Numbered section headings with consistent styling and animations.

**Location:** `src/components/ui/SectionHeading.tsx`

**Props:**
```typescript
interface SectionHeadingProps {
  number: string;
  title: string;
  className?: string;
  subtitle?: string;
}
```

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `number` | string | Required | Section number (e.g., "01", "02") |
| `title` | string | Required | Section title (e.g., "Portfolio") |
| `className` | string | - | Additional CSS classes |
| `subtitle` | string | - | Optional subtitle below heading |

**Usage Example:**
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
- Built-in scroll-triggered fade-in animation
- Consistent typography (text-section-heading)
- Optional subtitle with meta-label styling
- Staggered animation (heading first, then subtitle)

**Styling:**
- Heading: `text-section-heading font-display uppercase`
- Subtitle: `text-meta-label font-meta uppercase text-muted-foreground`

**When to Use:**
- Main section headings
- Any section that needs numbered organization
- Portfolio sections, About, Contact, etc.

---

## Animation Components

### ScrollFadeIn

**Purpose:** Fade-in-up animation triggered when element enters viewport.

**Location:** `src/components/animations/ScrollFadeIn.tsx`

**Props:**
```typescript
interface ScrollFadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  distance?: number;
  viewportMargin?: string;
  className?: string;
}
```

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Content to animate |
| `delay` | number | 0 | Delay before animation starts (seconds) |
| `duration` | number | 0.6 | Animation duration (seconds) |
| `distance` | number | 40 | Distance to move from (pixels) |
| `viewportMargin` | string | "-100px" | Viewport margin for trigger |
| `className` | string | - | Additional CSS classes |

**Usage Example:**
```tsx
import { ScrollFadeIn } from '@/components/animations/ScrollFadeIn';

<ScrollFadeIn delay={0.2} duration={0.8}>
  <div className="space-y-4">
    <h3 className="text-project-title">Title</h3>
    <p className="text-body-prose">Description...</p>
  </div>
</ScrollFadeIn>
```

**Sequential Content:**
```tsx
<ScrollFadeIn delay={0}>
  <h2>First element</h2>
</ScrollFadeIn>

<ScrollFadeIn delay={0.2}>
  <p>Second element</p>
</ScrollFadeIn>

<ScrollFadeIn delay={0.4}>
  <Button>Third element</Button>
</ScrollFadeIn>
```

**Features:**
- Triggers when element enters viewport
- Animates only once (viewport: { once: true })
- Respects `prefers-reduced-motion`
- Smooth easing curve
- Configurable trigger point via viewportMargin

**When to Use:**
- Section content blocks
- Individual elements that should animate independently
- Sequential content reveals
- Hero section elements

---

### StaggeredGrid

**Purpose:** Cascading animations for grid layouts.

**Location:** `src/components/animations/StaggeredGrid.tsx`

**Components:**
- `StaggeredGrid` - Container
- `StaggeredGridItem` - Individual items

**StaggeredGrid Props:**
```typescript
interface StaggeredGridProps {
  children: ReactNode;
  staggerDelay?: number;
  duration?: number;
  distance?: number;
  viewportMargin?: string;
  className?: string;
}
```

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Grid items (StaggeredGridItem) |
| `staggerDelay` | number | 0.1 | Delay between each child (seconds) |
| `duration` | number | 0.6 | Duration of each animation (seconds) |
| `distance` | number | 30 | Distance to move from (pixels) |
| `viewportMargin` | string | "-50px" | Viewport margin for trigger |
| `className` | string | - | Additional CSS classes |

**StaggeredGridItem Props:**
```typescript
interface StaggeredGridItemProps {
  children: ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
}
```

**Usage Example:**
```tsx
import { StaggeredGrid, StaggeredGridItem } from '@/components/animations/StaggeredGrid';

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
```

**With Custom Timing:**
```tsx
<StaggeredGrid 
  staggerDelay={0.08} 
  duration={0.5}
  distance={40}
>
  {items.map(item => (
    <StaggeredGridItem key={item.id}>
      <Card>{item.content}</Card>
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

**Features:**
- Sequential animation of grid items
- Configurable stagger timing
- Respects `prefers-reduced-motion`
- Works with any grid layout
- Smooth cascading effect

**Stagger Delay Guidelines:**
- 2-4 items: 0.1s
- 5-8 items: 0.08s
- 9+ items: 0.05s

**When to Use:**
- Project grids
- Card layouts
- Feature lists
- Any grid where sequential animation enhances UX

---

### ParallaxText

**Purpose:** Subtle parallax scrolling effect for text elements.

**Location:** `src/components/animations/ParallaxText.tsx`

**Props:**
```typescript
interface ParallaxTextProps {
  children: ReactNode;
  speed?: number;
}
```

**Prop Details:**

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `children` | ReactNode | Required | Text content to parallax |
| `speed` | number | 0.3 | Parallax speed multiplier |

**Usage Example:**
```tsx
import { ParallaxText } from '@/components/animations/ParallaxText';

<ParallaxText speed={0.3}>
  <h1 className="text-display-hero">Anand Singh</h1>
</ParallaxText>
```

**Speed Guidelines:**
- 0.1 - 0.3: Subtle effect (recommended)
- 0.4 - 0.6: Moderate effect
- 0.7+: Strong effect (use sparingly)

**When to Use:**
- Hero section headings
- Large display text
- Elements that benefit from depth perception
- Main page titles

---

## UI Components

### Navbar

**Purpose:** Sticky header navigation with smooth scrolling.

**Location:** `src/components/Navbar.tsx`

**Features:**
- Sticky positioning at top of page
- Developer name on left
- Navigation links on right
- Active section highlighting
- Smooth scroll to sections
- White background with border
- Responsive (mobile menu hidden on small screens)

**Structure:**
```tsx
<nav className="sticky top-0 z-50 bg-white border-b">
  <div className="container mx-auto px-4 py-4">
    <div className="flex items-center justify-between">
      {/* Name */}
      <div className="font-heading">Anand Singh</div>
      
      {/* Navigation */}
      <div className="hidden md:flex gap-2">
        {navItems.map(item => (
          <button onClick={() => scrollToSection(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
      
      {/* Contact button */}
      <a href="mailto:...">Contact</a>
    </div>
  </div>
</nav>
```

**Customization:**
- Update `navItems` array to add/remove links
- Modify `scrollToSection` for custom scroll behavior
- Adjust offset for sticky header height

---

### Project Card

**Purpose:** Standardized card for displaying projects.

**Pattern:**
```tsx
<motion.div
  className="rounded-2xl border border-border h-full"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  {/* Image area - 16:10 aspect ratio */}
  <div className="aspect-[16/10] bg-gradient-card">
    <div className="flex items-center justify-center h-full">
      <Code2 className="w-12 h-12" />
    </div>
  </div>
  
  {/* Content */}
  <div className="p-6 md:p-8 space-y-4">
    {/* Title */}
    <h3 className="text-project-title font-heading">
      {project.name}
    </h3>
    
    {/* Description */}
    <p className="text-body-prose font-body text-foreground/80">
      {project.description}
    </p>
    
    {/* Tech stack */}
    <div className="flex flex-wrap gap-2">
      {project.techStack.map((tech, i) => (
        <motion.span
          key={i}
          className="text-meta-label font-meta uppercase px-3 py-1.5 rounded-full border"
          whileHover={{ scale: 1.1, y: -2 }}
        >
          {tech}
        </motion.span>
      ))}
    </div>
  </div>
</motion.div>
```

**Features:**
- Large image area (16:10 aspect ratio)
- Project title with text-project-title
- Description with text-body-prose
- Tech stack tags with text-meta-label
- Hover animation (scale + lift)
- Responsive padding

**Customization:**
- Replace icon with actual project image
- Add links to project details
- Customize hover effects
- Add additional metadata

---

## Section Components

### HeroSection

**Purpose:** Main landing section with introduction.

**Location:** `src/components/HeroSection.tsx`

**Structure:**
```tsx
<section id="home" className="min-h-screen flex items-center">
  <div className="container mx-auto grid lg:grid-cols-2 gap-12">
    {/* Left column - Text content */}
    <div className="space-y-8">
      <Badge>Welcome</Badge>
      <ParallaxText>
        <h1 className="text-display-hero">Anand Singh</h1>
      </ParallaxText>
      <p className="text-project-title">Subtitle</p>
      <p className="text-body-prose">Description</p>
      <div className="flex gap-4">
        <Button>View Resume</Button>
        <Button>Contact Me</Button>
      </div>
      <div className="flex gap-4">
        {/* Social links */}
      </div>
    </div>
    
    {/* Right column - Profile image */}
    <div className="flex items-center justify-center">
      <img src={profileImage} alt="..." />
    </div>
  </div>
</section>
```

**Animation Sequence:**
1. Badge (0.2s delay)
2. Heading (0s, with parallax)
3. Subtitle (0.4s delay)
4. Description (0.6s delay)
5. Buttons (0.8s delay)
6. Social icons (1.0s+ staggered)

---

### ProjectsSection

**Purpose:** Display portfolio projects in grid layout.

**Location:** `src/components/ProjectsSection.tsx`

**Structure:**
```tsx
<section id="portfolio" className="min-h-screen flex items-center py-16">
  <div className="container mx-auto max-w-[1440px]">
    <ScrollFadeIn delay={0.1}>
      <SectionHeading number="01" title="Portfolio" subtitle="2022 - 2025" />
    </ScrollFadeIn>
    
    <StaggeredGrid 
      staggerDelay={0.1}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
    >
      {projects.map((project, index) => (
        <StaggeredGridItem key={index}>
          <ProjectCard project={project} />
        </StaggeredGridItem>
      ))}
    </StaggeredGrid>
  </div>
</section>
```

**Features:**
- Numbered section heading
- Two-column responsive grid
- Staggered card animations
- Consistent spacing

---

## Best Practices

### Component Composition

**Good - Composable:**
```tsx
<Section id="about" spacing="lg">
  <ScrollFadeIn delay={0.1}>
    <SectionHeading number="02" title="About" />
  </ScrollFadeIn>
  
  <ScrollFadeIn delay={0.3}>
    <p className="text-body-prose">Content...</p>
  </ScrollFadeIn>
</Section>
```

**Avoid - Tightly coupled:**
```tsx
<AboutSection>
  {/* Everything hardcoded inside */}
</AboutSection>
```

### Animation Timing

**Good - Sequential:**
```tsx
<ScrollFadeIn delay={0}>
  <Heading />
</ScrollFadeIn>

<ScrollFadeIn delay={0.2}>
  <Content />
</ScrollFadeIn>

<ScrollFadeIn delay={0.4}>
  <Button />
</ScrollFadeIn>
```

**Avoid - All at once:**
```tsx
<ScrollFadeIn delay={0}>
  <Heading />
  <Content />
  <Button />
</ScrollFadeIn>
```

### Grid Layouts

**Good - Responsive:**
```tsx
<Grid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
  {items.map(item => <Card key={item.id} />)}
</Grid>
```

**Avoid - Fixed columns:**
```tsx
<div className="grid grid-cols-3">
  {/* Breaks on mobile */}
</div>
```

### Typography

**Good - Semantic classes:**
```tsx
<h1 className="text-display-hero font-display">Title</h1>
<h2 className="text-section-heading font-display uppercase">Section</h2>
<h3 className="text-project-title font-heading">Subtitle</h3>
<p className="text-body-prose font-body">Content</p>
```

**Avoid - Arbitrary sizes:**
```tsx
<h1 className="text-6xl font-black">Title</h1>
<p className="text-lg">Content</p>
```

### Spacing

**Good - Base-8 scale:**
```tsx
<div className="space-y-8 p-6 gap-4">
  {/* 64px, 48px, 32px */}
</div>
```

**Avoid - Arbitrary values:**
```tsx
<div className="space-y-[37px] p-[23px]">
  {/* Inconsistent */}
</div>
```

---

## Common Patterns

### Full Section with Heading and Grid

```tsx
<Section id="projects" spacing="lg">
  <ScrollFadeIn delay={0.1}>
    <SectionHeading number="01" title="Projects" />
  </ScrollFadeIn>
  
  <StaggeredGrid 
    staggerDelay={0.1}
    className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12"
  >
    {projects.map(project => (
      <StaggeredGridItem key={project.id}>
        <ProjectCard project={project} />
      </StaggeredGridItem>
    ))}
  </StaggeredGrid>
</Section>
```

### Content Block with Sequential Animation

```tsx
<div className="space-y-6">
  <ScrollFadeIn delay={0}>
    <h3 className="text-project-title">Title</h3>
  </ScrollFadeIn>
  
  <ScrollFadeIn delay={0.2}>
    <p className="text-body-prose">Paragraph 1</p>
  </ScrollFadeIn>
  
  <ScrollFadeIn delay={0.4}>
    <p className="text-body-prose">Paragraph 2</p>
  </ScrollFadeIn>
</div>
```

### Interactive Card

```tsx
<motion.div
  className="p-6 rounded-2xl border border-border"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  <h3 className="text-project-title mb-3">Card Title</h3>
  <p className="text-body-prose">Card content...</p>
</motion.div>
```

---

## Troubleshooting

### Animations Not Triggering

**Issue:** ScrollFadeIn not animating

**Solutions:**
1. Check if element is in viewport
2. Adjust `viewportMargin` prop
3. Verify `once: true` hasn't already triggered
4. Check for `prefers-reduced-motion` setting

### Grid Not Responsive

**Issue:** Grid not collapsing on mobile

**Solutions:**
1. Verify breakpoint configuration
2. Check `columns` prop values
3. Ensure Tailwind classes are correct
4. Test at actual breakpoint widths

### Typography Not Applying

**Issue:** Custom typography classes not working

**Solutions:**
1. Verify class names match `index.css`
2. Check Tailwind config for font family
3. Ensure fonts are loaded
4. Clear browser cache

---

*Last Updated: November 17, 2025*
*Version: 1.0.0*
