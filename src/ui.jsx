import { ArrowUpRight } from 'lucide-react';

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
