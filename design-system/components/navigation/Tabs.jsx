import React from 'react';
export function Tabs({ items = [], value, defaultValue, onChange, variant = 'underline', style }) {
  const [v, setV] = React.useState(defaultValue ?? (items[0] && (items[0].value ?? items[0])));
  const cur = value ?? v;
  const pick = (k) => { setV(k); onChange && onChange(k); };
  const pill = variant === 'pill';
  if (variant === 'segment') return (
    <div role="tablist" style={{ display: 'flex', gap: 2, fontFamily: 'var(--font-body)', ...style }}>
      {items.map((it) => { const k = it.value ?? it; const l = it.label ?? it; const on = k === cur; return (
        <button key={k} role="tab" aria-selected={on} onClick={() => pick(k)} style={{ position: 'relative', minWidth: 110, height: 44, padding: '0 18px', border: 'none', background: on ? 'var(--gl-green-500)' : 'var(--gl-mist-100)', color: on ? '#fff' : 'var(--text-heading)', font: 'inherit', cursor: 'pointer', lineHeight: 1.1 }}>
          {it.eyebrow && <div style={{ fontSize: 10 }}>{it.eyebrow}</div>}<div style={{ fontSize: 13, fontWeight: 700 }}>{l}</div>
          {on && <span style={{ position: 'absolute', left: '50%', bottom: -7, marginLeft: -7, borderLeft: '7px solid transparent', borderRight: '7px solid transparent', borderTop: '7px solid var(--gl-green-500)' }} />}
        </button>); })}
    </div>);
  return (
    <div role="tablist" style={{ display: 'flex', gap: pill ? 4 : 28, borderBottom: pill ? 'none' : '1px solid var(--border-default)', background: pill ? 'var(--surface-sunken)' : 'transparent', borderRadius: pill ? 'var(--radius-pill)' : 0, padding: pill ? 4 : 0, fontFamily: 'var(--font-body)', width: pill ? 'fit-content' : undefined, ...style }}>
      {items.map((it) => {
        const k = it.value ?? it; const l = it.label ?? it; const on = k === cur;
        return <button key={k} role="tab" aria-selected={on} onClick={() => pick(k)} style={pill
          ? { height: 38, padding: '0 18px', borderRadius: 'var(--radius-pill)', border: 'none', background: on ? 'var(--gl-forest-900)' : 'transparent', color: on ? '#fff' : 'var(--text-heading)', font: 'inherit', fontSize: 14, fontWeight: 600, cursor: 'pointer', transition: 'all var(--dur-base)' }
          : { height: 48, padding: 0, border: 'none', background: 'none', borderBottom: '3px solid ' + (on ? 'var(--gl-green-500)' : 'transparent'), marginBottom: -1, color: on ? 'var(--text-heading)' : 'var(--text-muted)', font: 'inherit', fontSize: 16, fontWeight: on ? 700 : 500, cursor: 'pointer' }}>{l}</button>;
      })}
    </div>
  );
}
