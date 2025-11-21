# Accessibility Guide

This document outlines the accessibility features implemented in the portfolio website and provides guidance for testing with screen readers.

## Overview

The portfolio website has been designed with accessibility in mind, following WCAG 2.1 Level AA guidelines. Key features include:

- **Reduced Motion Support**: Respects user's `prefers-reduced-motion` preference
- **Keyboard Navigation**: Full keyboard accessibility for all interactive elements
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators and logical tab order

## Reduced Motion Support

### Implementation

The website detects the user's motion preference using the `prefers-reduced-motion` media query:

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

### Components with Reduced Motion Support

1. **AnimatedLayout**: Disables smooth scrolling and GSAP animations
2. **ScrollReveal**: Skips scroll-triggered animations
3. **ParallaxLayer**: Disables parallax effects
4. **TiltCard**: Disables 3D tilt effects
5. **MagneticButton**: Disables magnetic cursor-following
6. **Navbar**: Removes animation transitions
7. **TextReveal**: Displays text immediately without animation

### Testing Reduced Motion

**Windows:**
- Settings > Accessibility > Visual effects > Animation effects (toggle off)

**macOS:**
- System Preferences > Accessibility > Display > Reduce motion (check)

**Linux:**
- Varies by distribution, typically in accessibility settings

## Keyboard Navigation

### Skip Links

A "Skip to main content" link is provided at the top of the page, visible when focused:
- Press `Tab` on page load to reveal the skip link
- Press `Enter` to skip to main content

### Navigation

- `Tab`: Move forward through interactive elements
- `Shift + Tab`: Move backward through interactive elements
- `Enter` or `Space`: Activate buttons and links
- Navigation items are keyboard accessible with proper focus states

### Focus Indicators

All interactive elements have visible focus indicators:
- 2px solid outline with offset
- High contrast for visibility
- Consistent across all components

### Tab Order

The tab order follows a logical flow:
1. Skip link
2. Navigation menu items
3. Main content sections
4. Interactive elements within sections
5. Footer links

## Screen Reader Support

### Semantic HTML

The website uses proper semantic HTML elements:
- `<nav>` for navigation
- `<main>` for main content
- `<section>` for content sections
- `<article>` for independent content
- `<button>` for interactive buttons
- `<a>` for links

### ARIA Labels

Proper ARIA labels are provided throughout:

**Navigation:**
```html
<button aria-label="Navigate to About section" aria-current="page">
  About
</button>
```

**Mobile Menu:**
```html
<button 
  aria-label="Open menu" 
  aria-expanded="false" 
  aria-controls="mobile-menu"
>
  Menu
</button>
```

**Social Links:**
```html
<a href="..." aria-label="Visit my LinkedIn profile">
  <LinkedInIcon />
</a>
```

**Form Inputs:**
```html
<label for="name">Name</label>
<input id="name" type="text" />
```

**Stats Counters:**
```html
<div role="group" aria-label="5+ Years Experience">
  <div aria-hidden="true">5+</div>
  <div>Years Experience</div>
</div>
```

### Landmarks

ARIA landmarks help screen reader users navigate:
- `role="navigation"` for navigation areas
- `role="main"` for main content (implicit with `<main>`)
- `role="contentinfo"` for footer (implicit with `<footer>`)

### Image Alt Text

All images have descriptive alt text:
```html
<img 
  src="profile.jpg" 
  alt="Anand Singh - Developer and AI Innovator" 
/>
```

## Testing with Screen Readers

### NVDA (Windows - Free)

1. **Download**: https://www.nvaccess.org/download/
2. **Install and launch NVDA**
3. **Basic commands:**
   - `Insert + Down Arrow`: Read from current position
   - `Insert + Space`: Toggle browse/focus mode
   - `H`: Navigate by headings
   - `B`: Navigate by buttons
   - `K`: Navigate by links
   - `F`: Navigate by form fields

### JAWS (Windows - Commercial)

1. **Download**: https://www.freedomscientific.com/products/software/jaws/
2. **Install and launch JAWS**
3. **Basic commands:**
   - `Insert + Down Arrow`: Say all
   - `H`: Next heading
   - `Shift + H`: Previous heading
   - `B`: Next button
   - `K`: Next link
   - `F`: Next form field

### VoiceOver (macOS - Built-in)

1. **Enable**: System Preferences > Accessibility > VoiceOver
2. **Activate**: `Cmd + F5`
3. **Basic commands:**
   - `VO + A`: Read from current position
   - `VO + Right Arrow`: Next item
   - `VO + Left Arrow`: Previous item
   - `VO + U`: Open rotor (navigation menu)
   - `VO + H`: Next heading
   - `VO + Space`: Activate item

### Testing Checklist

- [ ] All interactive elements are reachable via keyboard
- [ ] Focus indicators are visible on all interactive elements
- [ ] Skip link works and is visible when focused
- [ ] Navigation menu items are announced correctly
- [ ] Section headings are announced in logical order
- [ ] Form labels are associated with inputs
- [ ] Error messages are announced
- [ ] Images have descriptive alt text
- [ ] Buttons have descriptive labels
- [ ] Links have descriptive text or aria-labels
- [ ] Dynamic content changes are announced
- [ ] Loading states are announced
- [ ] Success/error messages are announced

## Common Issues and Solutions

### Issue: Animations interfere with screen readers
**Solution**: Animations are disabled when `prefers-reduced-motion` is enabled

### Issue: Focus not visible on custom components
**Solution**: All custom components include `:focus-visible` styles

### Issue: Dynamic content not announced
**Solution**: Use ARIA live regions for dynamic updates:
```html
<div role="status" aria-live="polite">
  Loading...
</div>
```

### Issue: Icon-only buttons not descriptive
**Solution**: Add `aria-label` to icon-only buttons:
```html
<button aria-label="Close menu">
  <XIcon />
</button>
```

## Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [WebAIM Screen Reader Testing](https://webaim.org/articles/screenreader_testing/)
- [A11y Project Checklist](https://www.a11yproject.com/checklist/)

## Continuous Improvement

Accessibility is an ongoing process. Regular testing with:
- Automated tools (axe, Lighthouse)
- Manual keyboard testing
- Screen reader testing
- User feedback from people with disabilities

helps ensure the website remains accessible to all users.
