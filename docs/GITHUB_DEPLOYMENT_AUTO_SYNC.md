# RTF ANALYZER - GitHub Auto-Sync Deployment

## Overview

This guide explains how to set up automatic deployment from GitHub to Vercel with continuous integration.

## Setup Process

### Step 1: Initialize Git Repository

\`\`\`bash
# Initialize git in your project
git init

# Add all files
git add .

# Create initial commit
git commit -m "RTF ANALYZER - Production Ready Deployment"

# Set main branch
git branch -M main
\`\`\`

### Step 2: Create GitHub Repository

1. Go to https://github.com/new
2. Create repository: `rtf-analyzer` or `v0-rtf-analyzer`
3. Choose **Private** for security
4. Do NOT initialize with README (already exists)

### Step 3: Push to GitHub

\`\`\`bash
# Add remote origin
git remote add origin https://github.com/YOUR_USERNAME/rtf-analyzer.git

# Push to GitHub
git push -u origin main
\`\`\`

### Step 4: Connect Vercel to GitHub

1. Go to https://vercel.com/new
2. Click "Import Git Repository"
3. Select your GitHub account
4. Find and import `rtf-analyzer`
5. Vercel auto-detects Next.js configuration

### Step 5: Configure Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add:

\`\`\`env
DATABASE_URL=postgresql://...
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...
SESSION_SECRET=your-secure-random-string
UNWIREDLABS_API_KEY=your-api-key (optional)
NEXT_PUBLIC_APP_URL=https://rtf-analyzer.police.gov.bd
\`\`\`

### Step 6: Deploy

Click "Deploy" - Vercel will:
1. Clone from GitHub
2. Install dependencies
3. Build Next.js app
4. Deploy to production
5. Generate deployment URL

## Auto-Sync Workflow

### How It Works

Every time you push to GitHub:
1. Vercel detects the push via webhook
2. Automatically starts new deployment
3. Builds and deploys changes
4. Updates production site
5. Sends notification on completion

### Deployment Triggers

**Automatic deployment on**:
- Push to `main` branch
- Pull request merge
- Manual trigger from Vercel dashboard

**Preview deployments**:
- Every pull request gets preview URL
- Test changes before merging
- Automatic cleanup after merge

### Branch Strategy

\`\`\`bash
# Main branch (production)
main → https://rtf-analyzer.vercel.app

# Development branch (staging)
dev → https://rtf-analyzer-dev.vercel.app

# Feature branches (previews)
feature/cdr-update → https://rtf-analyzer-git-feature-cdr-update.vercel.app
\`\`\`

## Continuous Integration

### GitHub Actions (Optional)

Create `.github/workflows/ci.yml`:

\`\`\`yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, dev]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run type-check
\`\`\`

### Deployment Checks

Vercel automatically runs:
- ✅ Build verification
- ✅ Type checking
- ✅ Lint checks (if configured)
- ✅ Environment variable validation

## Custom Domain Setup

### Step 1: Add Domain in Vercel

1. Go to Project Settings → Domains
2. Add `rtf-analyzer.police.gov.bd`
3. Vercel provides DNS configuration

### Step 2: Configure DNS

At your DNS provider (police.gov.bd):

\`\`\`
Type: CNAME
Name: rtf-analyzer
Value: cname.vercel-dns.com
\`\`\`

Or use A record:
\`\`\`
Type: A
Name: rtf-analyzer
Value: 76.76.21.21
\`\`\`

### Step 3: Verify & SSL

- Vercel auto-verifies domain
- SSL certificate provisioned automatically
- HTTPS enabled within 24 hours

## Deployment Workflow

### Development Flow

\`\`\`bash
# 1. Create feature branch
git checkout -b feature/new-feature

# 2. Make changes
# ... edit files ...

# 3. Commit changes
git add .
git commit -m "Add new feature"

# 4. Push to GitHub
git push origin feature/new-feature

# 5. Create Pull Request on GitHub
# Preview deployment automatically created

# 6. Review & Merge
# Automatic production deployment on merge
\`\`\`

### Rollback Strategy

If issues occur:

\`\`\`bash
# Revert to previous commit
git revert HEAD
git push origin main

# Or rollback in Vercel dashboard
# Deployments → Previous → Promote to Production
\`\`\`

## Monitoring & Logs

### Vercel Dashboard

Monitor deployments:
- **Deployments**: View all deployment history
- **Analytics**: Track usage and performance
- **Logs**: Real-time function logs
- **Web Vitals**: Performance metrics

### Notifications

Configure in Vercel:
- Email notifications on deployment
- Slack/Discord webhooks
- Status updates for team

## Security

### Protected Branches

On GitHub:
- Enable branch protection for `main`
- Require pull request reviews
- Require status checks to pass
- Prevent force pushes

### Environment Variables

- Never commit `.env` files
- Use Vercel's encrypted storage
- Separate staging/production variables
- Rotate secrets regularly

## Troubleshooting

### Build Failures

\`\`\`bash
# Test build locally first
npm run build

# Check build logs in Vercel
# Review error messages
# Verify all dependencies installed
\`\`\`

### Environment Issues

- Ensure all required variables are set
- Check variable names match exactly
- Verify database/Redis connectivity
- Test with production-like data

### Git Issues

\`\`\`bash
# Push rejected? Pull first
git pull origin main --rebase
git push origin main

# Sync issues? Check remote
git remote -v
\`\`\`

## Best Practices

1. **Always test locally** before pushing
2. **Use descriptive commit messages**
3. **Create pull requests** for major changes
4. **Review deployment logs** after each push
5. **Monitor performance** post-deployment
6. **Keep dependencies updated**
7. **Document breaking changes**

## Database Migrations

### Running Migrations on Deploy

Create `scripts/run-migrations.js`:

\`\`\`javascript
const { neon } = require('@neondatabase/serverless');

async function runMigrations() {
  const sql = neon(process.env.DATABASE_URL);
  // Run migration queries
}

runMigrations().catch(console.error);
\`\`\`

Add to `package.json`:
\`\`\`json
{
  "scripts": {
    "postdeploy": "node scripts/run-migrations.js"
  }
}
\`\`\`

## Support

For deployment help:
- **Vercel Docs**: https://vercel.com/docs
- **GitHub Docs**: https://docs.github.com
- **Next.js Docs**: https://nextjs.org/docs

---

**Auto-Sync Status**: ✅ Active  
**Production URL**: https://rtf-analyzer.police.gov.bd  
**Deployment**: Automatic on push to main
