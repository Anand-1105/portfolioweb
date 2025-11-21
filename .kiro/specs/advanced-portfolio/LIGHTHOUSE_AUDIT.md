# Lighthouse Performance Audit Guide

## Overview
This document provides guidance for running Lighthouse performance audits on the advanced portfolio website.

## Prerequisites

### Build the Production Version
Before running Lighthouse, build the optimized production version:

```bash
npm run build
npm run preview
```

This ensures you're testing the optimized, production-ready code.

## Running Lighthouse

### Method 1: Chrome DevTools (Recommended)

1. Open Chrome browser
2. Navigate to your site (http://localhost:4173 after running `npm run preview`)
3. Open DevTools (F12 or Ctrl+Shift+I)
4. Click on the "Lighthouse" tab
5. Select categories to audit:
   - ✅ Performance
   - ✅ Accessibility
   - ✅ Best Practices
   - ✅ SEO
6. Select device: Mobile and Desktop (run separately)
7. Click "Analyze page load"

### Method 2: Lighthouse CLI

Install Lighthouse globally:
```bash
npm install -g lighthouse
```

Run audit:
```bash
# Mobile audit
lighthouse http://localhost:4173 --output html --output-path ./lighthouse-mobile.html --preset=mobile

# Desktop audit
lighthouse http://localhost:4173 --output html --output-path ./lighthouse-desktop.html --preset=desktop
```

### Method 3: PageSpeed Insights

1. Deploy your site to a public URL
2. Visit https://pagespeed.web.dev/
3. Enter your URL
4. View results for both mobile and desktop

## Target Scores

### Performance: 90+
- First Contentful Paint (FCP): < 1.8s
- Largest Contentful Paint (LCP): < 2.5s
- Total Blocking Time (TBT): < 200ms
- Cumulative Layout Shift (CLS): < 0.1
- Speed Index: < 3.4s

### Accessibility: 95+
- All images have alt text
- Proper heading hierarchy
- Sufficient color contrast
- ARIA labels where needed
- Keyboard navigation works

### Best Practices: 95+
- HTTPS enabled
- No console errors
- Proper image aspect ratios
- No deprecated APIs

### SEO: 95+
- Meta descriptions present
- Proper heading structure
- Mobile-friendly
- Crawlable links

## Common Performance Issues and Solutions

### Issue: Large JavaScript Bundles
**Solution:**
- Code splitting with React.lazy()
- Tree shaking unused code
- Minimize third-party libraries

**Implementation:**
```typescript
// Already implemented in src/components/Lazy3D.tsx
const Scene3D = lazy(() => import('./Scene3D'));
```

### Issue: Unoptimized Images
**Solution:**
- Use WebP format
- Implement lazy loading
- Add responsive images with srcset
- Use blur-up placeholders

**Implementation:**
```typescript
// Already implemented in src/components/LazyImage.tsx
<img loading="lazy" src={src} alt={alt} />
```

### Issue: Render-Blocking Resources
**Solution:**
- Defer non-critical JavaScript
- Inline critical CSS
- Preload important resources

**Implementation:**
```html
<link rel="preload" href="/fonts/satoshi.css" as="style">
```

### Issue: Large Animation Libraries
**Solution:**
- Import only needed GSAP plugins
- Use tree-shaking
- Consider lighter alternatives for simple animations

**Implementation:**
```typescript
// Import only what you need
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
```

### Issue: Excessive DOM Size
**Solution:**
- Virtualize long lists
- Lazy load off-screen content
- Minimize nested elements

### Issue: Long Tasks
**Solution:**
- Break up long-running JavaScript
- Use requestIdleCallback for non-critical work
- Debounce/throttle event handlers

**Implementation:**
```typescript
// Already implemented in src/lib/animation-performance.ts
export const debounce = (fn: Function, delay: number) => { ... }
export const throttle = (fn: Function, limit: number) => { ... }
```

## Optimization Checklist

### Before Running Audit
- [ ] Build production version (`npm run build`)
- [ ] Test on preview server (`npm run preview`)
- [ ] Clear browser cache
- [ ] Disable browser extensions
- [ ] Use incognito/private mode

### Performance Optimizations
- [x] Code splitting implemented
- [x] Lazy loading for images
- [x] Lazy loading for 3D components
- [x] GPU acceleration for animations
- [x] Debounced scroll handlers
- [x] Throttled resize handlers
- [x] Will-change optimization
- [x] Reduced motion support
- [ ] Service worker for caching (optional)
- [ ] Preload critical resources
- [ ] Minimize third-party scripts

### Accessibility Optimizations
- [x] Semantic HTML
- [x] ARIA labels
- [x] Keyboard navigation
- [x] Focus styles
- [x] Skip links
- [x] Reduced motion support
- [ ] Screen reader testing
- [ ] Color contrast verification

### Best Practices
- [x] Error boundaries
- [x] Proper error handling
- [x] No console errors in production
- [x] Proper image aspect ratios
- [ ] HTTPS enabled (deployment)
- [ ] Security headers (deployment)

### SEO
- [ ] Meta tags in index.html
- [ ] Proper heading hierarchy
- [ ] Descriptive alt text
- [ ] Sitemap.xml
- [ ] Robots.txt
- [ ] Open Graph tags
- [ ] Twitter Card tags

## Interpreting Results

### Performance Score Breakdown
- **0-49**: Poor (Red) - Needs significant improvement
- **50-89**: Needs Improvement (Orange) - Some optimization needed
- **90-100**: Good (Green) - Meets performance standards

### Key Metrics Explained

**First Contentful Paint (FCP)**
- Time until first text/image is painted
- Target: < 1.8s
- Improve by: Reducing render-blocking resources, optimizing server response time

**Largest Contentful Paint (LCP)**
- Time until largest content element is visible
- Target: < 2.5s
- Improve by: Optimizing images, reducing JavaScript execution time

**Total Blocking Time (TBT)**
- Time the main thread is blocked
- Target: < 200ms
- Improve by: Breaking up long tasks, deferring non-critical JavaScript

**Cumulative Layout Shift (CLS)**
- Visual stability during page load
- Target: < 0.1
- Improve by: Setting image dimensions, avoiding dynamic content insertion

**Speed Index**
- How quickly content is visually displayed
- Target: < 3.4s
- Improve by: Optimizing critical rendering path

## Action Items Based on Score

### If Performance < 90
1. Review "Opportunities" section in Lighthouse report
2. Implement suggested optimizations
3. Focus on largest impact items first
4. Re-run audit after each major change

### If Accessibility < 95
1. Review "Accessibility" issues in report
2. Add missing ARIA labels
3. Fix color contrast issues
4. Test with screen readers

### If Best Practices < 95
1. Fix console errors
2. Update deprecated APIs
3. Ensure proper image aspect ratios
4. Review security headers

### If SEO < 95
1. Add missing meta tags
2. Fix heading hierarchy
3. Ensure mobile-friendliness
4. Add structured data

## Continuous Monitoring

### Set Up Performance Budgets
Create a `budget.json` file:
```json
{
  "resourceSizes": [
    {
      "resourceType": "script",
      "budget": 300
    },
    {
      "resourceType": "image",
      "budget": 500
    }
  ],
  "timings": [
    {
      "metric": "interactive",
      "budget": 3000
    }
  ]
}
```

### Automate Audits
Add to CI/CD pipeline:
```bash
# In GitHub Actions or similar
- name: Run Lighthouse
  run: |
    npm run build
    npm run preview &
    sleep 5
    lighthouse http://localhost:4173 --output json --output-path ./lighthouse.json
```

## Resources

- [Lighthouse Documentation](https://developers.google.com/web/tools/lighthouse)
- [Web Vitals](https://web.dev/vitals/)
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [Chrome DevTools Performance](https://developer.chrome.com/docs/devtools/performance/)

## Notes

- Run audits multiple times and average the results
- Test on different network conditions (Fast 3G, Slow 3G)
- Test on different devices (mobile, tablet, desktop)
- Performance can vary based on device hardware
- Focus on real-world user experience, not just scores
