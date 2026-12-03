import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { prefersReducedMotion } from './motion.js';

export function asset(name) {
  return `${import.meta.env.BASE_URL}assets/${name}`;
}

export function Copy({ desktop, tablet = desktop, mobile = tablet }) {
  if (desktop === tablet && tablet === mobile) return desktop;
  return (
    <>
      <span className="copy-desktop">{desktop}</span>
      <span className="copy-tablet">{tablet}</span>
      <span className="copy-mobile">{mobile}</span>
    </>
  );
}

export function SectionHead({ id, eyebrow, title, intro }) {
  return (
    <header className="section-head">
      <div className="section-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {intro && <p className="section-intro">{intro}</p>}
    </header>
  );
}

export function CountUp({ value, suffix = '' }) {
  const element = useRef(null);
  const final = `${value.toLocaleString('id-ID')}${suffix}`;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / 1400, 1);
        const current = Math.round(value * (1 - (1 - progress) ** 3));
        element.current.textContent = `${current.toLocaleString('id-ID')}${suffix}`;
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, suffix]);

  return <span ref={element}>{final}</span>;
}

export function Action({ href, variant = 'primary', className = '', children, ...props }) {
  const Element = href ? 'a' : 'button';
  return (
    <Element
      className={`action action--${variant}${className ? ` ${className}` : ''}`}
      {...(href ? { href } : { type: 'button' })}
      {...props}
    >
      {children}
      <ArrowUpRight aria-hidden="true" />
    </Element>
  );
}
