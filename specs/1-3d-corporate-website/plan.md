# Implementation Plan: 3D Corporate Website

**Branch**: `1-3d-corporate-website` | **Date**: 2026-01-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/1-3d-corporate-website/spec.md`

## Summary

Build a production-ready, premium, interactive corporate website for Qryzen Solutions using Next.js App Router with React Three Fiber for 3D experiences. The website features a particle-based AI globe/brain hero, floating glassmorphism cards, 3D service icons, and scroll-based parallax across 6 pages (Home, About, Services, Portfolio, Careers, Contact). Architecture prioritizes 60fps performance, SEO-first development, and graceful degradation while maintaining strict design system compliance (white background, neon green #00ff88 accent, soft black text).

## Technical Context

**Language/Version**: TypeScript 5.x, Next.js 14.x (App Router)
**Primary Dependencies**: React 18.x, @react-three/fiber@^8.x, @react-three/drei@^9.x, Tailwind CSS 3.x, Framer Motion, GSAP
**Storage**: JSON files for content (Portfolio, Services, Jobs) located in `src/data/`
**Testing**: Jest, React Testing Library, Chromatic/Percy for visual regression, Lighthouse CI for performance
**Target Platform**: Web (Chrome, Firefox, Safari, Edge - latest 2 versions), Mobile (iOS Safari, Chrome Mobile)
**Project Type**: Web application
**Performance Goals**: 60 FPS animations, Lighthouse score ≥90, First Contentful Paint <2.5s, Time to Interactive <3.5s
**Constraints**: 3D asset size ≤5MB per page, JavaScript bundle ≤400KB gzipped, WebGL MUST gracefully degrade to 2D fallbacks
**Scale/Scope**: Corporate marketing website, 6 pages, ~15-20 components, 5MB total initial load budget

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Performance Optimization (Principle I) - PASS
- ✓ 60 FPS target explicitly defined in Performance Requirements (PR-005)
- ✓ Lazy loading strategy included for 3D assets (FR-014)
- ✓ Asset size budgets established (PR-001, PR-002)
- ✓ Frustum culling mentioned in Performance Requirements
- ✓ No heavy shaders without profiling (will enforce during implementation)

### SEO-First Development (Principle II) - PASS
- ✓ Next.js App Router selected (enables SSR/SSG)
- ✓ SEO-friendly HTML structure required (FR-019)
- ✓ Semantic elements and proper heading hierarchy specified
- ✓ Meta tags requirement included in FR-019
- ⚠ REMINDER: Must use `<Suspense>` with Canvas components and provide fallback states

### Design System Compliance (Principle III) - PASS
- ✓ Neon green #00ff88 specified in Design System Requirements (DR-003)
- ✓ White background (#ffffff) required (DR-001)
- ✓ Soft black text (#0a0a0a) required (DR-002)
- ✓ 4.5:1 contrast ratio minimum specified (DR-004)
- ✓ Typography requirements defined (DR-005)

### 3D Experience Quality Standards (Principle IV) - PASS
- ✓ Graceful degradation required (FR-015)
- ✓ `prefers-reduced-motion` support required (FR-016)
- ✓ User comfort prioritized in camera movement requirements (FR-012)
- ⚠ REMINDER: Must implement proper cleanup in useFrame/useEffect
- ⚠ REMINDER: Use @react-three/drei's <Preload> component

### Testing for Interactive Components (Principle V) - PASS
- ✓ Visual regression testing required in Success Criteria (SC-011)
- ✓ Performance testing with Lighthouse specified (SC-006, PR-003)
- ✓ Cross-browser testing required (SC-014)
- ✓ WCAG AA compliance required (SC-011)
- ⚠ ACTION: Need to set up Chromatic/Percy and Lighthouse CI in implementation

### Code Quality & Clean Architecture (Principle VI) - PASS
- ✓ Next.js App Router selected (no pages directory)
- ✓ 3D components will use `.3d.tsx` suffix per constitution
- ✓ TypeScript should be configured with strict mode
- ✓ Component file size limit of 250 lines will be enforced
- ⚠ ACTION: Set up ESLint and pre-commit hooks during Phase 1

**All constitution checks PASS. No major violations. Some reminders and actions noted for implementation phase.**

## Project Structure

### Documentation (this feature)

```text
specs/1-3d-corporate-website/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Home page
│   ├── about/
│   │   └── page.tsx            # About page
│   ├── services/
│   │   └── page.tsx            # Services page
│   ├── portfolio/
│   │   └── page.tsx            # Portfolio page
│   ├── careers/
│   │   └── page.tsx            # Careers page
│   └── contact/
│       └── page.tsx            # Contact page
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation component
│   │   └── Footer.tsx          # Footer component
│   │
│   ├── 3d/                     # 3D components (must use .3d.tsx suffix)
│   │   ├── HeroGlobe.3d.tsx    # AI Globe/Brain for homepage
│   │   ├── ServiceIcon.3d.tsx  # Rotating icon for services
│   │   ├── Timeline.3d.tsx     # 3D timeline for about page
│   │   ├── ProjectCarousel.3d.tsx  # 3D carousel for portfolio
│   │   ├── JobCard.3d.tsx      # Floating job cards
│   │   └── NetworkBG.3d.tsx    # AI network background
│   │
│   └── ui/
│       ├── Button.tsx          # CTA buttons
│       ├── Card.tsx            # Glassmorphism cards
│       ├── ServiceCard.tsx     # Service card wrapper
│       └── ContactForm.tsx     # Contact form
│
├── lib/
│   ├── hooks/
│   │   ├── useScroll.ts       # Scroll position tracking
│   │   └── useReducedMotion.ts # Reduced motion detection
│   │
│   ├── utils/
│   │   ├── performance.ts      # Performance monitoring
│   │   └── 3d-helpers.ts       # 3D utility functions
│   │
│   └── constants/
│       ├── services.ts         # Services data
│       ├── portfolio.ts        # Portfolio projects
│       └── jobs.ts             # Job openings
│
├── data/
│   ├── services.json           # Service definitions
│   ├── portfolio.json          # Portfolio projects
│   └── jobs.json               # Job openings
│
├── styles/
│   └── globals.css             # Global styles with Tailwind
│
└── types/
    └── index.ts                # TypeScript types

public/
├── 3d-assets/                  # 3D models and textures
│   ├── globe.glb               # AI Globe model
│   ├── icons/                  # Service icons
│   ├── textures/               # Optimized textures (webp)
│   └── environments/           # HDR environment maps
│
└── images/                     # Static images
    └── fallback-hero.jpg       # Fallback for 3D scenes

tests/
├── unit/                       # Unit tests
│   └── components/
│       └── ui/                 # Test UI components
│
├── integration/                # Integration tests
│   └── navigation.test.tsx     # Navigation flow tests
│
└── visual/                     # Visual regression tests
    └── hero.test.tsx           # 3D hero visual tests

cypress/                        # E2E tests (optional)
└── e2e/
    └── flow.cy.ts              # User flow tests

.config/
├── eslint.json                 # ESLint configuration
├── jest.config.js              # Jest configuration
└── lighthouseci.json           # Lighthouse CI config
```

**Structure Decision**: Selected Option 2: Web application. The structure follows Next.js App Router conventions with strict separation: 3D components in `src/components/3d/` with `.3d.tsx` suffix (per constitution), UI components in `src/components/ui/`, and static data in `src/data/` and `public/`. Performance-critical 3D assets isolated in `public/3d-assets/` for optimized delivery.

## Complexity Tracking

**All constitution requirements satisfied. No complexity exemptions needed.**

Primary challenges identified for implementation monitoring:
- 3D Performance: Maintaining 60fps with complex particle systems requires aggressive optimization
- SEO Balance: Server-side rendering 3D scenes while maintaining interactive fidelity
- Cross-device: Ensuring consistent experience across desktop (WebGL), mobile (fallback), and reduced motion settings
- Asset Pipeline: Managing lazy loading, preloading, and fallback strategies for 3D content

## Phase 0: Research & Clarifications

### Research Tasks

**Priority 1: Performance Optimization Strategy**
- Research optimal React Three Fiber configurations for 60fps target
- Investigate Instancing and GPU instancing for particle systems
- Study frustum culling and LOD techniques for web 3D
- Document best practices for lazy loading and code splitting with React Three Fiber

**Priority 2: SEO & Hydration Strategy**
- Research optimal SSR patterns for React Three Fiber scenes
- Investigate fallback strategies for crawlers vs interactive clients
- Study use of `<Suspense>` boundaries for 3D components
- Document metadata strategies for SEO with dynamic 3D content

**Priority 3: 3D Asset Pipeline**
- Research optimal model formats (glb vs gltf) and compression
- Investigate texture optimization workflows (webp, texture atlases)
- Study HDR environment map optimization for three.js
- Document 3D model preloading and caching strategies

**Priority 4: Animation Performance**
- Research GSAP vs Framer Motion integration with React Three Fiber
- Study scroll-sync techniques without blocking main thread
- Investigate RAF (requestAnimationFrame) optimization patterns
- Document best practices for camera animation and parallax

**Priority 5: Mobile & Accessibility**
- Research WebGL feature detection and fallback strategies
- Study reduced motion API implementation patterns
- Investigate touch interactions for 3D scenes on mobile
- Document progressive enhancement strategies for low-end devices

### Expected Outcomes

Each research task will produce:
- **Decision**: Specific approach or technology chosen
- **Rationale**: Why this approach best meets requirements
- **Implementation Guidance**: Concrete patterns and code examples
- **Alternative Comparison**: Trade-offs of other options considered

All findings consolidated in `research.md` for reference during implementation.

## Phase 1: Design & Contracts

### Data Model

**Page Entity**
```typescript
interface Page {
  id: string;           // unique identifier
  route: string;        // URL route (e.g., "/about")
  title: string;        // Page title
  template: string;     // Template type (home, about, services, etc.)
  seo: {
    title: string;      // Meta title
    description: string; // Meta description
    keywords: string[]; // SEO keywords
  };
  sections: Section[];  // Page sections
}
```

**Service Entity**
```typescript
interface Service {
  id: string;
  name: string;         // Display name
  description: string;  // Full description
  shortDescription: string; // Hero section blurb
  iconType: string;     // 3D icon identifier
  technologies: string[]; // Tech stack mentioned
  useCases: string[];   // Example applications
  orderIndex: number;   // Sort order
  featured: boolean;    // Highlighted on homepage
}
```

**PortfolioProject Entity**
```typescript
interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  services: string[];   // Related service IDs
  technologies: string[]; // Tech stack used
  outcomes: string[];   // Results achieved
  startDate: string;    // ISO date
  endDate: string;      // ISO date
  featuredImage: string; // Image path
  caseStudyUrl?: string; // Optional case study link
  featured: boolean;    // Highlighted on homepage
}
```

**JobOpening Entity**
```typescript
interface JobOpening {
  id: string;
  title: string;
  department: string;   // Engineering, AI, Cloud, etc.
  location: string;     // Office or remote
  type: string;         // Full-time, contract
  experience: string;   // Junior, Mid, Senior
  requirements: string[];
  responsibilities: string[];
  benefits: string[];
  postedDate: string;   // ISO date
  isActive: boolean;
}
```

**ContactSubmission Entity**
```typescript
interface ContactSubmission {
  id: string;           // Generated on submission
  name: string;
  email: string;        // Validated format
  company: string;      // Optional
  requirements: string; // Project description
  submittedAt: string;  // ISO datetime
  status: 'new' | 'reviewed' | 'contacted';
  serviceInterest?: string[]; // Derived from requirements
}
```

### API Contracts

**GET /api/services** - Retrieve all services
- Input: None
- Output: `Service[]`
- Status: 200 OK

**GET /api/services/:id** - Retrieve specific service
- Input: `id: string`
- Output: `Service`
- Status: 200 OK, 404 Not Found

**GET /api/portfolio** - Retrieve portfolio projects
- Input: Optional query params: `featured=true`, `limit=10`
- Output: `PortfolioProject[]`
- Status: 200 OK

**GET /api/portfolio/:id** - Retrieve specific project
- Input: `id: string`
- Output: `PortfolioProject`
- Status: 200 OK, 404 Not Found

**GET /api/jobs** - Retrieve active job openings
- Input: Optional query params: `department`, `type`
- Output: `JobOpening[]` (only active positions)
- Status: 200 OK

**POST /api/submit-contact** - Submit contact form
- Input: `ContactSubmission` (without id, submittedAt, status)
- Validation:
  - Name: required, min 2 characters, max 100
  - Email: required, valid email format
  - Company: optional, max 100 characters
  - Requirements: required, min 10 characters, max 5000
- Output: `{ success: true, id: string }`
- Status: 201 Created, 400 Bad Request (validation errors), 500 Server Error

**GET /api/health** - Health check endpoint
- Input: None
- Output: `{ status: 'healthy', timestamp: string, version: string }`
- Status: 200 OK

### Quick Start Guide

**Prerequisites**:
- Node.js 18.x or higher
- npm or yarn package manager
- Git

**Installation**:
```bash
# Clone repository
git clone <repository-url>
cd qryzen-website

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

**Environment Variables**:
```env
# Email configuration for contact form
EMAIL_SERVICE=<your-email-service>
EMAIL_USER=<your-email>
EMAIL_PASS=<your-password>
EMAIL_TO=<recipient-email>

# Analytics (optional)
NEXT_PUBLIC_ANALYTICS_ID=<your-analytics-id>

# Feature flags
NEXT_PUBLIC_ENABLE_3D=true
```

**Development Workflow**:
```bash
# Run in development mode (hot reload)
npm run dev

# Run tests
npm test
npm run test:watch

# Run visual regression tests
npm run test:visual

# Build for production
npm run build

# Start production server
npm start

# Run Lighthouse CI
npm run test:lighthouse
```

**Adding Content**:
- **Services**: Edit `src/data/services.json`
- **Portfolio**: Edit `src/data/portfolio.json`
- **Jobs**: Edit `src/data/jobs.json`
- **3D Assets**: Place in `public/3d-assets/` directory

**Deployment**:
The website is optimized for deployment on Vercel (native Next.js support):
```bash
# Deploy to Vercel
vercel
```

Alternative platforms: Netlify, AWS Amplify, or traditional Node.js hosting.

## Phase 2 Preparation Notes

**For `/sp.tasks` command**:

The tasks will be organized by user story to enable independent implementation:

1. **Setup Infrastructure** (Shared - must complete first):
   - Initialize Next.js project with App Router
   - Configure TypeScript with strict mode
   - Set up Tailwind CSS with brand colors
   - Install and configure React Three Fiber + Drei
   - Set up testing framework (Jest, Testing Library)
   - Configure ESLint and pre-commit hooks
   - Set up Lighthouse CI

2. **User Story 1 - Discover Core Services** (P1):
   - Build Home page structure
   - Implement Hero3D component with AI globe/brain
   - Add headline and subtext with proper SEO
   - Create ServiceCard components
   - Implement scroll animations
   - Add "Get a Quote" and "View Portfolio" CTAs

3. **User Story 2 - Evaluate Company Credibility** (P1):
   - Build About page with 3D timeline
   - Create floating glassmorphism cards
   - Build Portfolio page with 3D carousel
   - Implement modal for case study details
   - Add Portfolio data structure

4. **User Story 3 - Initiate Business Inquiry** (P2):
   - Build Contact page with NetworkBG
   - Implement ContactForm component
   - Create API endpoint for form submission
   - Add form validation and error handling
   - Implement success/error states

5. **User Story 4 - Explore Career Opportunities** (P3):
   - Build Careers page with JobCard3D
   - Create Jobs data structure
   - Implement job detail views

**Cross-cutting concerns** (will be added as separate tasks):
- Performance optimization and monitoring
- SEO implementation and meta tags
- Accessibility testing and fixes
- Cross-browser testing
- Mobile responsiveness verification
- Visual regression testing setup
- 3D fallback implementation
- Reduced motion support
- Asset optimization pipeline

**Implementation Order Recommendation**:
1. Setup shared infrastructure (all tests, linting, CI)
2. Implement Home page (Hero3D + services preview)
3. Implement About + Portfolio pages (credibility signals)
4. Implement Contact page (lead generation)
5. Implement Careers page (lower priority)
6. Add cross-cutting features (SEO, performance, accessibility)

## Next Steps

1. **Run `/sp.tasks`** to generate task breakdown and dependencies
2. **Begin Red phase** - Create tests for each component
3. **Implement components** following Red-Green-Refactor cycle
4. **Performance optimization** throughout implementation
5. **Stakeholder review** at milestones: Home complete, About+Portfolio complete, all pages complete
