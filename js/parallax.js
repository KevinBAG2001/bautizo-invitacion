import { prefersReducedMotion } from './utils.js';

/** Parallax ligero solo en capas decorativas (requestAnimationFrame + scroll). */
export function initParallaxLite() {
  if (prefersReducedMotion()) return;

  const layers = [...document.querySelectorAll('[data-parallax]')];
  if (!layers.length) return;

  let ticking = false;

  const update = () => {
    const vh = window.innerHeight;
    layers.forEach((el) => {
      const rate = Number.parseFloat(el.dataset.parallax || '0.08');
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - vh / 2;
      const shift = center * rate * -1;
      el.style.transform = `translate3d(0, ${shift.toFixed(2)}px, 0)`;
    });
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  update();
}