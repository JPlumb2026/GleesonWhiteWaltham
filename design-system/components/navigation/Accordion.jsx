import React from 'react';
import { Icon } from '../core/Icon.jsx';
function Row({ item, open, onToggle, dark, size }) {
  const [h, setH] = React.useState(false);
  const circle = open || h;
  const ink = dark ? '#fff' : 'var(--gl-forest-900)';
  const cBg = dark ? '#fff' : 'var(--gl-green-500)';
  const cFg = dark ? 'var(--gl-forest-900)' : '#fff';
  return (
    <div style={{ borderBottom: '1px solid ' + (dark ? 'rgba(255,255,255,.22)' : 'var(--border-divider)') }}>
      <button onClick={onToggle} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} aria-expanded={open}
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: size === 'lg' ? '13px 0' : '14px 0', background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', textAlign: 'left', color: ink }}>
        <span style={{ fontSize: size === 'lg' ? 26 : 18, fontWeight: 700, lineHeight: 1.25 }}>{item.title}</span>
        <span style={{ width: 40, height: 40, flex: 'none', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: circle ? cBg : 'transparent', color: circle ? cFg : ink, transition: 'background var(--dur-base), color var(--dur-base)' }}>
          <Icon name={open ? 'x' : 'plus'} size={20} />
        </span>
      </button>
      {open && <div style={{ padding: '0 56px 22px 0', fontSize: 16, lineHeight: 1.6, color: dark ? '#fff' : 'var(--text-heading)' }}>{item.content}</div>}
    </div>
  );
}
export function Accordion({ items = [], dark, size = 'md', defaultOpen = -1, multiple, style }) {
  const [open, setOpen] = React.useState(defaultOpen >= 0 ? [defaultOpen] : []);
  const toggle = (i) => setOpen((o) => o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]);
  return (
    <div style={{ borderTop: '1px solid ' + (dark ? 'rgba(255,255,255,.22)' : 'var(--border-divider)'), fontFamily: 'var(--font-body)', ...style }}>
      {items.map((it, i) => <Row key={i} item={it} dark={dark} size={size} open={open.includes(i)} onToggle={() => toggle(i)} />)}
    </div>
  );
}
