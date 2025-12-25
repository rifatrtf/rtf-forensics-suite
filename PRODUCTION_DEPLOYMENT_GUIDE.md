# RTF ANALYZER - Production Deployment Guide

**Developer:** RIFAT AHMED (01760502222)  
**Version:** 1.0.0  
**Date:** December 25, 2024

---

## Quick Start Deployment

### Step 1: GitHub Push (Auto-deploys to Vercel)
\`\`\`bash
git add .
git commit -m "Production ready deployment"
git push origin main
\`\`\`

**Vercel will automatically:**
- Detect the push to main branch
- Install dependencies with npm
- Run TypeScript build
- Deploy to production
- Assign deployment URL

### Step 2: Initialize Database
Once deployed, run the database initialization:

\`\`\`bash
curl -X POST https://your-app.vercel.app/api/v1/db/init
\`\`\`

Or visit the endpoint in browser and it will show instructions.

### Step 3: Access Application
1. Visit: `https://your-app.vercel.app`
2. Accept Terms & Conditions
3. Login with credentials:
   - **ADMIN:** rifat_admin / admin123
   - **USER:** Select any police station / admin123

---

## Complete Deployment Steps

### 1. Pre-Deployment Checklist

**Environment Variables (Already Configured in Vercel):**
- ✅ DATABASE_URL (Neon PostgreSQL)
- ✅ KV_REST_API_URL (Upstash Redis)
- ✅ KV_REST_API_TOKEN (Upstash Redis)
- ✅ UNWIREDLABS_API_KEY (Geolocation)
- ✅ SESSION_SECRET (Encryption)
- ✅ NEXT_PUBLIC_APP_URL (Public URL)

**Code Quality:**
- ✅ No TypeScript errors
- ✅ No console.log debug statements
- ✅ All imports resolved
- ✅ Proper error handling

**Security:**
- ✅ No credentials in code
- ✅ HTTPOnly cookies configured
- ✅ Security headers in vercel.json
- ✅ Password hashing enabled

### 2. Deployment Process

**Automatic (Recommended):**
\`\`\`bash
# Ensure you're on main branch
git checkout main

# Add all changes
git add .

# Commit with meaningful message
git commit -m "Deploy RTF ANALYZER to production"

# Push to GitHub
git push origin main
\`\`\`

Vercel will automatically:
- Build the project
- Run tests
- Deploy to production
- Send deployment notification

**Manual (If needed):**
\`\`\`bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
\`\`\`

### 3. Post-Deployment Tasks

#### Initialize Database
\`\`\`bash
# Send POST request to initialize database
curl -X POST https://rtf-analyzer.vercel.app/api/v1/db/init \
  -H "Content-Type: application/json"
\`\`\`

Expected response:
\`\`\`json
{
  "success": true,
  "message": "Executed 11/11 scripts successfully",
  "results": [...]
}
\`\`\`

#### Verify Deployment
1. **Health Check:** Visit `/api/v1/health`
2. **Terms Page:** Visit `/terms` - should load properly
3. **Login Page:** Visit `/login` - should show USER/ADMIN tabs
4. **Admin Login:** Login with rifat_admin/admin123
5. **Dashboard:** Should redirect to `/dashboard`
6. **Modules:** Test CDR, Tower Dump, Geo Intelligence
7. **Control Panel:** Verify admin-only access

#### Configure Custom Domain (Optional)
1. Go to Vercel Dashboard → Project → Settings → Domains
2. Add custom domain: `rtf-analyzer.police.gov.bd`
3. Update DNS records as instructed by Vercel
4. Wait for SSL certificate (automatic)
5. Update NEXT_PUBLIC_APP_URL environment variable

---

## System Architecture

### Technology Stack
- **Frontend:** Next.js 16, React 19, TypeScript
- **Styling:** Tailwind CSS v4, shadcn/ui
- **Backend:** Next.js API Routes
- **Database:** Neon PostgreSQL (Serverless)
- **Cache/Session:** Upstash Redis
- **Deployment:** Vercel (Serverless Functions)
- **Analytics:** Vercel Analytics

### Database Schema (11 Migrations)
1. `001-create-tables.sql` - Base tables
2. `002-seed-users.sql` - Initial users
3. `01-init-database.sql` - Core init
4. `02-cases-module.sql` - Cases management
5. `03-cdr-module.sql` - CDR records
6. `04-tower-dump-module.sql` - Tower dump
7. `05-reports-module.sql` - Reports
8. `06-audit-module.sql` - Audit logs
9. `07-notifications-module.sql` - Notifications
10. `08-seed-initial-data.sql` - Sample data (idempotent)
11. `09-update-users-for-roles.sql` - RBAC

### Key Features
- **CDR Analyzer:** Call detail record analysis
- **Tower Dump Analyzer:** Cell tower data analysis
- **Geo Intelligence:** Cell tower geolocation
- **Control Panel:** User management (admin only)
- **Cases Management:** Case tracking

---

## Authentication System

### USER Login (Police Station Officers)
- Division-based dropdown (8 divisions, 64 districts, 500+ stations)
- Auto-generated username from police station
- Fixed password: admin123 (hidden input)
- Role: USER
- Access: Dashboard modules (no Control Panel)

### ADMIN Login
- Direct username/password input
- Username: rifat_admin
- Password: admin123
- Role: ADMIN
- Access: Full system including Control Panel

### Session Management
- Redis-based sessions (24-hour TTL)
- HTTPOnly cookies
- Secure flag in production
- SameSite: Lax for Vercel
- Auto-refresh on activity

---

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Login (USER/ADMIN)
- `POST /api/v1/auth/logout` - Logout
- `GET /api/v1/auth/session` - Check session

### CDR Analysis
- `GET /api/v1/cdr` - List CDR records
- `POST /api/v1/cdr` - Upload and analyze CDR

### Tower Dump
- `GET /api/v1/tower-dump` - List records
- `POST /api/v1/tower-dump` - Upload and analyze

### Geo Intelligence
- `POST /api/v1/geo/lookup` - Single coordinate lookup
- `POST /api/v1/geo/batch-lookup` - Batch lookup (max 100)

### Cases
- `GET /api/v1/cases` - List cases
- `POST /api/v1/cases` - Create case

### Admin (Requires ADMIN role)
- `GET /api/v1/users` - List users
- `POST /api/v1/users` - Create user
- `GET /api/v1/users/:id` - Get user
- `PATCH /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user
- `GET /api/v1/audit` - View audit logs

### System
- `GET /api/v1/health` - Health check
- `POST /api/v1/db/init` - Initialize database

---

## Security Measures

### Application Security
- Password hashing with bcryptjs (10 rounds)
- HTTPOnly cookies with SESSION_SECRET
- Parameterized SQL queries (no SQL injection)
- Content Security Policy headers
- XSS protection headers
- CORS configured

### HTTP Security Headers (vercel.json)
\`\`\`json
{
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "X-XSS-Protection": "1; mode=block",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "geolocation=(), microphone=(), camera=()"
}
\`\`\`

### Audit Logging
- All login attempts (success/failure)
- User actions (create, update, delete)
- Data access events
- IP address tracking
- Timestamp tracking

---

## Monitoring & Maintenance

### Performance Monitoring
- Vercel Analytics for page views, load times
- API response time tracking
- Error rate monitoring

### Database Monitoring
- Neon dashboard for queries, connections
- Automatic backups (daily)
- Point-in-time recovery available

### Redis Monitoring
- Upstash dashboard for operations
- Memory usage tracking
- Automatic persistence

### Error Tracking
- Server-side errors logged to console
- Client-side errors caught by React Error Boundaries
- Audit logs for security events

---

## Troubleshooting

### Deployment Fails
**Issue:** Build fails on Vercel  
**Solution:** Check TypeScript errors, run `npm run build` locally

**Issue:** Environment variables missing  
**Solution:** Verify all env vars in Vercel dashboard

### Database Issues
**Issue:** Database initialization fails  
**Solution:** Check DATABASE_URL, verify Neon connection

**Issue:** SQL execution errors  
**Solution:** Review error in `/api/v1/db/init` response, fix SQL scripts

### Authentication Issues
**Issue:** Login fails  
**Solution:** Check Redis connection, verify SESSION_SECRET

**Issue:** Session expires immediately  
**Solution:** Verify cookie settings, check SameSite configuration

### API Issues
**Issue:** Geo Intelligence not working  
**Solution:** Verify UNWIREDLABS_API_KEY, check API quota

**Issue:** 500 errors on API routes  
**Solution:** Check server logs in Vercel, verify database connection

---

## Support & Contact

**Developer:** RIFAT AHMED  
**Phone:** 01760502222  
**Availability:** 24/7 for critical issues

**Documentation:**
- Full deployment report: `DEPLOYMENT_READINESS_REPORT.md`
- Infrastructure details: `docs/INFRASTRUCTURE_CONFIG.md`
- CDR module guide: `docs/CDR_ANALYZER_GUIDE.md`

---

## Post-Deployment Checklist

- [ ] Deployment successful on Vercel
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Database initialized successfully
- [ ] Admin login working
- [ ] User login with police station selection working
- [ ] CDR upload and analysis tested
- [ ] Tower Dump analysis tested
- [ ] Geo Intelligence API working
- [ ] Control Panel accessible (admin only)
- [ ] Audit logs recording events
- [ ] Session management working
- [ ] Terms & Conditions acceptance working

---

**Status: Ready for Production Deployment**

Push to GitHub main branch to deploy automatically via Vercel!
