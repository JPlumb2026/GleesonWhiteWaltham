import React from 'react';
export function Radio({ label, checked, defaultChecked, onChange, disabled, name, value, style }) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-body)', ...style }}>
      <input type="radio" name={name} value={value} checked={on} disabled={disabled} onChange={(e) => { setC(e.target.checked); onChange && onChange(e); }} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
      <span style={{ width: 22, height: 22, flex: 'none', borderRadius: '50%', border: '2px solid ' + (on ? 'var(--gl-forest-900)' : 'var(--border-strong)'), background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all var(--dur-fast)', boxSizing: 'border-box' }}>
        {on && <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--gl-green-500)' }} />}
      </span>
      {label}
    </label>
  );
}
