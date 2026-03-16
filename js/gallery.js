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

    this.container.dispatchEvent(new CustomEvent('slidechange', {
      bubbles: true,
      detail: { index: this.current },
    }));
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
