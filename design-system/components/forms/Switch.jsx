import React from 'react';
export function Switch({ label, checked, defaultChecked, onChange, disabled, style }) {
  const [c, setC] = React.useState(!!defaultChecked);
  const on = checked ?? c;
  return (
    <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.5 : 1, fontFamily: 'var(--font-body)', fontSize: 16, color: 'var(--text-body)', ...style }}>
      <span role="switch" aria-checked={on} onClick={() => { if (disabled) return; setC(!on); onChange && onChange(!on); }} style={{ width: 44, height: 26, borderRadius: 13, background: on ? 'var(--gl-green-500)' : 'var(--gl-stone-300)', position: 'relative', transition: 'background var(--dur-base)', flex: 'none' }}>
        <span style={{ position: 'absolute', top: 3, left: on ? 21 : 3, width: 20, height: 20, borderRadius: '50%', background: '#fff', boxShadow: 'var(--shadow-sm)', transition: 'left var(--dur-base) var(--ease-standard)' }} />
      </span>
      {label}
    </label>
  );
}
