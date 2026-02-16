# Phase 3: Development — VaultForm

**Status:** In Progress
**Owner:** Developer

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **UI:** Tailwind CSS + shadcn/ui + Lucide icons
- **Database:** SQLite (dev) → PostgreSQL (prod) via Prisma ORM
- **Auth:** NextAuth.js v5 (credentials provider)
- **Encryption:** Web Crypto API (browser) + Node.js crypto (server)
- **Payments:** Stripe (future)
- **Deployment:** Vercel

## Implementation Phases

### Phase 2A: Foundation
- [x] Next.js project setup
- [x] Git strategy and repo connection
- [x] .gitignore and security configuration
- [ ] Vault security system
- [ ] Prisma schema and DB
- [ ] NextAuth.js authentication
- [ ] E2E encryption module

### Phase 2B: Core Features
- [ ] shadcn/ui component library
- [ ] Form builder UI (create/edit fields)
- [ ] Form CRUD API routes
- [ ] Public form page (response submission)
- [ ] Response dashboard (decrypt + display)

### Phase 2C: Polish
- [ ] Dashboard layout with sidebar
- [ ] Landing page
- [ ] CSV export
- [ ] Form publish/unpublish
- [ ] Response statistics
- [ ] Responsive design

## Security Checklist
- [ ] No secrets in codebase (git-secret scan)
- [ ] CSRF protection on all mutations
- [ ] Input sanitization (XSS prevention)
- [ ] SQL injection prevention (Prisma parameterized queries)
- [ ] Rate limiting on auth endpoints
- [ ] E2E encryption verified (server never sees plaintext)

## Gate Criteria
- [ ] All features implemented per spec
- [ ] Code review passed
- [ ] Lint and type-check clean
- [ ] No secrets in codebase
