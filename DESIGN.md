# DESIGN SYSTEM: SPA ALPHA RECOVERY

## 1. Visual World & Creative Direction
- **Identity**: Ultra-luxury Private Wellness Sanctuary & Thermal Recovery.
- **Palette**: Deep volcanic charcoal (`#050608`, `#101217`), refined metallic gold & champagne (`#C6A15B`, `#E2C786`, deep `#9E783A`, muted `#B49A68`, bronze `#76572D`), illuminated thermal turquoise (`#12E6C8`, `rgba(18, 230, 200, 0.12)`).
- **Mood**: Cinematic, secluded, tactile, warm candlelit ambiance with dark stone architecture.
- **Typography**:
  - Hero & Display Headings: `'Cinzel', serif` (Roman monumental elegance, refined tracking `0.04em` to `0.08em`).
  - Editorial Accents & Quotations: `'Cormorant Garamond', Georgia, serif` (warm, sophisticated, poetic).
  - Body & UI Controls: `'Plus Jakarta Sans', system-ui, sans-serif` (high legibility, balanced geometry).

## 2. Spatial Scale & Proportions
- **Container**: Max width `1280px` centered with equal gutter margins (`clamp(1.25rem, 5vw, 4rem)`).
- **Vertical Rhythm**: Section padding `clamp(5rem, 10vw, 8rem)` on desktop, `4rem` on mobile.
- **Hero**: `100svh` with right-weighted photographic focus preserving the turquoise jacuzzi and candles, left-aligned typography protected by a tailored multi-stop gradient scrim.

## 3. Motion System (Emil Kowalski Philosophy)
- **Curves**:
  - Snappy Out: `cubic-bezier(0.16, 1, 0.3, 1)` for entrances, drawers, and modal overlays.
  - Smooth Physical: `cubic-bezier(0.22, 1, 0.36, 1)` for cards, hovers, and transforms.
- **Feedback**:
  - Buttons `:active`: `transform: scale(0.97)` with instant response.
  - Service Cards: `translateY(-5px)` lift + image zoom `1.03` inside an overflow-hidden mask.
  - Modals: Enter from `opacity: 0; transform: scale(0.96)` to `opacity: 1; transform: scale(1)` without jarring jumps.
- **Accessibility**: Full `@media (prefers-reduced-motion: reduce)` override disabling non-critical movement.

## 4. Components & Interactive Surfaces
1. **Floating Scrim Navbar**: Frosted glassmorphism (`backdrop-filter: blur(16px)`), dynamic elevation on scroll, accessible mobile drawer.
2. **Hero Sanctuary**: Fullscreen visual canvas with subtle caustics pulse, high-contrast typography, dual CTAs, and scroll beacon.
3. **Curated Service Cards**: 4 responsive cards (Jacuzzi, Sauna, Zona de Descanso, Masajes) with dark stone frames, gold hairline dividers, and interactive "Saber más" detail triggers.
4. **Asymmetric Experience Gallery**: Dual-column architecture highlighting private facilities, key pillars, and an interactive ambient relaxation player.
5. **Interactive Testimonial Carousel**: Swipeable, keyboard-accessible client reviews with star ratings and authentic quotes.
6. **Luxury Reservation Modal & Direct WhatsApp Engine**: Real-time form validating service, date, time slot, and guest count with formatted direct message dispatch and confirmation toasts.
