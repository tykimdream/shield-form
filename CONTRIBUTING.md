# Contributing to VaultForm

## Git Branch Strategy (Git Flow)

We follow a **Git Flow** branching model with strict separation between development and production.

```
main (production)
 ├── hotfix/*        ← emergency production fixes
 │
develop (integration)
 ├── feature/*       ← new features
 ├── fix/*           ← bug fixes
 ├── refactor/*      ← code improvements
 └── release/*       ← release preparation
```

### Branch Descriptions

| Branch | Purpose | Merges Into | Protected |
|--------|---------|-------------|-----------|
| `main` | Production-ready code. Every commit is a release. | — | Yes |
| `develop` | Integration branch. All features merge here first. | `main` (via release) | Yes |
| `feature/<name>` | New feature development | `develop` | No |
| `fix/<name>` | Bug fixes | `develop` | No |
| `refactor/<name>` | Code refactoring (no behavior change) | `develop` | No |
| `release/<version>` | Release preparation & final QA | `main` + `develop` | No |
| `hotfix/<name>` | Emergency production fixes | `main` + `develop` | No |

### Branch Naming Convention

```
feature/add-form-builder
feature/implement-e2e-encryption
fix/auth-session-expiry
refactor/crypto-module-cleanup
release/1.0.0
hotfix/critical-xss-patch
```

## Commit Convention (Conventional Commits)

Every commit message MUST follow this format:

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting, missing semicolons (no code change) |
| `refactor` | Code restructuring (no feature/fix) |
| `perf` | Performance improvement |
| `test` | Adding or updating tests |
| `chore` | Build process, tooling, dependencies |
| `ci` | CI/CD configuration |
| `security` | Security-related changes |

### Scopes

| Scope | Description |
|-------|-------------|
| `auth` | Authentication system |
| `crypto` | Encryption / cryptography |
| `form` | Form builder & management |
| `api` | API routes |
| `ui` | UI components |
| `db` | Database / Prisma |
| `vault` | Secret management |
| `config` | Configuration files |
| `deploy` | Deployment related |

### Examples

```
feat(form): add drag-and-drop field reordering
fix(crypto): resolve IV generation collision
security(auth): add CSRF token validation
chore(config): update tailwind configuration
docs(api): add API endpoint documentation
```

## Deployment Strategy

| Environment | Branch | URL | Purpose |
|-------------|--------|-----|---------|
| Production | `main` | vaultform.com | Live users |
| Staging | `release/*` | staging.vaultform.com | Pre-release QA |
| Development | `develop` | dev.vaultform.com | Integration testing |
| Preview | `feature/*` | Vercel preview URLs | Feature review |

## Security Rules (PUBLIC REPO)

- **NEVER** commit `.env` files, API keys, secrets, or credentials
- **NEVER** commit `vault/master.key` or `vault/secrets.enc`
- **ALWAYS** use `.env.example` as template (with empty values)
- **ALWAYS** review `git diff --staged` before committing
- Run `git status` to verify no sensitive files are tracked

## Pull Request Process

1. Create feature branch from `develop`
2. Make changes with proper commit messages
3. Push and create PR to `develop`
4. PR must include: description, test plan, security checklist
5. Squash merge to keep clean history

## Contact

For questions or issues: tykimdream@gmail.com
