# Website Format & Animation Locations

Quick reference for the Wade Enterprise Global LLC site structure and where animations and interactions live.

---

## Site Format (Structure)

- **Skip link**  
  "Skip to main content" – visually hidden until focused; links to `#main-content`. On all pages.

- **Header (sticky)**  
  Logo (left), slogan (center), nav links (center), then Pre-order dropdown + Schedule IT services + Join us (right). One row; on small screens the slogan hides and nav becomes a hamburger menu.

- **Main content (index)**  
  `<main id="main-content">` with sections in order:
  1. **Hero** (`#home`) – Headline "Building futures, one victor at a time.", subtitle, Get in touch CTA.
  2. **Who we serve** (`#who-we-serve`) – 2-card grid: Young adults, Veterans.
  3. **What we do** (`#what-we-do`) – 2-card grid: Job training, Housing & pods.
  4. **Get involved** (`#contact`) – Intro text and Get in touch button.

- **Contact modal**  
  Overlay + dialog (role="dialog", aria-labelledby). Form: reason, name, email, message. Opens from hero CTA, contact section button, footer "Get in touch", or URL `?consult=...`. Focus trap and Escape to close.

- **Footer**  
  Brand, slogan, links (IT Services, Pre-order, Get in touch, Privacy, Terms, Disclosure), copyright.

- **Other pages**  
  `it-services.html`, `privacy.html`, `terms.html`, `disclosure.html`: same header (with nav on IT services; "Back to Home" on legal pages), then `<main id="main-content">` with `.legal-content` (h1, legal-updated, sections with h2/p). Same design tokens and typography (Outfit for headings).

- **Layout and design system**  
  Content max-width ~1100px. CSS variables in `styles.css` (`:root`): colors (navy, primary, accent, accent-soft, accent-glow), spacing, radii, typography (`--font-sans`, `--font-display`). Fonts: Plus Jakarta Sans (body), Outfit (headings).

---

## Animation & Interaction Locations

| What | Where | Type |
|------|--------|------|
| **Skip link** | Top of body (all pages) | **CSS**: off-screen until `:focus`; **HTML**: `<a href="#main-content" class="skip-link">`. |
| **Dropdown (Pre-order / IT)** | Header buttons | **JS**: toggles `.open` on click; **CSS**: chevron rotate, menu opacity/translate. |
| **Hamburger menu** | Nav (mobile) | **JS**: toggles `.active` on `.header-nav-wrap` and `.hamburger`; **CSS**: middle line fades, top/bottom rotate to X. |
| **Hero reveal** | Hero section | **JS**: `IntersectionObserver` adds `.reveal`; **CSS**: title/subline opacity + translateY. |
| **Scroll reveal (cards)** | Who we serve / What we do pillar cards | **JS**: `IntersectionObserver` adds `.visible` with staggered `data-stagger-index` delay (80ms per card); **CSS**: opacity + translateY, transition-delay. |
| **Pillar card hover** | `.pillar-card` | **CSS**: `translateY(-4px)`, stronger box-shadow, left border accent color. |
| **Button hover / focus** | Header and CTA buttons, .btn-submit | **CSS**: hover translateY(-1px); **focus-visible**: outline + box-shadow (accent-soft). |
| **Nav link hover / active** | `.nav-links a` | **CSS**: background on hover; `.active` for current section. |
| **Back to top** | `.back-to-top` | **JS**: toggles `.visible` when scrollY > 400; **CSS**: opacity, visibility, translateY(12px→0) when visible. |
| **Contact modal open/close** | `.contact-modal` | **JS**: open/close add/remove `.open`, focus trap, Escape key; **CSS**: backdrop opacity, content scale(0.95→1) + opacity. |
| **Smooth scroll** | In-page nav links | **JS**: `scrollIntoView({ behavior: 'smooth' })`. **CSS**: `html { scroll-behavior: smooth }`. |
| **Reduced motion** | Global | **CSS**: `@media (prefers-reduced-motion: reduce)` – short/disabled transitions, no scroll-behavior smooth, no hover transform on cards. **JS**: no stagger delay when reduced-motion. |

---

## File Reference

- **Styles**: `styles.css` – design tokens, layout, components, reduced-motion block, responsive breakpoints (768px, 480px).
- **Script**: `script.js` – active section, smooth scroll, contact modal (open/close, focus trap, form mailto), consult param, hamburger, dropdowns, scroll reveal with stagger.
- **Deployment**: See `DEPLOYMENT_GUIDE.md` (e.g. GitHub Pages).

---

*Last updated: February 2026*
