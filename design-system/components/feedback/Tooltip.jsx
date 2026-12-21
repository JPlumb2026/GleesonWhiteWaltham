import React from 'react';
export function Tooltip({ content, children, placement = 'top', open }) {
  const [h, setH] = React.useState(false);
  const show = open ?? h;
  const pos = placement === 'bottom' ? { top: '100%', marginTop: 8 } : { bottom: '100%', marginBottom: 8 };
  return (
    <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ position: 'relative', display: 'inline-flex' }}>
      {children}
      {show && <span role="tooltip" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)', ...pos, background: 'var(--gl-forest-900)', color: '#fff', fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, lineHeight: 1.4, padding: '6px 10px', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap', boxShadow: 'var(--shadow-md)', zIndex: 10, pointerEvents: 'none' }}>{content}</span>}
    </span>
  );
}
