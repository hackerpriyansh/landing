# Boutique Digital Consultancy Platform - "Landing"
### High-Performance Next.js 14+ | GSAP Cinema | Multi-Device Liquid Architecture

This project is an elite, high-fidelity landing page for a premium consultancy, optimized for cinematic motion, multi-language support (English/Korean), and pixel-perfect responsiveness across all scales.

---

## 🏛 Core Architecture

### 1. The "Liquid" Motion Engine
- **Lenis + GSAP ScrollTrigger**: Powering a high-inertia, "weighty" smooth scroll (`0.08` lerp) with hardware-accelerated snapping.
- **Section Snapping**: Desktop-exclusive vertical snap-locking (`power2.inOut`) for a sequence-driven brand story.
- **Mobile Free-Scroll**: Optimized native-touch scrolling for handheld devices (<768px).

### 2. Four-Tier Responsive Layout
We use a prioritized CSS architecture (Tiered Media Queries) to maintain boutique design integrity:
- **Tier 1: Smartphone (<768px)**: Vertical editorial stacking (Visual-First, Text-Second), 5.2rem headings, and 15vh header-clearance.
- **Tier 2: Tablet (768px - 1024px)**: Side-by-side "Horizon" layout with balanced mobile typographic safe-areas.
- **Tier 3: Desktop (1024px - 2000px)**: The standard "Global Growth Partner" hierarchy with 8rem+ typography.
- **Tier 4: Ultra-Wide (2000px+)**: Massive 16rem cinematic typography, 15% frame gutters, and 80px high-visibility background grids.

### 3. Boutique Visual Language
- **Typography**: 
  - **AMLombardia (Italic)**: Custom-font heading signature.
  - **Poppins (Sans)**: Primary interface and subtext typeface.
- **Grid Texture**: A sophisticated pink-background grid (`background-size: 40px` desktop / `80px` 4k) with high-density alpha-visuals.
- **Alpha-Transparency Video**: Hardware-accelerated `.webm` (and `.mov` fallback) for high-impact partner branding.

---

## 📱 Mobile & Tablet UX Protocols
- **Full-Screen Menu Overlay**: Dark-mode glassmorphism (40px blur) with a centered-logo signature and left-aligned close toggle.
- **Interaction Fidelity**: All interactive elements (Hamburger, Close-X, Language Switcher) feature an invisible **48px min-hit-area** for effortless handheld navigation.
- **Hardware-Accelerated UI**: The `html.menu-open` global state suppresses background visuals (TopBar, Hero content) to provide zero visual noise during menu expansion.
- **100vw Isolation**: Strict CSS priority rules eliminate horizontal gaps and "white-margins" on iPhones and high-density Android devices.

---

## 🛠 Features & Localization
- **Next-intl i18n**: Full `en` (English) and `ko` (Korean) support via `messages/*.json`.
- **Motion-Synchronized Sticky Header**: Header background pivots from transparent to solid white based on high-accuracy **ScrollTrigger** detection (>40px).
- **High-Contrast Brand Builders**: State-aware `ProjectButton` (isWhite prop) and white `.hero-headline` overrides for the dark partner-mission panel.

---

## 🚀 Getting Started
1. **Install Dependencies**: `npm install`
2. **Launch Dev Server**: `npm run dev`
3. **Optimized Access**:
   - English: `http://localhost:3000/en`
   - Korean: `http://localhost:3000/ko`

## 📍 Directory Breakdown
- `/app/[locale]` - Localized routes & global CSS engine.
- `/components/layout` - `Header`, `TopBar`, and `SmoothScroll` (Lenis/GSAP).
- `/components/sections` - Cinematic UI sections (`Hero`, `BrandBuilders`).
- `/components/ui` - Boutique-grade primitives (`ProjectButton`).
- `/public` - Optimized assets, `.webm` cinematography, and custom `.ttf` fonts.

---
> [!IMPORTANT]
> **AESTHETICS NOTE**: This project enforces a strict "Boutique Portfolio" design system. Avoid ad-hoc styling. All layout-critical changes must be made within the prioritized media query tiers in `globals.css` to maintain cross-device fidelity.
