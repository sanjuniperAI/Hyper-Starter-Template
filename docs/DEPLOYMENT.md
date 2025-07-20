<!-- 
@version v1.0.0
HYPER Starter Template Deployment Guide
-->
# Deployment Guide

This guide covers deploying your Hyper Starter Template application to various platforms.

## 🚀 Quick Deploy

### Netlify (Recommended)

1. **Connect Repository**:
   - Login to [Netlify](https://netlify.com)
   - Click "New site from Git"
   - Connect your GitHub repository

2. **Build Settings**:
   ```
   Build command: npm run build
   Publish directory: dist
   ```

3. **Environment Variables**:
   ```
   VITE_APP_ID=your_app_id_here
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Deploy Settings**:
   - Enable auto-deploy from main branch
   - Configure custom domain if needed

### Vercel

1. **Import Project**:
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import from GitHub

2. **Framework Preset**: Vite
3. **Build Settings**: 
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Environment Variables**: Same as Netlify

### GitHub Pages

1. **Enable GitHub Pages**:
   - Go to repository Settings
   - Navigate to Pages section
   - Source: GitHub Actions

2. **Deploy Workflow**:
   ```yaml
   # Add to .github/workflows/deploy.yml
   name: Deploy to GitHub Pages
   
   on:
     push:
       branches: [ main ]
   
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: '20'
         - run: npm ci
         - run: npm run build
         - uses: actions/deploy-pages@v4
           with:
             artifact_name: github-pages
             path: dist
   ```

## 🔧 Environment Configuration

### Required Variables
```env
VITE_APP_ID=your_hyper_app_id
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Optional Variables
```env
# Analytics
VITE_GA_TRACKING_ID=GA-XXXXXXXXX

# Custom API endpoints
VITE_CUSTOM_API_URL=https://your-api.com
```

## 🛠 Platform-Specific Configurations

### PWA Deployment

Ensure these files are properly configured:

1. **manifest.json**: Auto-generated from branding
2. **Service Worker**: Included in public/sw.js
3. **HTTPS**: Required for PWA features

### CDN Configuration

For optimal performance:

1. **Asset Optimization**:
   - Enable Gzip/Brotli compression
   - Configure caching headers
   - Optimize images and videos

2. **Headers Configuration**:
   ```
   # _headers (Netlify)
   /*
     X-Frame-Options: DENY
     X-Content-Type-Options: nosniff
     Referrer-Policy: strict-origin-when-cross-origin
   ```

## 🔒 Security Considerations

1. **Environment Variables**:
   - Never commit .env files
   - Use platform environment variable settings
   - Rotate keys regularly

2. **Content Security Policy**:
   ```html
   <meta http-equiv="Content-Security-Policy" 
         content="default-src 'self'; script-src 'self' 'unsafe-inline';">
   ```

## 📊 Monitoring & Analytics

### Error Tracking
- Sentry integration
- Custom error boundaries
- Performance monitoring

### User Analytics
- Google Analytics 4
- Custom event tracking
- PWA installation metrics

## 🚨 Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check Node.js version (use .nvmrc)
   - Clear npm cache
   - Verify environment variables

2. **PWA Issues**:
   - Ensure HTTPS deployment
   - Check manifest.json generation
   - Verify service worker registration

3. **API Connection**:
   - Validate HYPER app ID
   - Check Supabase configuration
   - Test in dev mode first

### Debug Commands
```bash
# Local production build
npm run build && npm run preview

# Check bundle size
npm run build && npx vite-bundle-analyzer dist

# Audit dependencies
npm audit && npm audit fix
```

## 📞 Support

- [Create an issue](https://github.com/your-repo/issues)
- Check troubleshooting guides
- Review deployment logs