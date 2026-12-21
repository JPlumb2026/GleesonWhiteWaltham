import React from 'react';
import { Icon } from '../core/Icon.jsx';
export function Checkbox({ label, checked, defaultChecked, onChange, disabled, name, value, style }) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-body)', ...style }}>
      <input type="checkbox" name={name} value={value} checked={on} disabled={disabled} onChange={(e) => { setC(e.target.checked); onChange && onChange(e); }} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
      <span style={{ width: 22, height: 22, flex: 'none', borderRadius: 'var(--radius-sm)', border: '2px solid ' + (on ? 'var(--gl-forest-900)' : 'var(--border-strong)'), background: on ? 'var(--gl-forest-900)' : '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all var(--dur-fast)', boxSizing: 'border-box' }}>
        {on && <Icon name="check" size={14} color="#fff" />}
      </span>
      {label}
    </label>
  );
}
