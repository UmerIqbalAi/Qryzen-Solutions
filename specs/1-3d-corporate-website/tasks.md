---
description: "Task list for Qryzen Solutions 3D corporate website implementation"
---

# Tasks: 3D Corporate Website

**Input**: Design documents from `/specs/1-3d-corporate-website/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Initialize Next.js project with App Router, TypeScript, and Tailwind CSS (`src/`)
- [X] T002 Install and configure React Three Fiber, Drei, Framer Motion, and GSAP dependencies
- [X] T003 [P] Configure ESLint, Prettier, and pre-commit hooks for code quality
- [X] T004 [P] Setup testing infrastructure (Jest, React Testing Library, Lighthouse CI)
- [X] T005 Create 3D asset directory structure (`public/3d-assets/`) and optimized utility functions (`src/lib/utils/3d-helpers.ts`)
- [X] T006 Define global design system tokens (colors, fonts) in `tailwind.config.ts` and `src/styles/globals.css`
- [X] T007 Create base Layout components (`src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`)

---

## Phase 2: User Story 1 - Discover Core Services (Priority: P1)

**Goal**: Deliver homepage with 3D hero and clear service offerings

**Independent Test**: Verify homepage loads with "Engineering Intelligent Digital Solutions" headline and services list

- [X] T008 [US1] Implement `HeroGlobe.3d.tsx` with particle-based AI visualization
- [X] T009 [US1] Create homepage structure (`src/app/page.tsx`) with Hero section and headlines
- [X] T010 [US1] [P] Create `ServiceCard.tsx` component with hover effects
- [ ] T011 [US1] [P] Implement `ServiceIcon.3d.tsx` to render 3D icons for each service
- [X] T012 [US1] Create Services data file (`src/data/services.json`)
- [X] T013 [US1] Integrate 3D services grid into homepage below fold
- [X] T014 [US1] Implement "Get a Quote" and "View Portfolio" CTA buttons calling navigation
- [ ] T015 [US1] Add visual regression tests for Hero3D and ServiceCard components

---

## Phase 3: User Story 2 - Evaluate Company Credibility (Priority: P1)

**Goal**: Build trust through About and Portfolio pages

**Independent Test**: Navigate to /portfolio and verify project carousel works

- [X] T016 [US2] Implement `Timeline.3d.tsx` for About page history visualization
- [X] T017 [US2] Create glassmorphism Card components for Mission/Vision/Values
- [X] T018 [US2] Build About page (`src/app/about/page.tsx`) integrating timeline and cards
- [X] T019 [US2] Create Portfolio data file (`src/data/portfolio.json`)
- [X] T020 [US2] Implement `ProjectCarousel.3d.tsx` with animated transitions
- [X] T021 [US2] Build Portfolio page (`src/app/portfolio/page.tsx`) with carousel
- [X] T022 [US2] Implement Case Study modal/detail view with expanded project info
- [X] T023 [US2] Build Services detail page (`src/app/services/page.tsx`) with expanded content

---

## Phase 4: User Story 3 - Initiate Business Inquiry (Priority: P2)

**Goal**: Enable lead capture through contact form

**Independent Test**: Submit valid contact form and verify success message

- [X] T024 [US3] Implement `NetworkBG.3d.tsx` for Contact page background
- [X] T025 [US3] Create `ContactForm.tsx` with validation (Name, Email, Requirements)
- [X] T026 [US3] Build Contact page (`src/app/contact/page.tsx`) with network background
- [X] T027 [US3] Create API route (`src/app/api/submit-contact/route.ts`) for form handling
- [X] T028 [US3] Link "Get a Quote" CTAs globally to Contact page

---

## Phase 5: User Story 4 - Explore Career Opportunities (Priority: P3)

**Goal**: Show job openings to attract talent

**Independent Test**: View job listings on Careers page

- [ ] T029 [US4] Create Jobs data file (`src/data/jobs.json`)
- [ ] T030 [US4] Implement `JobCard.3d.tsx` with floating depth effect
- [ ] T031 [US4] Build Careers page (`src/app/careers/page.tsx`) with 3D job cards
- [ ] T032 [US4] Add application CTA to job cards

---

## Phase 6: Final Polish & Optimization

**Purpose**: Ensure performance and SEO goals are met

- [ ] T033 Implement SEO metadata (title, description, OG tags) for all pages
- [ ] T034 Optimize 3D assets (GLB compression, texture resizing)
- [ ] T035 Audit and fix accessibility issues (ARIA labels, keyboard nav)
- [ ] T036 Verify mobile responsiveness and 3D fallback behavior
- [ ] T037 Run final Lighthouse audit and optimize to score ≥90
