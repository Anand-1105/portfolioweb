# Design Document

## Overview

This design document outlines the technical implementation approach for redesigning Anand Singh's portfolio to match the design system and layout structure of Tamanna Mundhra's portfolio. The implementation will use the existing React TypeScript stack with Tailwind CSS, shadcn/ui components, and Framer Motion animations while introducing the Satoshi font family, specific typography scales, layout grids, and scroll-triggered animations.

## Architecture

### Design System Implementation

The design will be implemented through a systematic approach:

1. **Typography System**: Replace current font system with Satoshi variable font and implement specific typography scales
2. **Layout Grid**: Restructure components to use single-column centered layout with responsive multi-column grids
3. **Spacing System**: Implement base-8 spacing scale throughout all components
4. **Animation System**: Enhance existing Framer Motion animations with scroll-triggered fade-in-up and staggered effects
5. **Component Structure**: Reorganize sections with numbered headings and improved content hierarchy

### Technical Stack Preservation

- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Components**: shadcn/ui components with custom styling overrides
- **Animations**: Framer Motion with enhanced scroll-triggered animations
- **Build Tool**: Vite with existing configuration

## Components and Interfaces

### Typography System

```typescript
// Typography configuration to be added to Tailwind config
const typography = {
  fontFamily: {
    'satoshi': ['Satoshi', 'sans-serif'],
  },
  fontSize: {
    'display-hero': ['clamp(2.5rem, 8vw, 5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
    'section-heading': ['clamp(2.5rem, 8vw, 5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
    'project-title': ['1.75rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
    'body-prose': ['1.125rem', { lineHeight: '1.6' }],
    'meta-label': ['0.875rem', { lineHeight: '1.4', letterSpacing: '0.05em' }],
    'button-label': ['1rem', { lineHeight: '1', letterSpacing: '0.03em' }],
  },
  fontWeight: {
    'display': '900',
    'heading': '700',
    'body': '400',
    'meta': '500',
  }
}
```

### Layout Grid System

```typescript
// Grid configuration for different sections
interface GridConfig {
  container: {
    maxWidth: '1440px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  breakpoints: {
    mobile: '600px',
    tablet: '992px', 
    desktop: '1200px'
  },
  spacing: [8, 16, 24, 32, 48, 64, 96, 128] // Base-8 scale in px
}
```

### Component Structure

#### Header Component
```typescript
interface HeaderProps {
  name: string;
  navigationLinks: NavigationLink[];
  isSticky: boolean;
}

// Sticky header with developer name left, navigation right
// White background with subtle bottom border on scroll
```

#### Section Components
```typescript
interface SectionProps {
  sectionNumber: string; // "01", "02", "03"
  sectionTitle: string; // "Portfolio", "About", "Contact"
  children: React.ReactNode;
  animationDelay?: number;
}

// Numbered section headings: "01 //Portfolio", "02 //About"
// Section-heading typography with uppercase transform
```

#### Project Grid Component
```typescript
interface ProjectGridProps {
  projects: Project[];
  columns: {
    desktop: number; // 2
    tablet: number;  // 2  
    mobile: number;  // 1
  };
}

interface ProjectCard {
  image: string;
  title: string;
  category: string;
  description: string;
  techStack: string[];
  link?: string;
}
```

#### Animation Components
```typescript
interface ScrollAnimationProps {
  children: React.ReactNode;
  animationType: 'fade-in-up' | 'staggered-children';
  delay?: number;
  staggerDelay?: number;
}
```

## Data Models

### Personal Content Structure
```typescript
interface PersonalContent {
  name: string; // "Anand Singh"
  title: string; // "AI Innovator • Developer • Visionary"
  description: string;
  profileImage: string;
  resume: string;
  contact: ContactInfo;
  socialLinks: SocialLink[];
  projects: Project[];
  experience: Experience[];
  skills: Skill[];
}

interface Project {
  id: string;
  name: string;
  description: string;
  techStack: string[];
  category: string;
  image?: string;
  link?: string;
}

interface ContactInfo {
  email: string; // "anand01ts@gmail.com"
  location: string; // "India"
  linkedin: string; // "https://linkedin.com/in/anandsingh1105"
  github: string;
}
```

### Section Configuration
```typescript
interface SectionConfig {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaButtons: CTAButton[];
  };
  portfolio: {
    sectionNumber: "01";
    title: "Portfolio";
    subtitle: "2022 - 2025";
    projects: Project[];
    layout: "two-column-grid";
  };
  about: {
    sectionNumber: "02";
    title: "About";
    content: string;
    highlights: Highlight[];
    layout: "single-column";
  };
  contact: {
    sectionNumber: "03";
    title: "Contact";
    ctaHeading: "Let's Work Together";
    contactMethods: ContactMethod[];
    form: ContactForm;
  };
}
```

## Error Handling

### Font Loading
- Implement font-display: swap for Satoshi font
- Provide fallback to system sans-serif fonts
- Handle font loading states with appropriate fallbacks

### Animation Performance
- Use `will-change` property judiciously for animated elements
- Implement `prefers-reduced-motion` media query support
- Provide fallback static states for animation failures

### Responsive Layout
- Ensure graceful degradation on unsupported viewport sizes
- Handle edge cases for very small or very large screens
- Implement proper touch target sizes for mobile devices

### Image Loading
- Implement lazy loading for project images
- Provide appropriate alt text for accessibility
- Handle image loading errors with placeholder states

## Testing Strategy

### Visual Regression Testing
- Compare typography rendering across different browsers
- Verify responsive grid layouts at all breakpoints
- Test animation performance on various devices

### Accessibility Testing
- Verify proper heading hierarchy with numbered sections
- Test keyboard navigation through all interactive elements
- Ensure sufficient color contrast ratios
- Validate screen reader compatibility

### Performance Testing
- Measure font loading impact on Core Web Vitals
- Test animation performance on lower-end devices
- Verify image optimization and loading strategies
- Monitor bundle size impact of design system changes

### Cross-Browser Testing
- Test Satoshi font rendering across browsers
- Verify CSS Grid and Flexbox layout compatibility
- Test Framer Motion animations on different browsers
- Validate responsive design behavior

## Implementation Phases

### Phase 1: Typography and Font System
- Add Satoshi font family to project
- Update Tailwind configuration with typography scales
- Replace existing typography throughout components

### Phase 2: Layout and Grid System
- Implement container and spacing system
- Update responsive breakpoints
- Restructure component layouts to match reference design

### Phase 3: Component Redesign
- Redesign header with sticky positioning
- Implement numbered section headings
- Update project grid with two-column responsive layout
- Enhance footer with call-to-action styling

### Phase 4: Animation Enhancement
- Implement scroll-triggered fade-in-up animations
- Add staggered animations for grid layouts
- Optimize animation performance and accessibility

### Phase 5: Content Integration and Polish
- Integrate all existing personal content into new design
- Fine-tune spacing and visual hierarchy
- Perform comprehensive testing and optimization