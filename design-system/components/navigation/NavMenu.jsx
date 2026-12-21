import React from 'react';
export function NavMenu({ items = [], onSelect, align = 'center', style }) {
  return (
    <div role="menu" style={{ position: 'relative', minWidth: 240, background: '#fff', borderRadius: 12, boxShadow: '0 10px 30px rgba(0,0,0,.14)', padding: '6px 0', fontFamily: 'var(--font-body)', ...style }}>
      <span style={{ position: 'absolute', top: -8, left: '50%', marginLeft: -9, borderLeft: '9px solid transparent', borderRight: '9px solid transparent', borderBottom: '9px solid #fff' }} />
      {items.map((it, i) => <MenuItem key={i} align={align} label={it.label ?? it} last={i === items.length - 1} onClick={() => onSelect && onSelect(it)} />)}
    </div>
  );
}
function MenuItem({ label, last, onClick, align }) {
  const [h, setH] = React.useState(false);
  return <div role="menuitem" onClick={(e) => { e.stopPropagation(); onClick(); }} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ padding: align === 'left' ? '16px 18px' : '11px 24px', textAlign: align, fontSize: 14, color: h ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)', fontWeight: h ? 600 : 400, transition: 'color var(--dur-fast)', borderBottom: last ? 'none' : '1px solid var(--gl-stone-100)', cursor: 'pointer', whiteSpace: 'nowrap', margin: '0 8px' }}>{label}</div>;
}
