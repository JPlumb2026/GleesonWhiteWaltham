import React from 'react';
import { Icon } from '../core/Icon.jsx';
const labelS = { display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-heading)', marginBottom: 6 };
const helpS = (err) => ({ fontSize: 13, marginTop: 6, color: err ? 'var(--status-error)' : 'var(--text-muted)' });
export function Select({ label, hint, error, options = [], id, style, ...rest }) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return (
    <div style={{ fontFamily: 'var(--font-body)', ...style }}>
      {label && <label htmlFor={fid} style={labelS}>{label}</label>}
      <div style={{ position: 'relative' }}>
        <select id={fid} onFocus={() => setF(true)} onBlur={() => setF(false)} {...rest} style={{ appearance: 'none', width: '100%', height: 48, padding: '0 40px 0 14px', font: 'inherit', fontSize: 16, color: 'var(--text-body)', background: '#fff', border: '1px solid ' + (error ? 'var(--status-error)' : f ? 'var(--gl-forest-900)' : 'var(--border-strong)'), borderRadius: 'var(--radius-md)', boxShadow: f ? 'var(--focus-ring)' : 'none', outline: 'none', cursor: 'pointer' }}>
          {options.map((o) => typeof o === 'string' ? <option key={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <Icon name="chevron-down" size={18} color="var(--gl-forest-900)" style={{ position: 'absolute', right: 14, top: 15, pointerEvents: 'none' }} />
      </div>
      {(hint || error) && <div style={helpS(error)}>{error || hint}</div>}
    </div>
  );
}
