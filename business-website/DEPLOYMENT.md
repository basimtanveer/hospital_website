# Deployment Guide

This guide covers different deployment options for your DevExpert business website.

## Quick Deployment Options

### 1. Vercel (Recommended)

Vercel is perfect for React applications and provides excellent performance:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

**Benefits:**
- Automatic HTTPS
- Global CDN
- Perfect for React/Next.js
- Zero configuration
- Custom domain support

### 2. Netlify

Great for static sites with continuous deployment:

```bash
# Build the project
npm run build

# Deploy dist folder to Netlify
# Or connect your GitHub repository for automatic deployments
```

**Benefits:**
- Drag-and-drop deployment
- Form handling
- Split testing
- Branch previews

### 3. GitHub Pages

Free hosting for open source projects:

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

### 4. AWS S3 + CloudFront

For enterprise-level hosting:

```bash
# Build the project
npm run build

# Upload dist folder to S3 bucket
# Configure CloudFront distribution
# Set up custom domain with Route 53
```

## Environment Variables

For production deployment, you may need to set up environment variables:

```bash
# Create .env file
VITE_API_URL=https://your-api.com
VITE_CONTACT_EMAIL=your-email@domain.com
VITE_GOOGLE_ANALYTICS_ID=GA_MEASUREMENT_ID
```

## Tailwind Configuration

This project uses Tailwind CSS configured directly in `postcss.config.js` without a separate config file. All Tailwind settings including colors, fonts, and animations are defined inline within the PostCSS configuration.

To modify Tailwind settings, edit the `@tailwindcss/postcss` section in `postcss.config.js`.

## Custom Domain Setup

### For Vercel:
1. Add domain in Vercel dashboard
2. Update DNS records as instructed
3. SSL certificate is automatic

### For Netlify:
1. Add custom domain in site settings
2. Update nameservers or DNS records
3. SSL certificate is automatic

## Performance Optimization

Before deployment, ensure optimal performance:

```bash
# Analyze bundle size
npm run build
npx vite-bundle-analyzer

# Optimize images (if using local images)
# Use WebP format for better compression
# Implement lazy loading for images
```

## SEO Checklist

- ✅ Meta tags configured in index.html
- ✅ Responsive design implemented
- ✅ Fast loading times (< 3 seconds)
- ✅ Proper heading structure (H1, H2, H3)
- ✅ Alt text for images
- ✅ Clean URLs with React Router
- ⏳ Google Analytics setup (optional)
- ⏳ Google Search Console verification
- ⏳ Sitemap generation (for larger sites)

## Post-Deployment Steps

1. **Test all functionality**
   - Navigation between pages
   - Contact form submission
   - Theme toggle
   - Responsive design on different devices

2. **Set up monitoring**
   - Google Analytics
   - Error tracking (Sentry)
   - Performance monitoring

3. **SEO Setup**
   - Submit sitemap to Google Search Console
   - Set up Google My Business (if applicable)
   - Social media integration

## Maintenance

- Regular dependency updates: `npm update`
- Security audits: `npm audit`
- Performance monitoring
- Content updates as needed

## Support

For deployment issues or customization needs, contact the development team.

## Quick Commands

```bash
# Development
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```