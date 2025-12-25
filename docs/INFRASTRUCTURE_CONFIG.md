# RTF ANALYZER - Infrastructure Configuration Guide

## Overview
Complete infrastructure setup for Bangladesh Police RTF ANALYZER system deployed on Vercel with Neon PostgreSQL and Upstash Redis.

---

## MODULE 1: PostgreSQL Database (Neon)

### Purpose
- Primary relational database for structured data
- SSL-encrypted communication
- Connection pooling support

### Environment Variables

\`\`\`env
# Primary database URL
DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"

# Runtime operations
POSTGRES_URL="postgresql://user:pass@host/db?sslmode=require"

# ORM with pooling
POSTGRES_PRISMA_URL="postgresql://user:pass@host/db?sslmode=require&pgbouncer=true"

# Direct non-pooled access
POSTGRES_URL_NON_POOLING="postgresql://user:pass@host/db?sslmode=require"
\`\`\`

### Configuration Rules
1. All connections use SSL encryption
2. Single authoritative database instance
3. Credentials stored as environment variables only
4. Migration-driven schema changes
5. Backup and recovery procedures in place

---

## MODULE 2: Redis Session Store (Upstash)

### Purpose
- Fast in-memory session storage
- User authentication state management
- Reduce database load

### Environment Variables

\`\`\`env
# Direct Redis connection
KV_URL="redis://default:password@host:port"

# REST API access
KV_REST_API_URL="https://instance.upstash.io"
KV_REST_API_TOKEN="your-token"
KV_REST_API_READ_ONLY_TOKEN="your-read-only-token"
\`\`\`

### Configuration Rules
1. Treat Redis as volatile session storage
2. Never store permanent data in Redis
3. All access authenticated
4. Session expiration enforced (24 hours)
5. Redis downtime must not corrupt database

---

## MODULE 3: Session Security

### Purpose
- Secure user authentication sessions
- Prevent session hijacking
- HTTPOnly cookie policy

### Environment Variables

\`\`\`env
SESSION_SECRET="strong-random-32-character-minimum-secret"
\`\`\`

### Configuration Rules
1. Minimum 32 characters length
2. Never hard-coded in source
3. Different for production/development
4. Rotate periodically
5. Changing secret invalidates all sessions

---

## MODULE 4: External API (UnwiredLabs)

### Purpose
- Cell tower geolocation intelligence
- Optional analytical enhancement
- Bangladesh telecom regulation compliance

### Environment Variables

\`\`\`env
UNWIREDLABS_API_KEY="your-api-key"
UNWIREDLABS_TOKEN="your-token"
\`\`\`

### Configuration Rules
1. Optional - system works without it
2. API usage logged for accountability
3. Rate limits respected
4. Failures don't break core functionality
5. Data treated as supplementary only

---

## Security & Compliance

1. All credentials remain server-side
2. No credentials in logs or UI
3. Audit trail maintained
4. Bangladesh telecom law compliance
5. Misconfiguration treated as security risk

---

## Verification Checklist

- [ ] PostgreSQL connected with SSL
- [ ] Redis session store functional
- [ ] SESSION_SECRET configured (32+ chars)
- [ ] UnwiredLabs API configured (optional)
- [ ] All environment variables in Vercel
- [ ] No credentials in source code
- [ ] Backup procedures documented

---

**Status**: Infrastructure Configuration Complete  
**Deployment**: Production-Ready for Vercel  
**Domain**: rtf-analyzer.police.gov.bd
