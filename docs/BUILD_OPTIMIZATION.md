# Build Optimization Guide

This document outlines the production build optimizations implemented in the portfolio.

## Build Configuration

### Compression

The build process includes both Gzip and Brotli compression:

- **Gzip**: Standard compression supported by all browsers
- **Brotli**: Modern compression with better ratios (20-30% smaller than gzip)
- **Threshold**: Only files larger than 10KB are compressed

### Code Splitting

The application uses strategic code splitting to optimize load times:

#### Vendor Chunks

- `react-vendor`: React core libraries (react, react-dom, react-router-dom)
- `animation-vendor`: Animation libraries (framer-motion, gsap)
- `three-vendor`: 3D graphics libraries (three, @react-three/fiber, @react-three/drei)
- `ui-vendor`: UI component libraries (@radix-ui components)

### Minification

- **Minifier**: Terser (more aggressive than esbuild)
- **Console removal**: All console.log statements removed in production
- **Comment removal**: All comments stripped from production build
- **Dead code elimination**: Unused code automatically removed

### Asset Optimization

Assets are organized by type:
- Images: `assets/images/[name]-[hash][extname]`
- Fonts: `assets/fonts/[name]-[hash][extname]`
- JavaScript: `assets/js/[name]-[hash].js`

## Build Scripts

### Production Build
```bash
npm run build
```
Standard production build with all optimizations.

### Build with Analysis
```bash
npm run build:analyze
```
Builds and opens bundle analyzer to visualize chunk sizes.

### Preview Production Build
```bash
npm run preview:production
```
Builds and serves the production bundle locally for testing.

## Performance Targets

- **First Contentful Paint (FCP)**: < 1.5s
- **Largest Contentful Paint (LCP)**: < 2.5s
- **Time to Interactive (TTI)**: < 3.5s
- **Total Bundle Size**: < 500KB (gzipped)
- **Lighthouse Performance Score**: > 90

## Optimization Checklist

- [x] Code splitting configured
- [x] Compression enabled (gzip + brotli)
- [x] Console statements removed
- [x] Dead code elimination
- [x] CSS code splitting
- [x] Asset optimization
- [x] Lazy loading for heavy components
- [x] Tree shaking enabled
- [x] Minification configured

## Environment Variables

Copy `.env.example` to `.env.local` and configure:

```env
VITE_ENABLE_3D=true
VITE_ENABLE_ANIMATIONS=true
VITE_ENABLE_CUSTOM_CURSOR=true
VITE_PERFORMANCE_MONITORING=false
```

For production, use `.env.production.example` as a template.

## Bundle Analysis

After running `npm run build:analyze`, you'll see:

1. **Treemap visualization**: Visual representation of bundle composition
2. **Gzip sizes**: Compressed sizes for each chunk
3. **Brotli sizes**: Even smaller compressed sizes
4. **Module breakdown**: Detailed view of what's in each chunk

## Further Optimizations

### Image Optimization
- Use WebP format with fallbacks
- Implement responsive images with srcset
- Lazy load images below the fold
- Use blur-up placeholders

### Font Optimization
- Use font-display: swap
- Subset fonts to include only needed characters
- Preload critical fonts

### 3D Optimization
- Use low-poly models
- Implement Level of Detail (LOD)
- Dispose Three.js resources properly
- Lazy load 3D scenes

### Animation Optimization
- Use GPU-accelerated transforms
- Implement will-change strategically
- Debounce scroll handlers
- Respect prefers-reduced-motion

## Monitoring

Consider implementing:
- Real User Monitoring (RUM)
- Core Web Vitals tracking
- Error tracking (Sentry)
- Performance budgets in CI/CD

## Resources

- [Vite Build Optimizations](https://vitejs.dev/guide/build.html)
- [Web.dev Performance](https://web.dev/performance/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)
