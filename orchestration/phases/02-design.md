# Phase 2: Design — VaultForm

**Status:** Completed
**Owner:** Designer

## Design System

### Foundation
- **Framework:** Tailwind CSS + shadcn/ui
- **Theme:** Clean, minimal, trust-inspiring (blues + slate)
- **Typography:** Inter (system font stack fallback)
- **Icons:** Lucide React

### Color Palette
```
Primary:    blue-600 (#2563EB)  — Trust, security
Secondary:  slate-700 (#334155) — Professional
Accent:     emerald-500 (#10B981) — Success, encryption active
Warning:    amber-500 (#F59E0B) — Caution
Danger:     red-500 (#EF4444) — Errors, destructive actions
Background: white / slate-50
```

### Key Screens
1. **Landing Page** — Hero + features + pricing + CTA
2. **Auth Pages** — Login / Sign Up (minimal, centered card)
3. **Dashboard** — Sidebar layout, form list with stats
4. **Form Builder** — Left panel (field types) + Center (canvas) + Right (field settings)
5. **Public Form** — Clean, centered, branded form
6. **Responses** — Table view with decrypt button, CSV export

### Component Hierarchy
```
Layout
├── Sidebar (dashboard navigation)
├── Header (breadcrumbs, user menu)
└── Content Area
    ├── Form Builder
    │   ├── FieldPalette (available field types)
    │   ├── FormCanvas (active fields, drag-to-reorder)
    │   └── FieldSettings (selected field properties)
    ├── Form List (cards with title, response count, status)
    └── Response Table (decrypted data display)
```

### Responsive Breakpoints
- Mobile: < 768px (stacked layout, hamburger menu)
- Tablet: 768px - 1024px (collapsible sidebar)
- Desktop: > 1024px (full sidebar + content)

## Gate Criteria — PASSED
- [x] Design system consistency check
- [x] Accessibility compliance plan (WCAG 2.1 AA)
- [x] Responsive design coverage defined
