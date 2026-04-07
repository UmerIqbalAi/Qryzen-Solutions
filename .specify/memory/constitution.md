# Qryzen Solutions Constitution

## Core Principles

### I. Performance Optimization (NON-NEGOTIABLE)
All 3D scenes and animations must achieve 60 FPS (or higher) on target devices. Use React Three Fiber's `<Suspense>` and `@react-three/drei`'s performance utilities. Implement LOD (Level of Detail) for complex geometries, frustum culling for off-screen objects, and optimize shadow maps. Lazy-load all heavy 3D assets and WebGL contexts. No heavy shaders without GPU profiling approval. Prefer CSS transforms over DOM manipulation for 2D animations on the same page as 3D scenes.

**Rationale**: 3D websites require exceptional performance to maintain user experience and prevent motion sickness. Target market includes enterprise users with high standards.

### II. SEO-First Development
All pages must be fully server-side rendered (SSR) or statically generated (SSG) where possible. 3D components must use React Three Fiber's `<Canvas>` inside `<Suspense>` with proper fallback states. Ensure all critical content (text, images, CTAs) is visible to crawlers without JavaScript. Use `next/head` for metadata, `next/image` for optimized images. Generate sitemap.xml and robots.txt automatically. No route should require client-only rendering.

**Rationale**: Company positioning as global-level enterprise requires maximum SEO visibility and accessibility for B2B discovery.

### III. Design System Compliance (NEON GREEN ACCENT #00ff88)
Strict adherence to brand identity: pure white backgrounds (#ffffff), soft black text (#0a0a0a), neon green accents (#00ff88 - primary) with 85% saturation maximum. Typography: Clean modern sans-serif (system stack). No additional colors without stakeholder approval. 3D scenes respect this palette - emissive materials use only neon green or white. Maintain 4.5:1 contrast ratio minimum.

**Rationale**: Brand differentiation in competitive AI/Cloud market requires visual consistency across all touchpoints.

### IV. 3D Experience Quality Standards
All 3D scenes must degrade gracefully on devices where WebGL is unsupported (show 2D fallbacks). Animations prioritize user comfort: avoid rapid camera movements, provide options to reduce motion. Implement proper cleanup in `useFrame` and `useEffect` cleanup functions. All 3D interactions require user consent (hover, click). Preload critical 3D assets for smoother experience. Use `@react-three/drei`'s `<Preload>` component.

**Rationale**: Enterprise clients expect professional, accessible experiences that work across all device configurations and respect user accessibility needs.

### V. Testing for Interactive Components
All 3D interactive elements require visual regression testing via Percy or Chromatic. Unit test component logic with Jest + React Testing Library. Test touch interactions on mobile devices. Performance testing required: Lighthouse score ≥90 on all pages, First Contentful Paint <2.5s, Time to Interactive <3.5s. Test across Chrome, Firefox, Safari, Edge (desktop and mobile).

**Rationale**: 3D web experiences have many failure modes across browsers and devices. Automated testing catches regressions before they reach production.

### VI. Code Quality & Clean Architecture
Follow Next.js App Router conventions strictly. No pages in `pages/` directory (legacy routing prohibited). All 3D components live in `src/components/3d/` with `.3d.tsx` suffix. Reusable utility functions in `src/lib/`. TypeScript strict mode enabled - no `any` types. ESLint errors fail builds. Pre-commit hooks run tests and linting. Component file size should not exceed 250 lines (extract sub-components).

**Rationale**: Maintainability critical for long-lived marketing website. Clean separation allows designers to work on 3D components independently from business logic.

## 3D & Animation Standards

- **React Three Fiber**: Must use `@react-three/fiber@^8.x` and `@react-three/drei@^9.x`
- **Animation Libraries**: Framer Motion for DOM animations, GSAP for scroll-sync (no conflicting animations with R3F)
- **Asset Management**: All 3D models, textures, and HDR environments stored in `public/3d-assets/`, format: `glb` for models, `webp` for textures
- **Performance Budget**: Total 3D asset size per page ≤5MB, total JavaScript bundle ≤400KB gzipped
- **Accessibility**: All animations respect `prefers-reduced-motion`, provide pause/play controls for continuous animations
- **Mobile Optimization**: Disable complex particle systems on mobile (≤768px width), show simplified versions

## Development Workflow

1. **Design First**: Create visual mockups in Figma for all pages, get stakeholder approval before coding
2. **Performance Planning**: Budget frame time for each 3D scene (16.67ms/frame target)
3. **Red-Green-Refactor**: For all interactive features, write failing tests first
4. **PR Requirements**:
   - Lighthouse CI score ≥90 (all categories)
   - Visual regression tests pass
   - Performance metrics meet budget
   - Design team approves visual changes
   - Mobile responsiveness verified (Chrome DevTools)
5. **Staging Review**: All features deployed to preview URL for stakeholder review before merging to main

## Governance

This constitution governs all Qryzen Solutions website development. Amendments require:
1. Proposal with technical justification explaining why current principle is inadequate
2. Impact analysis on existing codebase and SEO performance
3. Approval from both technical lead and design director
4. Documentation update and team training session
5. Phased rollout with monitoring

All PRs must include "Constitution Check" section verifying compliance with all relevant principles. Non-compliance blocks merge unless exception is approved by project owner.

**Version**: 1.0.0 | **Ratified**: 2026-01-21 | **Last Amended**: 2026-01-21
