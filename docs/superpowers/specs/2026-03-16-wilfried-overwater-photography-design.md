# Wilfried Overwater Photography — Website Redesign Spec

**Date:** 2026-03-16
**Chosen design:** Version C — Immersive & Full-Screen
**Status:** Approved for implementation

---

## Context

The existing site at wilfriedoverwater.nl is approximately 20 years old and relies entirely on Adobe Flash for its photo galleries. Flash has been dead since 2020, meaning the entire gallery content is inaccessible to all modern visitors. The site also has no mobile support and an outdated layout. This redesign replaces Flash with a modern static HTML/CSS/JS site that fully works on all devices.

---

## Design Direction: Version C — Immersive & Full-Screen

Photography takes over the entire screen. Minimal UI is overlaid on edge-to-edge images. The website disappears — only the work remains. Maximum visual impact.

**Visual characteristics:**
- Deep black background (`#0a0a0a`)
- Full-viewport hero images on every gallery page
- Floating transparent navigation bar over images
- Smooth fade/crossfade transitions between photos (200–300ms)
- Minimal text — only what is necessary
- Dot indicators for slideshow position
- Previous/next arrow controls
- Category strip at the bottom of the home page

---

## Pages (9 total)

| Page | Content |
|------|---------|
| `index.html` | Full-screen hero slideshow cycling through best photos across all categories. Category strip at bottom links to each gallery. |
| `portraits.html` | Full-screen slideshow of portrait photos |
| `interiors.html` | Full-screen slideshow of interior photos |
| `flowers.html` | Full-screen slideshow of flowers & plants photos |
| `stills.html` | Full-screen slideshow of still life photos |
| `praxis.html` | Full-screen background image + text overlay about the praxis |
| `studio.html` | Full-screen background image + text overlay about the studio |
| `route.html` | Map/directions page with full-screen background |
| `contact.html` | Full-screen background + contact form (Formspree) + phone/email |

---

## Technical Specification

**Stack:** Static HTML + CSS + Vanilla JavaScript
**No build tools, no frameworks, no server required**
**Hosting:** Any static host (Netlify, GitHub Pages, etc.)

### File Structure

```
wilfried_website/
├── index.html
├── portraits.html
├── interiors.html
├── flowers.html
├── stills.html
├── praxis.html
├── studio.html
├── route.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   └── gallery.js
├── images/
│   ├── logo.png          (original circular W logo)
│   ├── portraits/        (portrait photos)
│   ├── interiors/        (interior photos)
│   ├── flowers/          (flowers & plants photos)
│   ├── stills/           (still life photos)
│   ├── praxis/           (praxis photos)
│   ├── studio/           (studio photos)
│   └── home/             (hero images for homepage)
└── design-options/       (saved alternative designs for reference)
```

### Navigation

- Fixed transparent header, always visible over images
- Logo (circular W PNG) top-left, links to home
- "WILFRIED OVERWATER" name + "FOTOGRAFIE" subtitle next to logo
- Navigation links: Portraits · Interiors · Flowers & Plants · Stills · Praxis · Studio · Route · Contact
- Active page highlighted with a subtle underline
- On mobile: hamburger menu that reveals full-screen nav overlay

### Gallery / Slideshow Behaviour

- Images fill 100vw × 100vh (`object-fit: cover`)
- Keyboard navigation: ← → arrow keys
- Click/tap left half = previous, right half = next
- Dot indicators bottom-centre show current position
- Auto-advance every 5 seconds (pauses on hover/touch)
- Smooth CSS crossfade transition (opacity, 250ms ease)
- Images lazy-loaded; first image eager-loaded for fast LCP
- Placeholder images from Unsplash until real photos are provided

### Contact Form

- Fields: Name, Email, Subject, Message
- Submitted via Formspree (`https://formspree.io/f/{id}`)
- Client-side required-field validation before submit
- Success/error state shown inline (no page reload)

### Gallery Details

- **Image count per gallery:** 8–12 placeholder images per category; real count determined when photographer supplies images
- **Dot indicators:** shown when ≤15 images; hidden and replaced by `3 / 12` text counter when more than 15
- **Mobile breakpoint:** `768px` — below this, hamburger menu replaces nav links
- **Category strip (homepage):** horizontal row of text labels at the bottom (`PORTRAITS · INTERIORS · FLOWERS & PLANTS · STILLS · PRAXIS · STUDIO`), each clicking through to the relevant gallery page
- **Gallery back navigation:** each gallery page shows a subtle `← All work` link top-left (below nav) to return to homepage; a category switcher dropdown on desktop allows jumping directly to another gallery
- **Image loading state:** black background shows by default; images fade in with `opacity 0→1` over 300ms once loaded; a subtle pulsing shimmer placeholder is shown while loading
- **Transitions scope:** crossfade applies within slideshows only; page-to-page navigation is an instant load (no page transition animation)
- **`prefers-reduced-motion`:** disables auto-advance, crossfade becomes instant cut, shimmer animation disabled
- **WebP conversion:** images are provided as JPG/PNG; developer converts manually using `cwebp` or Squoosh; `<picture>` element used with WebP source + JPG fallback
- **Browser targets:** latest 2 versions of Chrome, Firefox, Safari, Edge — no IE support required

### Page Descriptions

- **Praxis:** Wilfried's photography practice/studio space — shows location info, a background photo of the space, brief description
- **Route:** Directions to the studio — shows address, embedded Google Map (iframe), background photo

### SEO & Meta

Each page includes:
- `<title>`: e.g. `Portraits — Wilfried Overwater Photography`
- `<meta name="description">`: brief per-page description
- `<meta property="og:image">`: hero image for social sharing
- `<link rel="canonical">`

### Contact Form

- Formspree endpoint: developer creates free account at formspree.io and inserts form ID during build
- Fields: Name (required), Email (required), Subject, Message (required)
- Success state: form hides, green checkmark + "Thank you, I'll be in touch soon."
- Error state: red inline message "Something went wrong — please email directly at fotografie@wilfriedoverwater.nl"

### Accessibility & Performance

- All images have descriptive `alt` text
- Navigation keyboard-accessible (Tab + Enter)
- WCAG AA contrast on all text overlays (semi-transparent `rgba(0,0,0,0.45)` dark scrim behind nav and text)
- `viewport` meta tag, mobile-first responsive
- WebP images where supported (with JPG fallback via `<picture>`)
- Slideshow images use `loading="eager"` for first image, `loading="lazy"` for rest

---

## Colour & Typography

| Token | Value |
|-------|-------|
| Background | `#0a0a0a` |
| Nav background (overlay) | `rgba(0,0,0,0)` — transparent over image |
| Text primary | `rgba(255,255,255,0.92)` |
| Text secondary | `rgba(255,255,255,0.45)` |
| Accent / active | `rgba(255,255,255,0.85)` with 1px bottom border |
| Logo | Original `logo.png` (circular W, 44×44px) |

**Fonts:** `font-family: 'Inter', system-ui, sans-serif`
- Logo name: `letter-spacing: 6px`, `font-weight: 200`, `font-size: 13px`
- Nav links: `letter-spacing: 2px`, `font-size: 11px`, uppercase
- Body/contact: `font-size: 14px`, `line-height: 1.7`, `font-weight: 300`

---

## Contact Information (from original site)

- **Email:** fotografie@wilfriedoverwater.nl
- **Mobile:** +31 06 5153 2155
- **Studio:** +31 0297-343430

---

## Saved Design Alternatives

All other explored designs are saved in `design-options/` for potential future use:

| File | Description |
|------|-------------|
| `version-A-and-C-comparison.html` | Original A (Dark Refined grid) vs C (Immersive) side-by-side |
| `version-D-light-editorial.html` | Luxury editorial, warm off-white, Playfair Display serif |
| `version-E-dark-editorial.html` | Same editorial layout as D but with original dark colour scheme |
