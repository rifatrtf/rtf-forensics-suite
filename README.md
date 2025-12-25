# RTF ANALYZER - Bangladesh Police Intelligence System

A comprehensive forensic analysis and intelligence system for the Bangladesh Police, featuring session-based authentication, CDR analysis, tower dump analysis, geo-intelligence, and case management with advanced analytics capabilities.

**Version**: 1.0.0  
**Developer**: RIFAT AHMED (01760502222)  
**Authentication**: Session-Based (Redis + PostgreSQL)  
**Deployment**: Vercel with GitHub Auto-Sync

---

## Features

### Core Modules

- **Terms & Conditions Gate**: Mandatory legal acceptance before system access with version tracking
- **Session-Based Authentication**: Secure Redis-backed sessions with HTTPOnly cookies
- **Role-Based Access Control**: ADMIN and USER roles with police station-based access
- **CDR Analyzer**: Call Detail Record processing, field mapping, statistical analysis, B-Party tracking, timeline visualization
- **Tower Dump Analyzer**: Multi-operator support (GP/Robi/Banglalink/Teletalk), mutual connection analysis, group detection, link analysis
- **Geo Intelligence**: Cell tower geolocation via UnwiredLabs API, batch processing, interactive maps with Leaflet, KML export
- **Control Panel** (Admin Only): User management, session monitoring, system settings, comprehensive audit logs
- **Case Management**: Investigation case tracking and management
- **Dashboard**: Real-time statistics, activity charts, recent cases overview

### Security Features

- HTTP-only cookies for session management
- bcryptjs password hashing with salt rounds
- Session expiry and automatic refresh
- Role-based authorization middleware
- Comprehensive audit logging with IP tracking
- Security headers (CSP, XSS Protection, Frame Options)
- Terms acceptance tracking and version management

---

## Tech Stack

**Frontend**
- Next.js 16 (App Router with React Server Components)
- React 19.2
- TypeScript 5
- Tailwind CSS v4
- shadcn/ui components
- Recharts for data visualization
- Leaflet for mapping
- XLSX for Excel processing

**Backend**
- Next.js API Routes
- PostgreSQL (via Neon serverless)
- Redis (via Upstash)
- bcryptjs for authentication
- date-fns for date handling

**Deployment**
- Vercel (production)
- GitHub Actions (CI/CD)
- Neon PostgreSQL (database)
- Upstash Redis (sessions)

---

## Environment Variables

Required variables for production deployment:

\`\`\`env
# Database (Neon PostgreSQL)
DATABASE_URL=postgresql://...
POSTGRES_URL=postgresql://...
POSTGRES_PRISMA_URL=postgresql://...
POSTGRES_URL_NON_POOLING=postgresql://...

# Redis Session Store (Upstash)
KV_URL=redis://...
KV_REST_API_URL=https://...
KV_REST_API_TOKEN=...

# Session Security
SESSION_SECRET=your-secure-random-string-min-32-chars

# External API
UNWIREDLABS_API_KEY=your-unwiredlabs-api-key

# Application URLs
NEXT_PUBLIC_APP_URL=https://rtf-analyzer.police.gov.bd
NEXT_PUBLIC_BASE_URL=https://rtf-analyzer.police.gov.bd
\`\`\`

**Note**: These variables are automatically available from Vercel integrations (Neon, Upstash). Only `SESSION_SECRET` and `UNWIREDLABS_API_KEY` need manual configuration.

---

## Database Setup

### Automatic Initialization

After deployment, initialize the database via API endpoint:

\`\`\`bash
curl -X POST https://rtf-analyzer.police.gov.bd/api/v1/db/init
\`\`\`

This executes all migration scripts in order:
1. ✅ Create roles table (ADMIN, USER)
2. ✅ Create users table with authentication
3. ✅ Create sessions table for Redis backup
4. ✅ Create audit_logs table
5. ✅ Create cases module tables
6. ✅ Create CDR records tables
7. ✅ Create tower_dump tables
8. ✅ Create cell_geo_map table
9. ✅ Create analysis_results tables
10. ✅ Create reports tables
11. ✅ Create system_settings table
12. ✅ Seed admin user

### Manual Migration

SQL scripts located in `/scripts` directory can be run individually if needed.

---

## API Endpoints

### Authentication & Session Management
- `POST /api/v1/auth/login` - User login (Admin or Police Station)
- `POST /api/v1/auth/logout` - User logout with session cleanup
- `GET /api/v1/auth/session` - Check session status and refresh

### User Management (Admin Only)
- `GET /api/v1/users` - List all users
- `POST /api/v1/users` - Create new user
- `PATCH /api/v1/users/[id]` - Update user details
- `DELETE /api/v1/users/[id]` - Delete user

### Case Management
- `GET /api/v1/cases` - Get all cases
- `POST /api/v1/cases` - Create new investigation case

### CDR Analysis
- `GET /api/v1/cdr` - Get CDR records
- `POST /api/v1/cdr` - Upload and analyze CDR data

### Tower Dump Analysis
- `GET /api/v1/tower-dump` - Get tower dump records
- `POST /api/v1/tower-dump` - Upload and analyze tower data

### Geo Intelligence
- `POST /api/v1/geo/lookup` - Single cell tower lookup
- `POST /api/v1/geo/batch-lookup` - Batch tower lookup

### Audit & System
- `GET /api/v1/audit` - Get audit logs (Admin only)
- `GET /api/v1/health` - System health check
- `POST /api/v1/db/init` - Initialize database schema

---

## Default Credentials

### Admin Login
- **Username**: `rifat_admin`
- **Password**: `admin123`
- **Role**: ADMIN
- **Access**: Full system control including Control Panel

### Police Station Users
- Login via police station dropdown selector
- Username format: `{station_name}_user`
- Password: Set on first login
- Role: USER
- Access: Analysis modules only (no Control Panel)

**Security Note**: Change the admin password immediately after first deployment via Control Panel.

---

## Deployment Guide

### Quick Deploy to Vercel

1. **Push to GitHub**
\`\`\`bash
git add .
git commit -m "Deploy RTF ANALYZER"
git push origin main
\`\`\`

2. **Vercel Auto-Deploys** via GitHub integration

3. **Initialize Database**
\`\`\`bash
curl -X POST https://your-deployment-url.vercel.app/api/v1/db/init
\`\`\`

4. **Configure Custom Domain** in Vercel dashboard:
   - Add: `rtf-analyzer.police.gov.bd`
   - Update DNS records as instructed

### Detailed Instructions

See [VERCEL_DEPLOYMENT_GUIDE.md](./VERCEL_DEPLOYMENT_GUIDE.md) for complete step-by-step deployment documentation.

---

## Module Status

### Integrated & Production-Ready

- ✅ **Module 1-4**: Core infrastructure (Database, Redis, Session Management)
- ✅ **Module 5**: Authentication API with role-based login
- ✅ **Module 6**: Authorization & RBAC middleware
- ✅ **Module 7**: Comprehensive audit logging
- ✅ **Module 8**: User management (Admin Control Panel)
- ✅ **Module 9**: CDR Analyzer with statistical analysis
- ✅ **Module 10**: Tower Dump Analyzer with forensic features
- ✅ **Module 11**: Geo Intelligence with mapping
- ✅ **Module 12-15**: Terms & Conditions acceptance gate
- ✅ **Module 16-20**: Light theme with logo-based colors
- ✅ **Module 21**: Developer attribution (RIFAT AHMED)

---

## Project Structure

\`\`\`
rtf-analyzer/
├── app/
│   ├── api/v1/          # API routes
│   ├── dashboard/       # Protected dashboard pages
│   ├── login/           # Authentication page
│   ├── terms/           # Terms & Conditions gate
│   └── page.tsx         # Root redirect
├── components/
│   ├── auth/            # Login forms
│   ├── cdr/             # CDR analysis components
│   ├── tower-dump/      # Tower dump components
│   ├── geo/             # Geo-intelligence components
│   ├── control-panel/   # Admin control panel
│   ├── layout/          # Sidebar, header, footer
│   └── ui/              # shadcn/ui components
├── lib/
│   ├── db.ts            # Neon database client
│   ├── redis.ts         # Upstash Redis client
│   ├── session.ts       # Session management
│   ├── auth.ts          # Authentication logic
│   ├── rbac.ts          # Role-based access control
│   ├── audit.ts         # Audit logging
│   ├── geo-intelligence.ts  # Cell tower geolocation
│   └── police-stations.ts   # Bangladesh police stations data
├── scripts/
│   └── *.sql            # Database migration scripts
├── docs/                # Documentation
└── public/              # Static assets (logo, etc.)
\`\`\`

---

## Security Considerations

- All API routes protected with session validation
- Admin-only routes enforce RBAC checks
- Passwords hashed with bcryptjs (10 salt rounds)
- Sessions stored in Redis with 24-hour expiry
- HTTPOnly cookies prevent XSS attacks
- CSRF protection via SameSite cookies
- Security headers configured in vercel.json
- Audit logging tracks all sensitive operations
- IP addresses logged for security events

---

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (responsive design)

---

## Support & Contact

**Developer**: RIFAT AHMED  
**Phone**: 01760502222  
**Organization**: Bangladesh Police  
**Domain**: rtf-analyzer.police.gov.bd

For deployment issues:
- Check Vercel logs: `vercel logs --prod`
- Review [VERCEL_DEPLOYMENT_GUIDE.md](./VERCEL_DEPLOYMENT_GUIDE.md)
- Check database connectivity via `/api/v1/health`

---

## License

Proprietary - Bangladesh Police  
© 2025 Bangladesh Police. All rights reserved.

---

**Status**: ✅ Production-Ready for Vercel Deployment
