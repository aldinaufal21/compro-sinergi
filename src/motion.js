import { useLayoutEffect } from 'react';

const revealTargets = [
  '.upper-benefits li',
  '.upper-about-visual',
  '.upper-about-copy',
  '.section-head',
  '.service-card',
  '.vehicle-card',
  '.ev-stats > div',
  '.ev-showcase',
  '.ev-benefit',
  '.ev-solution',
  '.drive-steps li',
  '.drive-aside',
  '.mitra-showcase',
  '.corporate-cta',
  '.testimonial',
  '.testimonial-invite',
  '.gallery figure',
  '.contact-info a',
  '.contact-map',
  '.faq details',
].join(', ');

export function prefersReducedMotion() {
  return matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useScrollReveal() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    for (const element of document.querySelectorAll(revealTargets)) {
      const index = Array.prototype.indexOf.call(element.parentElement.children, element);
      element.style.setProperty('--reveal-delay', `${Math.min(index, 5) * 90}ms`);
      element.classList.add('reveal');
      observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);
}
