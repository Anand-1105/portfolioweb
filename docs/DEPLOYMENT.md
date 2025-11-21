# Deployment Guide

This guide covers deploying the portfolio to various hosting platforms.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Netlify Deployment](#netlify-deployment)
- [Vercel Deployment](#vercel-deployment)
- [Environment Variables](#environment-variables)
- [Custom Domain Setup](#custom-domain-setup)
- [Performance Optimization](#performance-optimization)
- [Troubleshooting](#troubleshooting)

## Prerequisites

Before deploying, ensure:

1. All tests pass: `npm test`
2. Build succeeds: `npm run build`
3. Preview works: `npm run preview`
4. Environment variables are configured

## Netlify Deployment

### Option 1: Deploy via Git (Recommended)

1. **Push to Git Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your Git provider (GitHub, GitLab, Bitbucket)
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `18`
   
   The `netlify.toml` file will automatically configure the rest.

4. **Deploy**
   - Click "Deploy site"
   - Netlify will build and deploy automatically

### Option 2: Deploy via CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize Site**
   ```bash
   netlify init
   ```

4. **Deploy**
   ```bash
   # Deploy to draft URL
   netlify deploy
   
   # Deploy to production
   netlify deploy --prod
   ```

### Netlify Configuration

The `netlify.toml` file includes:

- ✅ SPA redirect rules
- ✅ Security headers
- ✅ Cache control headers
- ✅ Gzip compression
- ✅ Lighthouse CI integration
- ✅ Asset optimization

## Vercel Deployment

### Option 1: Deploy via Git (Recommended)

1. **Push to Git Repository** (if not already done)
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Connect to Vercel**
   - Go to [Vercel](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your Git repository

3. **Configure Project**
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install --legacy-peer-deps`
   
   The `vercel.json` file will configure the rest.

4. **Deploy**
   - Click "Deploy"
   - Vercel will build and deploy automatically

### Option 2: Deploy via CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   # Deploy to preview
   vercel
   
   # Deploy to production
   vercel --prod
   ```

### Vercel Configuration

The `vercel.json` file includes:

- ✅ SPA rewrites
- ✅ Security headers
- ✅ Cache control headers
- ✅ Build configuration
- ✅ Node version specification

## Environment Variables

### Setting Environment Variables

#### Netlify
1. Go to Site settings → Build & deploy → Environment
2. Add variables:
   ```
   VITE_ENABLE_3D=true
   VITE_ENABLE_ANIMATIONS=true
   VITE_ENABLE_CUSTOM_CURSOR=true
   VITE_PERFORMANCE_MONITORING=true
   ```

#### Vercel
1. Go to Project Settings → Environment Variables
2. Add variables for Production, Preview, and Development
3. Use the same variables as above

### Environment Files

- `.env.example` - Template for local development
- `.env.production.example` - Template for production
- `.env.local` - Local overrides (not committed)

## Custom Domain Setup

### Netlify

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Enter your domain name
4. Follow DNS configuration instructions
5. Enable HTTPS (automatic with Let's Encrypt)

### Vercel

1. Go to Project Settings → Domains
2. Add your domain
3. Configure DNS records as instructed
4. HTTPS is automatic

### DNS Configuration

For both platforms, you'll typically need:

```
Type: A
Name: @
Value: <platform-ip-address>

Type: CNAME
Name: www
Value: <your-site-url>
```

## Performance Optimization

### Post-Deployment Checklist

- [ ] Run Lighthouse audit
- [ ] Check Core Web Vitals
- [ ] Verify compression is working
- [ ] Test on multiple devices
- [ ] Check loading times
- [ ] Verify all assets load correctly
- [ ] Test 3D elements performance
- [ ] Check animation smoothness

### Monitoring

#### Netlify Analytics
- Enable in Site settings → Analytics
- Track page views, unique visitors, bandwidth

#### Vercel Analytics
- Enable in Project Settings → Analytics
- Track Core Web Vitals, page views

### Performance Targets

- **Lighthouse Performance**: > 90
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

## Continuous Deployment

Both platforms support automatic deployments:

### Branch Deployments

- **Production**: Deploys from `main` or `master` branch
- **Preview**: Deploys from pull requests and other branches

### Deploy Hooks

Create deploy hooks for manual triggers:

#### Netlify
1. Site settings → Build & deploy → Build hooks
2. Create a new hook
3. Trigger with: `curl -X POST -d {} <hook-url>`

#### Vercel
1. Project Settings → Git → Deploy Hooks
2. Create a new hook
3. Trigger with: `curl -X POST <hook-url>`

## Troubleshooting

### Build Fails

**Issue**: Build fails with dependency errors

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### 404 on Refresh

**Issue**: Page not found when refreshing on routes

**Solution**: Ensure SPA redirects are configured (already in `netlify.toml` and `vercel.json`)

### Large Bundle Size

**Issue**: Bundle size warning

**Solution**:
1. Run bundle analyzer: `npm run build:analyze`
2. Check for large dependencies
3. Implement code splitting
4. Lazy load heavy components

### Slow 3D Loading

**Issue**: 3D elements load slowly

**Solution**:
1. Optimize 3D models (reduce poly count)
2. Implement lazy loading
3. Use lower quality on mobile
4. Add loading states

### Environment Variables Not Working

**Issue**: Environment variables undefined

**Solution**:
1. Ensure variables start with `VITE_`
2. Rebuild after adding variables
3. Check variable names match exactly
4. Verify variables are set in platform dashboard

## Security

### Headers

Both configurations include security headers:

- `X-Frame-Options`: Prevents clickjacking
- `X-Content-Type-Options`: Prevents MIME sniffing
- `X-XSS-Protection`: Enables XSS filter
- `Referrer-Policy`: Controls referrer information
- `Permissions-Policy`: Restricts browser features

### HTTPS

Both platforms provide automatic HTTPS with:
- Free SSL certificates
- Automatic renewal
- HTTP to HTTPS redirect

## Rollback

### Netlify
1. Go to Deploys
2. Find previous successful deploy
3. Click "Publish deploy"

### Vercel
1. Go to Deployments
2. Find previous deployment
3. Click "Promote to Production"

## Support

- **Netlify**: [docs.netlify.com](https://docs.netlify.com)
- **Vercel**: [vercel.com/docs](https://vercel.com/docs)
- **Vite**: [vitejs.dev](https://vitejs.dev)

## Next Steps

After deployment:

1. Set up monitoring and analytics
2. Configure custom domain
3. Enable CDN caching
4. Set up error tracking
5. Implement A/B testing (if needed)
6. Configure backup strategy
