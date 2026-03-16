# Wilfried Overwater Photography — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete static photography portfolio website (Version C — Immersive Full-Screen) replacing a 20-year-old Flash-based site.

**Architecture:** Pure static HTML/CSS/JS — no build tools, no frameworks, no server. All 9 pages share one `css/style.css` and one `js/gallery.js`. The gallery slideshow engine is a single self-contained class instantiated on each gallery page with a list of image URLs.

**Tech Stack:** HTML5, CSS3 custom properties, Vanilla JS (ES6+), Formspree (contact form), Google Fonts (Inter), Unsplash (placeholder images)

**Spec:** `docs/superpowers/specs/2026-03-16-wilfried-overwater-photography-design.md`

---

## File Map

| File | Responsibility |
|------|---------------|
| `css/style.css` | All styles — CSS variables, reset, nav, gallery, pages, contact, mobile |
| `js/gallery.js` | `Gallery` class — slideshow logic, keyboard nav, touch, auto-advance, dots |
| `index.html` | Homepage — hero slideshow cycling best-of photos + category strip |
| `portraits.html` | Gallery page — portraits slideshow |
| `interiors.html` | Gallery page — interiors slideshow |
| `flowers.html` | Gallery page — flowers & plants slideshow |
| `stills.html` | Gallery page — still life slideshow |
| `praxis.html` | Info page — praxis description + background image |
| `studio.html` | Info page — studio description + background image |
| `route.html` | Directions page — address + Google Map embed |
| `contact.html` | Contact form — Formspree, phone, email |
| `images/logo.png` | Original circular W logo (already downloaded) |

---

## Chunk 1: Foundation — CSS Variables, Reset, Navigation

### Task 1: Create `css/style.css` with design tokens and reset

**Files:**
- Create: `css/style.css`

- [ ] **Step 1: Create the file with CSS custom properties and reset**

```css
/* css/style.css */

/* ── Design Tokens ─────────────────────────────── */
:root {
  --bg: #0a0a0a;
  --text-primary: rgba(255, 255, 255, 0.92);
  --text-secondary: rgba(255, 255, 255, 0.45);
  --text-accent: rgba(255, 255, 255, 0.85);
  --nav-scrim: rgba(0, 0, 0, 0.45);
  --transition-fast: 150ms ease;
  --transition-gallery: 250ms ease;
  --breakpoint-mobile: 768px;
  --font-main: 'Inter', system-ui, sans-serif;
}

/* ── Reset ─────────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; }
body {
  background: var(--bg);
  color: var(--text-primary);
  font-family: var(--font-main);
  font-size: 14px;
  line-height: 1.7;
  font-weight: 300;
  overflow-x: hidden;
}
img { display: block; max-width: 100%; }
a { color: inherit; text-decoration: none; }
button { cursor: pointer; border: none; background: none; font: inherit; color: inherit; }
```

- [ ] **Step 2: Open any HTML file in browser — verify body is black with no console errors**

---

### Task 2: Build the shared navigation bar

**Files:**
- Modify: `css/style.css` (append nav styles)

- [ ] **Step 1: Append navigation styles to `css/style.css`**

```css
/* ── Navigation ────────────────────────────────── */
.site-nav {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  padding: 20px 32px;
  background: linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, transparent 100%);
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.nav-logo img {
  width: 44px;
  height: 44px;
  object-fit: contain;
  opacity: 0.9;
}
.nav-logo-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.nav-logo-name {
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 4px;
  color: var(--text-primary);
  text-transform: uppercase;
}
.nav-logo-sub {
  font-size: 9px;
  font-weight: 300;
  letter-spacing: 3px;
  color: var(--text-secondary);
  text-transform: uppercase;
}
.nav-links {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-left: auto;
  list-style: none;
}
.nav-links a {
  font-size: 10px;
  font-weight: 400;
  letter-spacing: 2px;
  color: var(--text-secondary);
  text-transform: uppercase;
  transition: color var(--transition-fast);
  padding-bottom: 2px;
}
.nav-links a:hover { color: var(--text-primary); }
.nav-links a.active {
  color: var(--text-accent);
  border-bottom: 1px solid var(--text-accent);
}

/* ── Hamburger (mobile) ────────────────────────── */
.nav-hamburger {
  display: none;
  margin-left: auto;
  flex-direction: column;
  gap: 5px;
  padding: 4px;
}
.nav-hamburger span {
  display: block;
  width: 22px;
  height: 1px;
  background: var(--text-primary);
  transition: transform var(--transition-fast), opacity var(--transition-fast);
}
.nav-hamburger.open span:nth-child(1) { transform: translateY(6px) rotate(45deg); }
.nav-hamburger.open span:nth-child(2) { opacity: 0; }
.nav-hamburger.open span:nth-child(3) { transform: translateY(-6px) rotate(-45deg); }

/* ── Mobile overlay menu ───────────────────────── */
.nav-overlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 99;
  background: rgba(0,0,0,0.95);
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 32px;
}
.nav-overlay.open { display: flex; }
.nav-overlay a {
  font-size: 18px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}
.nav-overlay a:hover,
.nav-overlay a.active { color: var(--text-primary); }

@media (max-width: 768px) {
  .nav-links { display: none; }
  .nav-hamburger { display: flex; }
}
```

- [ ] **Step 2: Create a minimal `index.html` to test the nav**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Test — Wilfried Overwater Photography</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="site-nav">
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Wilfried Overwater Photography">
      <div class="nav-logo-text">
        <span class="nav-logo-name">Wilfried Overwater</span>
        <span class="nav-logo-sub">Fotografie</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="portraits.html">Portraits</a></li>
      <li><a href="interiors.html">Interiors</a></li>
      <li><a href="flowers.html">Flowers &amp; Plants</a></li>
      <li><a href="stills.html">Stills</a></li>
      <li><a href="praxis.html">Praxis</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="route.html">Route</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="nav-overlay" role="dialog" aria-label="Navigation menu">
    <a href="portraits.html">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html">Praxis</a>
    <a href="studio.html">Studio</a>
    <a href="route.html">Route</a>
    <a href="contact.html">Contact</a>
  </div>
  <div style="height:100vh;background:#111;"></div>
</body>
</html>
```

- [ ] **Step 3: Open in browser. Verify: logo shows, nav links visible, dark gradient fades from top**
- [ ] **Step 4: Resize to 375px width. Verify: hamburger appears, nav links hidden**

- [ ] **Step 5: Commit**

```bash
git init
git add css/style.css index.html images/logo.png
git commit -m "feat: add CSS foundation, design tokens, and shared navigation"
```

---

## Chunk 2: Gallery Engine

### Task 3: Create `js/gallery.js` — slideshow engine

**Files:**
- Create: `js/gallery.js`

- [ ] **Step 1: Create the Gallery class**

```js
// js/gallery.js
'use strict';

class Gallery {
  /**
   * @param {string[]} images  Array of image URLs
   * @param {HTMLElement} container  The .gallery-container element
   */
  constructor(images, container) {
    this.images = images;
    this.container = container;
    this.current = 0;
    this.total = images.length;
    this.autoTimer = null;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this._buildDOM();
    this._bindEvents();
    this._show(0);
    if (!this.reducedMotion) this._startAuto();
  }

  _buildDOM() {
    // Slides
    this.slideEls = this.images.map((src, i) => {
      const slide = document.createElement('div');
      slide.className = 'gallery-slide';
      slide.setAttribute('aria-hidden', i !== 0 ? 'true' : 'false');
      const img = document.createElement('img');
      img.src = src;
      img.alt = '';
      img.loading = i === 0 ? 'eager' : 'lazy';
      slide.appendChild(img);
      this.container.appendChild(slide);
      return slide;
    });

    // Prev / Next arrows — use textContent (not innerHTML) to avoid XSS risk
    this.prevBtn = document.createElement('button');
    this.prevBtn.className = 'gallery-arrow gallery-arrow--prev';
    this.prevBtn.textContent = '\u2039'; // ‹
    this.prevBtn.setAttribute('aria-label', 'Previous image');

    this.nextBtn = document.createElement('button');
    this.nextBtn.className = 'gallery-arrow gallery-arrow--next';
    this.nextBtn.textContent = '\u203a'; // ›
    this.nextBtn.setAttribute('aria-label', 'Next image');

    this.container.appendChild(this.prevBtn);
    this.container.appendChild(this.nextBtn);

    // Dots (<=15 images) or text counter (>15)
    this.dotsEl = document.createElement('div');
    if (this.total <= 15) {
      this.dotsEl.className = 'gallery-dots';
      this.dotEls = this.images.map((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'gallery-dot';
        dot.setAttribute('aria-label', 'Go to image ' + (i + 1));
        dot.addEventListener('click', () => this.goto(i));
        this.dotsEl.appendChild(dot);
        return dot;
      });
    } else {
      this.dotsEl.className = 'gallery-counter';
      this.counterEl = document.createElement('span');
      this.dotsEl.appendChild(this.counterEl);
    }
    this.container.appendChild(this.dotsEl);
  }

  _bindEvents() {
    this.prevBtn.addEventListener('click', () => this.prev());
    this.nextBtn.addEventListener('click', () => this.next());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.prev();
      if (e.key === 'ArrowRight') this.next();
    });

    // Click left/right half to navigate
    this.container.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const mid = this.container.offsetWidth / 2;
      if (e.clientX < mid) { this.prev(); } else { this.next(); }
    });

    // Touch swipe
    let touchStartX = null;
    this.container.addEventListener('touchstart', (e) => {
      touchStartX = e.touches[0].clientX;
    }, { passive: true });
    this.container.addEventListener('touchend', (e) => {
      if (touchStartX === null) return;
      const delta = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 40) {
        if (delta < 0) { this.next(); } else { this.prev(); }
      }
      touchStartX = null;
    });

    // Pause auto-advance on hover
    this.container.addEventListener('mouseenter', () => this._stopAuto());
    this.container.addEventListener('mouseleave', () => {
      if (!this.reducedMotion) this._startAuto();
    });
  }

  _show(index) {
    this.slideEls[this.current].classList.remove('active');
    this.slideEls[this.current].setAttribute('aria-hidden', 'true');
    this.current = ((index % this.total) + this.total) % this.total;
    this.slideEls[this.current].classList.add('active');
    this.slideEls[this.current].setAttribute('aria-hidden', 'false');

    if (this.total <= 15) {
      this.dotEls.forEach((d, i) => d.classList.toggle('active', i === this.current));
    } else if (this.counterEl) {
      this.counterEl.textContent = (this.current + 1) + ' / ' + this.total;
    }
  }

  goto(index) { this._show(index); }
  next() { this._show(this.current + 1); }
  prev() { this._show(this.current - 1); }

  _startAuto() {
    this._stopAuto();
    this.autoTimer = setInterval(() => this.next(), 5000);
  }
  _stopAuto() {
    clearInterval(this.autoTimer);
    this.autoTimer = null;
  }
}
```

- [ ] **Step 2: Append gallery CSS to `css/style.css`**

```css
/* ── Gallery ───────────────────────────────────── */
.gallery-container {
  position: fixed;
  inset: 0;
  overflow: hidden;
  background: var(--bg);
}
.gallery-slide {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity var(--transition-gallery);
}
.gallery-slide.active { opacity: 1; }
@media (prefers-reduced-motion: reduce) {
  .gallery-slide { transition: none; }
}
.gallery-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Arrows */
.gallery-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  font-size: 48px;
  font-weight: 200;
  color: var(--text-secondary);
  padding: 16px;
  transition: color var(--transition-fast);
  line-height: 1;
  user-select: none;
}
.gallery-arrow:hover { color: var(--text-primary); }
.gallery-arrow--prev { left: 16px; }
.gallery-arrow--next { right: 16px; }

/* Dots */
.gallery-dots {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  display: flex;
  gap: 8px;
}
.gallery-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--text-secondary);
  transition: background var(--transition-fast), transform var(--transition-fast);
  padding: 0;
}
.gallery-dot.active {
  background: var(--text-primary);
  transform: scale(1.3);
}

/* Counter (>15 images) */
.gallery-counter {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10;
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--text-secondary);
}

/* Back link */
.gallery-back {
  position: absolute;
  top: 80px;
  left: 32px;
  z-index: 10;
  font-size: 10px;
  letter-spacing: 2px;
  color: var(--text-secondary);
  text-transform: uppercase;
  transition: color var(--transition-fast);
}
.gallery-back:hover { color: var(--text-primary); }
```

- [ ] **Step 3: Smoke-test in browser console (paste into DevTools console on `index.html`)**

```js
// Paste into DevTools console on index.html
const c = document.createElement('div');
c.className = 'gallery-container';
document.body.appendChild(c);
const g = new Gallery([
  'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=400',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400',
], c);
console.assert(g.total === 2, 'total should be 2');
console.assert(g.current === 0, 'should start at 0');
g.next(); console.assert(g.current === 1, 'should advance to 1');
g.next(); console.assert(g.current === 0, 'should wrap to 0');
g.prev(); console.assert(g.current === 1, 'should wrap backwards');
console.log('Gallery smoke tests passed');
```
Expected: `Gallery smoke tests passed` with no assertion errors.

- [ ] **Step 4: Commit**

```bash
git add css/style.css js/gallery.js
git commit -m "feat: add full-screen gallery engine with keyboard, touch, dots, and auto-advance"
```

---

## Chunk 3: Homepage

### Task 4: Build `index.html` — full homepage

**Files:**
- Modify: `index.html`

- [ ] **Step 1: Replace the test `index.html` with the full homepage**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Wilfried Overwater Photography</title>
  <meta name="description" content="Fine art photography by Wilfried Overwater — portraits, interiors, flowers, and still life from Amsterdam.">
  <meta property="og:title" content="Wilfried Overwater Photography">
  <meta property="og:description" content="Fine art photography from Amsterdam.">
  <meta property="og:image" content="images/home/hero-1.jpg">
  <link rel="icon" href="images/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="site-nav">
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Wilfried Overwater Photography">
      <div class="nav-logo-text">
        <span class="nav-logo-name">Wilfried Overwater</span>
        <span class="nav-logo-sub">Fotografie</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="portraits.html">Portraits</a></li>
      <li><a href="interiors.html">Interiors</a></li>
      <li><a href="flowers.html">Flowers &amp; Plants</a></li>
      <li><a href="stills.html">Stills</a></li>
      <li><a href="praxis.html">Praxis</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="route.html">Route</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>

  <div class="nav-overlay" role="dialog" aria-label="Navigation menu">
    <a href="portraits.html">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html">Praxis</a>
    <a href="studio.html">Studio</a>
    <a href="route.html">Route</a>
    <a href="contact.html">Contact</a>
  </div>

  <div class="gallery-container" id="home-gallery"></div>

  <nav class="category-strip" aria-label="Photo categories">
    <a href="portraits.html">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html">Praxis</a>
    <a href="studio.html">Studio</a>
  </nav>

  <script src="js/gallery.js"></script>
  <script>
    const homeImages = [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80&fit=crop',
    ];
    new Gallery(homeImages, document.getElementById('home-gallery'));

    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.querySelector('.nav-overlay');
    hamburger.addEventListener('click', () => {
      const open = overlay.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
    overlay.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        overlay.classList.remove('open');
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Append category strip CSS to `css/style.css`**

```css
/* ── Category Strip (homepage) ─────────────────── */
.category-strip {
  position: fixed;
  bottom: 0; left: 0; right: 0;
  z-index: 10;
  display: flex;
  justify-content: center;
  gap: 32px;
  padding: 16px 32px 20px;
  background: linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 100%);
}
.category-strip a {
  font-size: 9px;
  font-weight: 400;
  letter-spacing: 2.5px;
  text-transform: uppercase;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}
.category-strip a:hover { color: var(--text-primary); }

@media (max-width: 768px) {
  .category-strip { gap: 16px; flex-wrap: wrap; padding: 12px 16px 16px; }
  .category-strip a { font-size: 8px; }
}
```

- [ ] **Step 3: Open `index.html` in browser. Verify:**
  - Full-screen hero images cycling every 5 seconds
  - W logo top-left
  - Nav links across top with gradient fade
  - Category strip at bottom
  - Arrow keys change images
  - Dot indicators show

- [ ] **Step 4: Commit**

```bash
git add index.html css/style.css
git commit -m "feat: build homepage with full-screen gallery and category strip"
```

---

## Chunk 4: Gallery Pages

### Task 5: Build all 4 gallery pages

**Files:**
- Create: `portraits.html`, `interiors.html`, `flowers.html`, `stills.html`

All share the same structure — only title, active nav link, and images array differ.

- [ ] **Step 1: Create `portraits.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Portraits — Wilfried Overwater Photography</title>
  <meta name="description" content="Portrait photography by Wilfried Overwater.">
  <link rel="icon" href="images/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="site-nav">
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Wilfried Overwater Photography">
      <div class="nav-logo-text">
        <span class="nav-logo-name">Wilfried Overwater</span>
        <span class="nav-logo-sub">Fotografie</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="portraits.html" class="active">Portraits</a></li>
      <li><a href="interiors.html">Interiors</a></li>
      <li><a href="flowers.html">Flowers &amp; Plants</a></li>
      <li><a href="stills.html">Stills</a></li>
      <li><a href="praxis.html">Praxis</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="route.html">Route</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="nav-overlay" role="dialog" aria-label="Navigation menu">
    <a href="portraits.html" class="active">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html">Praxis</a>
    <a href="studio.html">Studio</a>
    <a href="route.html">Route</a>
    <a href="contact.html">Contact</a>
  </div>

  <a href="index.html" class="gallery-back">&#8592; All work</a>
  <div class="gallery-container" id="gallery"></div>

  <script src="js/gallery.js"></script>
  <script>
    const images = [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=1600&q=80&fit=crop',
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80&fit=crop',
    ];
    new Gallery(images, document.getElementById('gallery'));
    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.querySelector('.nav-overlay');
    hamburger.addEventListener('click', () => {
      const open = overlay.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
  </script>
</body>
</html>
```

- [ ] **Step 2: Create `interiors.html`** — copy `portraits.html`, change:
  - `<title>` to `Interiors — Wilfried Overwater Photography`
  - Active nav link to `interiors.html`
  - `images` array to:
  ```js
  const images = [
    'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1600&q=80&fit=crop',
  ];
  ```

- [ ] **Step 3: Create `flowers.html`** — title `Flowers & Plants`, active `flowers.html`:
  ```js
  const images = [
    'https://images.unsplash.com/photo-1457089328109-e5d9bd499191?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1487530811015-780780169993?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1422186786641-e7272d0b1e3a?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1444930694458-01babf71870c?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1468327768560-75b778cbb551?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1490750967868-88df5691cc34?w=1600&q=80&fit=crop',
  ];
  ```

- [ ] **Step 4: Create `stills.html`** — title `Stills`, active `stills.html`:
  ```js
  const images = [
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1495121553079-4c61bcce1894?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1525909002-1b05e0c869d8?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1470509037663-253afd7f0f51?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1508615263227-c5d58c1e5821?w=1600&q=80&fit=crop',
    'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?w=1600&q=80&fit=crop',
  ];
  ```

- [ ] **Step 5: Open each page. Verify correct title, active nav link underlined, `← All work` top-left, arrows and dots work**

- [ ] **Step 6: Commit**

```bash
git add portraits.html interiors.html flowers.html stills.html
git commit -m "feat: add all four gallery pages with placeholder images"
```

---

## Chunk 5: Info Pages + Contact

### Task 6: Build Praxis, Studio, Route pages

**Files:**
- Create: `praxis.html`, `studio.html`, `route.html`
- Modify: `css/style.css`

- [ ] **Step 1: Append info page styles to `css/style.css`**

```css
/* ── Info Pages ────────────────────────────────── */
.info-page {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: flex-end;
  padding: 80px 48px 60px;
}
.info-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
}
.info-bg img {
  width: 100%; height: 100%;
  object-fit: cover;
  filter: brightness(0.4);
}
.info-content { max-width: 520px; }
.info-content h1 {
  font-size: 11px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--text-secondary);
  margin-bottom: 16px;
}
.info-content p {
  font-size: 15px;
  line-height: 1.8;
  color: var(--text-primary);
  font-weight: 300;
  margin-bottom: 12px;
}
.info-content a {
  color: var(--text-secondary);
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color var(--transition-fast);
}
.info-content a:hover { color: var(--text-primary); }

/* Route map panel */
.route-map {
  position: absolute;
  top: 80px; right: 48px; bottom: 60px;
  width: 45%;
  border: 1px solid rgba(255,255,255,0.1);
  overflow: hidden;
}
.route-map iframe {
  width: 100%; height: 100%;
  border: 0;
  filter: grayscale(1) invert(0.88) contrast(0.9);
}

@media (max-width: 768px) {
  .info-page { position: relative; min-height: 100vh; padding: 100px 24px 40px; align-items: flex-start; overflow-y: auto; }
  .route-map { position: relative; right: auto; top: auto; width: 100%; height: 240px; margin-top: 24px; }
}
```

- [ ] **Step 2: Create `praxis.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Praxis — Wilfried Overwater Photography</title>
  <meta name="description" content="The photography practice of Wilfried Overwater — based in Amsterdam.">
  <link rel="icon" href="images/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="site-nav">
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Wilfried Overwater Photography">
      <div class="nav-logo-text">
        <span class="nav-logo-name">Wilfried Overwater</span>
        <span class="nav-logo-sub">Fotografie</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="portraits.html">Portraits</a></li>
      <li><a href="interiors.html">Interiors</a></li>
      <li><a href="flowers.html">Flowers &amp; Plants</a></li>
      <li><a href="stills.html">Stills</a></li>
      <li><a href="praxis.html" class="active">Praxis</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="route.html">Route</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="nav-overlay" role="dialog" aria-label="Navigation menu">
    <a href="portraits.html">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html" class="active">Praxis</a>
    <a href="studio.html">Studio</a>
    <a href="route.html">Route</a>
    <a href="contact.html">Contact</a>
  </div>

  <div class="info-page">
    <div class="info-bg">
      <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80&fit=crop" alt="">
    </div>
    <div class="info-content">
      <h1>Praxis</h1>
      <p>Wilfried Overwater is a professional photographer based in Amsterdam with over 20 years of experience in fine art and commercial photography.</p>
      <p>Specialising in portraits, interiors, flowers, and still life — each project is approached with a deep attention to light, composition, and mood.</p>
      <p>Available for commissions, editorial assignments, and private portrait sessions.</p>
      <p><a href="contact.html">Get in touch</a></p>
    </div>
  </div>

  <script>
    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.querySelector('.nav-overlay');
    hamburger.addEventListener('click', () => {
      const open = overlay.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });
  </script>
</body>
</html>
```

- [ ] **Step 3: Create `studio.html`** — copy `praxis.html`, change active link to `studio.html`, title to `Studio`, update text to describe the physical studio space

- [ ] **Step 4: Create `route.html`**

```html
<!-- route.html — same nav/structure, add route-map div -->
<!-- Inside .info-page, add after .info-content: -->
<div class="info-content">
  <h1>Route</h1>
  <p>Wilfried Overwater Photography<br>Amsterdam, The Netherlands</p>
  <p>Studio: <a href="tel:+310297343430">+31 0297-343430</a><br>
     Mobile: <a href="tel:+31651532155">+31 06 5153 2155</a></p>
  <p><a href="mailto:fotografie@wilfriedoverwater.nl">fotografie@wilfriedoverwater.nl</a></p>
</div>
<div class="route-map">
  <iframe
    src="https://maps.google.com/maps?q=Amsterdam,Netherlands&output=embed"
    title="Location map"
    loading="lazy"
    referrerpolicy="no-referrer-when-downgrade">
  </iframe>
</div>
```

- [ ] **Step 5: Open each page. Verify: background image shows darkened, text readable, map loads on route page**

- [ ] **Step 6: Commit**

```bash
git add praxis.html studio.html route.html css/style.css
git commit -m "feat: add praxis, studio, and route info pages"
```

---

### Task 7: Build `contact.html` with Formspree

**Files:**
- Create: `contact.html`
- Modify: `css/style.css`

- [ ] **Step 1: Append contact styles to `css/style.css`**

```css
/* ── Contact Page ──────────────────────────────── */
.contact-page {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 100px 32px 40px;
  overflow-y: auto;
}
.contact-bg {
  position: absolute; inset: 0; z-index: -1;
}
.contact-bg img {
  width: 100%; height: 100%;
  object-fit: cover;
  filter: brightness(0.25);
}
.contact-card { width: 100%; max-width: 480px; }
.contact-card h1 {
  font-size: 10px;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: var(--text-secondary);
  margin-bottom: 32px;
}
.contact-details {
  margin-bottom: 32px;
  font-size: 13px;
  line-height: 2;
  color: var(--text-secondary);
}
.contact-details a:hover { color: var(--text-primary); }

.contact-form { display: flex; flex-direction: column; gap: 16px; }
.contact-form label {
  font-size: 9px;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--text-secondary);
  display: block;
  margin-bottom: 4px;
}
.contact-form input,
.contact-form textarea {
  width: 100%;
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.12);
  color: var(--text-primary);
  font-family: var(--font-main);
  font-size: 14px;
  font-weight: 300;
  padding: 12px 14px;
  min-height: 44px;
  border-radius: 2px;
  outline: none;
  transition: border-color var(--transition-fast);
}
.contact-form input:focus,
.contact-form textarea:focus { border-color: rgba(255,255,255,0.35); }
.contact-form textarea { resize: vertical; min-height: 120px; }

.contact-submit {
  margin-top: 8px;
  padding: 14px 32px;
  background: transparent;
  border: 1px solid rgba(255,255,255,0.3);
  color: var(--text-primary);
  font-size: 10px;
  letter-spacing: 3px;
  text-transform: uppercase;
  cursor: pointer;
  transition: background var(--transition-fast), border-color var(--transition-fast);
  align-self: flex-start;
  min-height: 44px;
}
.contact-submit:hover { background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.6); }
.contact-submit:disabled { opacity: 0.5; cursor: not-allowed; }

.contact-success { display: none; text-align: center; padding: 32px 0; }
.contact-success.show { display: block; }
.contact-success p { color: var(--text-secondary); font-size: 13px; line-height: 1.8; }

.contact-error { display: none; color: #e07070; font-size: 12px; margin-top: -8px; }
.contact-error.show { display: block; }

:focus-visible { outline: 2px solid rgba(255,255,255,0.6); outline-offset: 3px; }
```

- [ ] **Step 2: Create `contact.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contact — Wilfried Overwater Photography</title>
  <meta name="description" content="Get in touch with Wilfried Overwater for commissions and enquiries.">
  <link rel="icon" href="images/logo.png" type="image/png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <nav class="site-nav">
    <a href="index.html" class="nav-logo">
      <img src="images/logo.png" alt="Wilfried Overwater Photography">
      <div class="nav-logo-text">
        <span class="nav-logo-name">Wilfried Overwater</span>
        <span class="nav-logo-sub">Fotografie</span>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="portraits.html">Portraits</a></li>
      <li><a href="interiors.html">Interiors</a></li>
      <li><a href="flowers.html">Flowers &amp; Plants</a></li>
      <li><a href="stills.html">Stills</a></li>
      <li><a href="praxis.html">Praxis</a></li>
      <li><a href="studio.html">Studio</a></li>
      <li><a href="route.html">Route</a></li>
      <li><a href="contact.html" class="active">Contact</a></li>
    </ul>
    <button class="nav-hamburger" aria-label="Open menu" aria-expanded="false">
      <span></span><span></span><span></span>
    </button>
  </nav>
  <div class="nav-overlay" role="dialog" aria-label="Navigation menu">
    <a href="portraits.html">Portraits</a>
    <a href="interiors.html">Interiors</a>
    <a href="flowers.html">Flowers &amp; Plants</a>
    <a href="stills.html">Stills</a>
    <a href="praxis.html">Praxis</a>
    <a href="studio.html">Studio</a>
    <a href="route.html">Route</a>
    <a href="contact.html" class="active">Contact</a>
  </div>

  <div class="contact-page">
    <div class="contact-bg">
      <img src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=1600&q=80&fit=crop" alt="">
    </div>
    <div class="contact-card">
      <h1>Contact</h1>
      <div class="contact-details">
        <div><a href="tel:+31651532155">+31 06 5153 2155</a></div>
        <div><a href="tel:+310297343430">+31 0297-343430</a> (studio)</div>
        <div><a href="mailto:fotografie@wilfriedoverwater.nl">fotografie@wilfriedoverwater.nl</a></div>
      </div>

      <!-- Replace YOUR_FORM_ID with your Formspree form ID -->
      <form
        class="contact-form"
        action="https://formspree.io/f/YOUR_FORM_ID"
        method="POST"
        id="contact-form"
        novalidate>
        <div>
          <label for="name">Name *</label>
          <input type="text" id="name" name="name" required autocomplete="name">
        </div>
        <div>
          <label for="email">Email *</label>
          <input type="email" id="email" name="email" required autocomplete="email">
        </div>
        <div>
          <label for="subject">Subject</label>
          <input type="text" id="subject" name="subject">
        </div>
        <div>
          <label for="message">Message *</label>
          <textarea id="message" name="message" required></textarea>
        </div>
        <p class="contact-error" id="form-error" role="alert"></p>
        <button type="submit" class="contact-submit" id="form-submit">Send message</button>
      </form>

      <div class="contact-success" id="form-success">
        <p>Thank you &mdash; I'll be in touch soon.</p>
      </div>
    </div>
  </div>

  <script>
    const hamburger = document.querySelector('.nav-hamburger');
    const overlay = document.querySelector('.nav-overlay');
    hamburger.addEventListener('click', () => {
      const open = overlay.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', String(open));
    });

    const form = document.getElementById('contact-form');
    const submitBtn = document.getElementById('form-submit');
    const errorEl = document.getElementById('form-error');
    const successEl = document.getElementById('form-success');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errorEl.classList.remove('show');

      const name = form.elements['name'].value.trim();
      const email = form.elements['email'].value.trim();
      const message = form.elements['message'].value.trim();

      if (!name || !email || !message) {
        errorEl.textContent = 'Please fill in all required fields.';
        errorEl.classList.add('show');
        return;
      }
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!emailOk) {
        errorEl.textContent = 'Please enter a valid email address.';
        errorEl.classList.add('show');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending\u2026';

      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          form.style.display = 'none';
          successEl.classList.add('show');
        } else {
          throw new Error('server');
        }
      } catch (_) {
        errorEl.textContent = 'Something went wrong \u2014 please email fotografie@wilfriedoverwater.nl directly.';
        errorEl.classList.add('show');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
      }
    });
  </script>
</body>
</html>
```

- [ ] **Step 3: Sign up at formspree.io, create a form, replace `YOUR_FORM_ID`**

- [ ] **Step 4: Test the form:**
  - Submit empty → "Please fill in all required fields" shows
  - Bad email → "valid email address" shows
  - Valid data with real ID → success message appears

- [ ] **Step 5: Commit**

```bash
git add contact.html css/style.css
git commit -m "feat: add contact page with Formspree form and inline validation"
```

---

## Chunk 6: Polish & Final Checks

### Task 8: Set up image folders, final accessibility and mobile checks

**Files:**
- Create: `images/` folder structure

- [ ] **Step 1: Set up images folder and copy logo**

```bash
mkdir -p images/portraits images/interiors images/flowers images/stills images/praxis images/studio images/home
cp design-options/logo.png images/logo.png
```

- [ ] **Step 2: Verify logo loads in all pages**

```bash
grep -c 'images/logo.png' *.html
```
Expected: 9 lines (one per page)

- [ ] **Step 3: Tab through every page. Verify focus rings visible on all interactive elements (nav links, buttons, form inputs)**

- [ ] **Step 4: Open each page at 375px in DevTools. Verify:**
  - Hamburger replaces nav links
  - Gallery fills screen edge to edge
  - Contact form inputs are tall enough to tap
  - Info pages scroll if content overflows

- [ ] **Step 5: Enable `prefers-reduced-motion` in DevTools (Rendering panel). Verify:**
  - Gallery crossfade disabled (instant cuts)
  - Auto-advance stopped

- [ ] **Step 6: Final commit**

```bash
git add images/ *.html css/style.css
git commit -m "feat: complete website — all 9 pages, gallery, contact form, mobile, accessibility"
```

---

## Replacing Placeholder Images (When Real Photos Are Ready)

1. Add photos to `images/<category>/` subfolders
2. Update each HTML page's `images` array from Unsplash URLs to local paths:
   ```js
   const images = [
     'images/portraits/portrait-01.jpg',
     'images/portraits/portrait-02.jpg',
   ];
   ```
3. Optional WebP conversion: `cwebp input.jpg -o output.webp -q 85`

## Formspree Setup (One-Time)

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create new form → name it "Wilfried Overwater Contact"
3. Copy the form ID (looks like `xpwzgkjn`)
4. In `contact.html` replace `YOUR_FORM_ID` with the real ID
5. Submit a test to verify email delivery
