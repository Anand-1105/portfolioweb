# Quick Start Guide

## Overview

This guide helps you quickly get started with maintaining and extending the portfolio design system. Whether you're adding new sections, updating content, or customizing styles, this guide provides the essential information you need.

## Table of Contents

1. [Project Structure](#project-structure)
2. [Adding New Content](#adding-new-content)
3. [Customizing Styles](#customizing-styles)
4. [Common Tasks](#common-tasks)
5. [Troubleshooting](#troubleshooting)

---

## Project Structure

```
portfolio/
├── src/
│   ├── components/
│   │   ├── animations/          # Animation components
│   │   │   ├── ScrollFadeIn.tsx
│   │   │   ├── StaggeredGrid.tsx
│   │   │   └── ParallaxText.tsx
│   │   ├── ui/                  # UI components
│   │   │   ├── Section.tsx
│   │   │   ├── Grid.tsx
│   │   │   ├── SectionHeading.tsx
│   │   │   └── button.tsx
│   │   ├── HeroSection.tsx      # Main sections
│   │   ├── ProjectsSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── index.css                # Global styles & design tokens
│   ├── App.tsx                  # Main app component
│   └── main.tsx                 # Entry point
├── tailwind.config.ts           # Tailwind configuration
├── package.json
└── README.md
```

### Key Files

- **`src/index.css`** - Design system tokens (colors, typography, spacing)
- **`tailwind.config.ts`** - Tailwind configuration (breakpoints, spacing, fonts)
- **`src/components/ui/`** - Reusable UI components
- **`src/components/animations/`** - Animation components

---

## Adding New Content

### Adding a New Project

**File:** `src/components/ProjectsSection.tsx`

1. Add project to the `projects` array:

```typescript
const projects: Project[] = [
  // ... existing projects
  {
    name: "Your New Project",
    description: "Brief description of your project",
    techStack: ["React", "TypeScript", "Tailwind"],
  },
];
```

2. The project will automatically appear in the grid with animations.

### Adding a New Section

1. Create a new section component:

```tsx
// src/components/NewSection.tsx
import Section from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui';
import { ScrollFadeIn } from '@/components/animations/ScrollFadeIn';

const NewSection = () => {
  return (
    <Section id="new-section" spacing="lg">
      <ScrollFadeIn delay={0.1}>
        <SectionHeading number="04" title="New Section" />
      </ScrollFadeIn>
      
      <ScrollFadeIn delay={0.3}>
        <div className="space-y-6">
          <p className="text-body-prose">Your content here...</p>
        </div>
      </ScrollFadeIn>
    </Section>
  );
};

export default NewSection;
```

2. Add to `App.tsx`:

```tsx
import NewSection from '@/components/NewSection';

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <NewSection />  {/* Add here */}
      <ContactSection />
      <Footer />
    </>
  );
}
```

3. Add navigation link in `Navbar.tsx`:

```typescript
const navItems = [
  // ... existing items
  { id: "new-section", label: "New Section" },
];
```

### Updating Personal Information

**Hero Section** - `src/components/HeroSection.tsx`:
```tsx
<h1 className="text-display-hero">Your Name</h1>
<p className="text-project-title">Your Title</p>
<p className="text-body-prose">Your description...</p>
```

**Contact Information** - `src/components/ContactSection.tsx`:
```tsx
const contactInfo = {
  email: "your.email@example.com",
  location: "Your Location",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
};
```

---

## Customizing Styles

### Changing Colors

**File:** `src/index.css`

Update CSS variables in the `:root` selector:

```css
:root {
  --background: 0 0% 4%;        /* Dark background */
  --foreground: 0 0% 100%;      /* White text */
  --primary: 0 0% 100%;         /* Primary color */
  --border: 0 0% 25% / 0.3;     /* Border color */
  /* ... other colors */
}
```

**Color Format:** HSL (Hue Saturation Lightness)
- Example: `0 0% 100%` = white
- Example: `0 0% 0%` = black
- Example: `220 40% 50%` = blue

### Changing Typography

**Font Sizes** - `tailwind.config.ts`:

```typescript
fontSize: {
  'display-hero': ['clamp(2.5rem, 8vw, 5rem)', { lineHeight: '1.1' }],
  'section-heading': ['clamp(2.5rem, 8vw, 5rem)', { lineHeight: '1.1' }],
  'project-title': ['1.75rem', { lineHeight: '1.2' }],
  'body-prose': ['1.125rem', { lineHeight: '1.6' }],
  // Adjust these values
}
```

**Font Weights** - `tailwind.config.ts`:

```typescript
fontWeight: {
  'display': '900',
  'heading': '700',
  'body': '400',
  'meta': '500',
}
```

### Changing Spacing

**Base-8 Scale** - `tailwind.config.ts`:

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

### Changing Breakpoints

**File:** `tailwind.config.ts`

```typescript
screens: {
  "sm": "600px",   // Mobile
  "md": "992px",   // Tablet
  "lg": "1200px",  // Desktop
  "xl": "1440px",  // Large desktop
}
```

---

## Common Tasks

### Task 1: Add a New Project

1. Open `src/components/ProjectsSection.tsx`
2. Add to `projects` array:
```typescript
{
  name: "Project Name",
  description: "Project description",
  techStack: ["Tech1", "Tech2", "Tech3"],
}
```
3. Save - changes appear automatically

### Task 2: Update Hero Section Text

1. Open `src/components/HeroSection.tsx`
2. Update text content:
```tsx
<h1 className="text-display-hero">Your Name</h1>
<p className="text-project-title">Your Title</p>
<p className="text-body-prose">Your bio...</p>
```
3. Save

### Task 3: Change Section Heading

1. Find the section component (e.g., `ProjectsSection.tsx`)
2. Update `SectionHeading`:
```tsx
<SectionHeading 
  number="01" 
  title="New Title" 
  subtitle="Optional subtitle"
/>
```
3. Save

### Task 4: Adjust Animation Timing

1. Find the `ScrollFadeIn` or `StaggeredGrid` component
2. Adjust props:
```tsx
<ScrollFadeIn 
  delay={0.3}      // Increase delay
  duration={0.8}   // Longer animation
  distance={60}    // More movement
>
  {/* Content */}
</ScrollFadeIn>
```
3. Save and test

### Task 5: Add Social Media Link

1. Open `src/components/HeroSection.tsx`
2. Add to `socialLinks` array:
```typescript
const socialLinks = [
  // ... existing links
  { 
    icon: Twitter, 
    href: "https://twitter.com/yourhandle", 
    label: "Twitter" 
  },
];
```
3. Import icon: `import { Twitter } from "lucide-react";`
4. Save

### Task 6: Change Grid Layout

1. Find the grid component
2. Update `columns` prop:
```tsx
<Grid 
  columns={{ 
    mobile: 1,    // 1 column on mobile
    tablet: 2,    // 2 columns on tablet
    desktop: 3    // 3 columns on desktop
  }} 
  gap="lg"
>
  {/* Items */}
</Grid>
```
3. Save

### Task 7: Update Contact Information

1. Open `src/components/ContactSection.tsx`
2. Update contact details:
```tsx
<a href="mailto:newemail@example.com">newemail@example.com</a>
```
3. Update social links
4. Save

### Task 8: Customize Card Hover Effect

1. Find the card component
2. Update `whileHover` prop:
```tsx
<motion.div
  whileHover={{ 
    scale: 1.05,    // More scale
    y: -10          // More lift
  }}
  transition={{ duration: 0.3 }}
>
  {/* Card content */}
</motion.div>
```
3. Save and test

---

## Troubleshooting

### Issue: Changes Not Appearing

**Solution:**
1. Check if dev server is running: `npm run dev`
2. Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
3. Clear browser cache
4. Restart dev server

### Issue: Animations Not Working

**Solution:**
1. Check browser console for errors
2. Verify Framer Motion is installed: `npm list framer-motion`
3. Check if `prefers-reduced-motion` is enabled in OS settings
4. Verify animation component imports are correct

### Issue: Styles Not Applying

**Solution:**
1. Check Tailwind class names are correct
2. Verify custom classes are defined in `index.css`
3. Check if Tailwind config is correct
4. Run: `npm run build` to rebuild styles

### Issue: Fonts Not Loading

**Solution:**
1. Check internet connection (fonts load from CDN)
2. Verify font import in `index.css`:
```css
@import url('https://api.fontshare.com/v2/css?f[]=satoshi@300,400,500,600,700,800,900&display=swap');
```
3. Check browser console for font loading errors
4. Clear browser cache

### Issue: Grid Not Responsive

**Solution:**
1. Check breakpoint values in `tailwind.config.ts`
2. Verify `columns` prop in Grid component
3. Test at actual breakpoint widths (600px, 992px, 1200px)
4. Check browser dev tools responsive mode

### Issue: Section Not Scrolling Smoothly

**Solution:**
1. Check `scrollToSection` function in `Navbar.tsx`
2. Verify section `id` matches navigation link
3. Check for CSS conflicts with `scroll-behavior`
4. Adjust offset value in scroll function

---

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint

# Format code
npm run format
```

---

## File Locations Quick Reference

| What to Update | File Location |
|----------------|---------------|
| Projects | `src/components/ProjectsSection.tsx` |
| Personal info | `src/components/HeroSection.tsx` |
| Contact details | `src/components/ContactSection.tsx` |
| Navigation links | `src/components/Navbar.tsx` |
| Colors | `src/index.css` (`:root` section) |
| Typography | `tailwind.config.ts` + `src/index.css` |
| Spacing | `tailwind.config.ts` |
| Breakpoints | `tailwind.config.ts` |
| Animation timing | Component files (adjust props) |

---

## Design System Quick Reference

### Typography Classes

```tsx
<h1 className="text-display-hero font-display">Hero Heading</h1>
<h2 className="text-section-heading font-display uppercase">Section</h2>
<h3 className="text-project-title font-heading">Project Title</h3>
<p className="text-body-prose font-body">Body text</p>
<span className="text-meta-label font-meta uppercase">Tag</span>
<button className="text-button-label font-heading uppercase">Button</button>
```

### Spacing Classes

```tsx
<div className="space-y-8">     {/* 64px vertical spacing */}
<div className="p-6">           {/* 48px padding */}
<div className="gap-4">         {/* 32px gap */}
<div className="mt-12 mb-16">  {/* 96px top, 128px bottom */}
```

### Responsive Classes

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
  {/* 1 column mobile, 2 tablet, 3 desktop */}
</div>

<div className="text-sm md:text-base lg:text-lg">
  {/* Responsive text size */}
</div>

<div className="p-4 md:p-6 lg:p-8">
  {/* Responsive padding */}
</div>
```

### Animation Components

```tsx
// Fade in on scroll
<ScrollFadeIn delay={0.2}>
  <Content />
</ScrollFadeIn>

// Staggered grid
<StaggeredGrid staggerDelay={0.1}>
  {items.map(item => (
    <StaggeredGridItem key={item.id}>
      <Card />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>

// Parallax text
<ParallaxText speed={0.3}>
  <h1>Heading</h1>
</ParallaxText>

// Hover effect
<motion.div whileHover={{ scale: 1.02, y: -6 }}>
  <Card />
</motion.div>
```

---

## Best Practices

### ✅ Do

- Use semantic typography classes (`text-display-hero`, `text-body-prose`)
- Follow base-8 spacing scale (`p-4`, `gap-6`, `space-y-8`)
- Use responsive breakpoints (`sm:`, `md:`, `lg:`)
- Wrap content in `ScrollFadeIn` for animations
- Use `StaggeredGrid` for grid layouts
- Keep animation delays between 0.1s - 0.4s
- Test on mobile, tablet, and desktop

### ❌ Don't

- Use arbitrary values (`text-[37px]`, `p-[23px]`)
- Mix spacing systems (stick to base-8)
- Skip responsive classes (always consider mobile)
- Animate too many elements at once
- Use long animation durations (>1s)
- Forget to test accessibility (reduced motion)
- Hardcode colors (use CSS variables)

---

## Getting Help

### Documentation

- **Design System:** `.kiro/specs/portfolio-redesign/DESIGN_SYSTEM.md`
- **Animation Guide:** `.kiro/specs/portfolio-redesign/ANIMATION_GUIDE.md`
- **Component Guide:** `.kiro/specs/portfolio-redesign/COMPONENT_GUIDE.md`

### External Resources

- **Tailwind CSS:** https://tailwindcss.com/docs
- **Framer Motion:** https://www.framer.com/motion/
- **React:** https://react.dev/
- **TypeScript:** https://www.typescriptlang.org/docs/

### Common Questions

**Q: How do I add a new page?**
A: This is a single-page portfolio. Add new sections instead of pages.

**Q: Can I change the font?**
A: Yes, update the font import in `index.css` and font family in `tailwind.config.ts`.

**Q: How do I deploy?**
A: Run `npm run build`, then deploy the `dist` folder to your hosting service.

**Q: Can I use a different color scheme?**
A: Yes, update CSS variables in `src/index.css` under `:root`.

**Q: How do I disable animations?**
A: Animations automatically disable when `prefers-reduced-motion` is enabled in OS settings.

---

## Next Steps

1. **Customize Content:** Update personal information, projects, and contact details
2. **Adjust Styles:** Modify colors, typography, and spacing to match your brand
3. **Add Sections:** Create new sections for additional content
4. **Test Thoroughly:** Check responsive behavior and animations
5. **Deploy:** Build and deploy to your hosting service

---

*Last Updated: November 17, 2025*
*Version: 1.0.0*
