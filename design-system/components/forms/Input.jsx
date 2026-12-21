import React from 'react';
import { Icon } from '../core/Icon.jsx';
const labelS = { display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-heading)', marginBottom: 6 };
const helpS = (err) => ({ fontSize: 13, marginTop: 6, color: err ? 'var(--status-error)' : 'var(--text-muted)' });
export function Input({ label, hint, error, icon, id, style, disabled, ...rest }) {
  const [f, setF] = React.useState(false);
  const fid = id || React.useId();
  return (
    <div style={{ fontFamily: 'var(--font-body)', ...style }}>
      {label && <label htmlFor={fid} style={labelS}>{label}</label>}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 48, padding: '0 14px', background: disabled ? 'var(--surface-sunken)' : '#fff', border: '1px solid ' + (error ? 'var(--status-error)' : f ? 'var(--gl-forest-900)' : 'var(--border-strong)'), borderRadius: 'var(--radius-md)', boxShadow: f ? 'var(--focus-ring)' : 'none', transition: 'box-shadow var(--dur-fast), border-color var(--dur-fast)', color: 'var(--text-muted)' }}>
        {icon && <Icon name={icon} size={18} />}
        <input id={fid} disabled={disabled} onFocus={() => setF(true)} onBlur={() => setF(false)} {...rest} style={{ flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent', font: 'inherit', fontSize: 16, color: 'var(--text-body)' }} />
      </div>
      {(hint || error) && <div style={helpS(error)}>{error || hint}</div>}
    </div>
  );
}
