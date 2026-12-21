import React from 'react';
export function Card({ padding = 24, elevated, tone = 'default', interactive, children, style, ...rest }) {
  const [h, setH] = React.useState(false);
  const bg = tone === 'muted' ? 'var(--surface-muted)' : tone === 'inverse' ? 'var(--surface-inverse)' : tone === 'accent' ? 'var(--surface-accent-soft)' : 'var(--surface-card)';
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} {...rest}
      style={{ background: bg, color: tone === 'inverse' ? '#fff' : undefined, borderRadius: 'var(--radius-md)', border: tone === 'default' && !elevated ? '1px solid var(--border-default)' : 'none', boxShadow: elevated || (interactive && h) ? (h && interactive ? 'var(--shadow-lg)' : 'var(--shadow-md)') : 'none', padding, overflow: 'hidden', transition: 'box-shadow var(--dur-slow) var(--ease-standard), transform var(--dur-slow) var(--ease-standard)', transform: interactive && h ? 'translateY(-2px)' : 'none', cursor: interactive ? 'pointer' : undefined, boxSizing: 'border-box', ...style }}>
      {children}
    </div>
  );
}
