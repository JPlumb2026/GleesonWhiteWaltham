import React from 'react';
import { Icon } from './Icon.jsx';
export function IconButton({ icon, label, variant = 'outline', size = 44, active, style, ...rest }) {
  const [h, setH] = React.useState(false);
  const base = variant === 'solid' ? { background: 'var(--gl-forest-900)', color: '#fff', border: 'none' } : variant === 'plain' ? { background: h ? 'var(--gl-green-50)' : 'transparent', color: 'var(--gl-forest-900)', border: 'none' } : { background: h ? 'var(--gl-green-50)' : '#fff', color: 'var(--gl-forest-900)', border: '1px solid var(--border-strong)' };
  return (
    <button aria-label={label} title={label} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} {...rest}
      style={{ width: size, height: size, borderRadius: '50%', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background var(--dur-base)', padding: 0, ...base, ...(active ? { color: 'var(--gl-green-700)' } : null), ...style }}>
      <Icon name={icon} size={Math.round(size * 0.45)} />
    </button>
  );
}
