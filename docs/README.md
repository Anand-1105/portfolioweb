# Portfolio Documentation

Welcome to the portfolio design system documentation. This documentation provides comprehensive guidance for maintaining and extending the portfolio website.

## Documentation Structure

### 📐 [Design System](./DESIGN_SYSTEM.md)
Complete reference for the design system including:
- Typography system and font scales
- Color palette and usage
- Layout system and grid patterns
- Spacing system (base-8 scale)
- Component patterns
- Accessibility guidelines
- Performance optimization
- Browser support

**Use this when:** You need to understand design tokens, implement new components, or reference typography/spacing values.

### 🎨 [Style Guide](./STYLE_GUIDE.md)
Practical guidelines for maintaining consistency:
- Design principles
- Typography usage rules
- Spacing guidelines
- Color usage patterns
- Layout patterns
- Component guidelines
- Responsive design strategies
- Code style conventions
- Testing checklist

**Use this when:** You're building new features, updating existing components, or need practical examples of how to apply the design system.

### ✨ [Animation Guide](./ANIMATION_GUIDE.md)
Complete animation implementation reference:
- Animation components (ScrollFadeIn, StaggeredGrid, ParallaxText)
- Hover interactions
- Page entrance animations
- Timing and easing reference
- Accessibility (reduced motion)
- Performance optimization
- Common patterns
- Troubleshooting

**Use this when:** You need to implement animations, understand animation timing, or troubleshoot animation issues.

## Quick Start

### For New Developers

1. **Read the Design System** to understand the foundational design tokens
2. **Review the Style Guide** for practical implementation patterns
3. **Check the Animation Guide** when implementing interactive elements

### For Designers

1. **Design System** provides all design tokens and specifications
2. **Style Guide** shows how designs are implemented in code
3. Use the Quick Reference sections for common values

### For Maintainers

1. **Style Guide** provides maintenance guidelines
2. **Design System** documents all design tokens
3. **Animation Guide** explains animation patterns

## Key Concepts

### Typography System

Six typography styles with semantic naming:
- `text-display-hero` - Hero headings (40-80px)
- `text-section-heading` - Section titles (40-80px, uppercase)
- `text-project-title` - Card titles (28px)
- `text-body-prose` - Body text (18px)
- `text-meta-label` - Tags/metadata (14px, uppercase)
- `text-button-label` - Button text (16px, uppercase)

### Spacing System

Base-8 spacing scale for consistency:
- `1` = 8px
- `2` = 16px
- `3` = 24px
- `4` = 32px
- `6` = 48px
- `8` = 64px
- `12` = 96px
- `16` = 128px

### Responsive Breakpoints

- `sm: 600px` - Mobile
- `md: 992px` - Tablet
- `lg: 1200px` - Desktop
- `xl: 1440px` - Large desktop

### Animation Components

- **ScrollFadeIn** - Fade-in-up on scroll
- **StaggeredGrid** - Cascading grid animations
- **ParallaxText** - Subtle parallax effect
- **SectionHeading** - Built-in heading animation

## Common Tasks

### Adding a New Section

```tsx
<section id="new-section" className="min-h-screen flex items-center py-16 px-4">
  <div className="container mx-auto max-w-[1440px]">
    <ScrollFadeIn delay={0.1} className="mb-12">
      <SectionHeading number="04" title="New Section" />
    </ScrollFadeIn>
    
    <ScrollFadeIn delay={0.2}>
      <p className="text-body-prose">Content</p>
    </ScrollFadeIn>
  </div>
</section>
```

### Creating a Card Component

```tsx
<motion.div
  className="rounded-2xl border border-border p-6 md:p-8"
  whileHover={{ scale: 1.02, y: -6 }}
  transition={{ duration: 0.2 }}
>
  <h3 className="text-project-title font-heading">Title</h3>
  <p className="text-body-prose font-body text-foreground/80">Description</p>
</motion.div>
```

### Implementing a Grid

```tsx
<StaggeredGrid 
  staggerDelay={0.1} 
  className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
>
  {items.map((item, index) => (
    <StaggeredGridItem key={index}>
      <Card item={item} />
    </StaggeredGridItem>
  ))}
</StaggeredGrid>
```

## Design Tokens Quick Reference

### Typography
```tsx
text-display-hero      // clamp(2.5rem, 8vw, 5rem), 900 weight
text-section-heading   // clamp(2.5rem, 8vw, 5rem), 900 weight, uppercase
text-project-title     // 1.75rem, 700 weight
text-body-prose        // 1.125rem, 400 weight
text-meta-label        // 0.875rem, 500 weight, uppercase
text-button-label      // 1rem, 700 weight, uppercase
```

### Spacing
```tsx
p-6 md:p-8            // Card padding
py-16 px-4            // Section spacing
gap-6 md:gap-8        // Grid gaps
mb-12                 // Section heading margin
```

### Colors
```tsx
text-foreground       // Primary text
text-foreground/80    // Secondary text
text-muted-foreground // Muted text
bg-background         // Main background
bg-card               // Card background
border-border         // Borders
```

### Layout
```tsx
container mx-auto max-w-[1440px]           // Container
grid grid-cols-1 md:grid-cols-2            // 2-column grid
grid sm:grid-cols-2 md:grid-cols-3         // 3-column grid
```

## File Structure

```
docs/
├── README.md              # This file - documentation overview
├── DESIGN_SYSTEM.md       # Complete design system reference
├── STYLE_GUIDE.md         # Practical style guidelines
└── ANIMATION_GUIDE.md     # Animation implementation guide
```

## Contributing

When updating documentation:

1. **Keep it practical** - Include code examples
2. **Maintain consistency** - Follow existing patterns
3. **Update all relevant docs** - Changes may affect multiple files
4. **Test examples** - Ensure code examples work
5. **Update quick references** - Keep reference tables current

## Support

For questions or issues:

1. Check the relevant documentation file
2. Review code examples in the guides
3. Look at existing component implementations
4. Refer to the troubleshooting sections

## Version

Documentation Version: 1.0.0
Last Updated: November 2025
Portfolio Version: 2.0.0 (Redesign)

## Related Resources

- **Tailwind CSS**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/
- **React**: https://react.dev/
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Vite**: https://vitejs.dev/guide/

## License

This documentation is part of the portfolio project and follows the same license as the main project.
