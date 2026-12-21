import React from 'react';
import { Icon } from './Icon.jsx';
const V = {
  primary: { background: 'var(--gl-forest-900)', color: '#fff', border: 'none' },
  accent: { background: '#89c784', color: '#fff', border: 'none' },
  secondary: { background: 'transparent', color: 'var(--gl-forest-900)', border: 'none', boxShadow: 'inset 0 0 0 2px var(--gl-forest-900)' },
  inverse: { background: '#fff', color: 'var(--gl-forest-900)', border: 'none' },
  ghost: { background: 'transparent', color: 'var(--gl-forest-900)', border: 'none' },
  brand: { background: 'var(--gl-green-500)', color: '#fff', border: 'none' },
  onDark: { background: '#406c64', color: '#fff', border: 'none' },
  slate: { background: 'var(--gl-slate-600)', color: '#fff', border: 'none' },
};
const H = { primary: { background: '#dee1e2', color: '#fff', boxShadow: 'var(--shadow-md)' }, accent: { background: 'var(--gl-forest-900)' }, secondary: { background: 'var(--gl-forest-900)', color: '#fff' }, inverse: { background: 'var(--gl-green-100)' }, ghost: { background: 'var(--gl-green-50)' }, slate: { background: '#4b565e' }, brand: {}, onDark: { background: '#fff', color: 'var(--gl-forest-900)', boxShadow: '0 4px 14px rgba(0,0,0,.25)' } };
const S = { sm: { height: 30, padding: '0 16px', fontSize: 13 }, md: { height: 40, padding: '0 28px', fontSize: 16 }, lg: { height: 52, padding: '0 36px', fontSize: 18 } };
const DIS = { accent: { background: '#c4e3c1', color: '#fff' } };
export function Button({ variant = 'primary', size = 'md', iconLeft, iconRight, fullWidth, disabled, children, style, ...rest }) {
  const [h, setH] = React.useState(false);
  const [p, setP] = React.useState(false);
  return (
    <button disabled={disabled} onMouseEnter={() => setH(true)} onMouseLeave={() => { setH(false); setP(false); }} onMouseDown={() => setP(true)} onMouseUp={() => setP(false)} {...rest}
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 'var(--radius-sm)', fontFamily: 'var(--font-body)', fontWeight: 700, cursor: disabled ? 'not-allowed' : 'pointer', transition: 'background var(--dur-base) var(--ease-standard), color var(--dur-base), transform var(--dur-fast)', width: fullWidth ? '100%' : undefined, whiteSpace: 'nowrap', outline: 'none', boxSizing: 'border-box', ...S[size], ...V[variant], ...(h && !disabled ? H[variant] : null), transform: p && !disabled ? 'scale(.98)' : h && !disabled && variant === 'brand' ? 'scale(1.06)' : 'none', ...(disabled ? (DIS[variant] || { background: 'var(--gl-mist-100)', color: '#fff', boxShadow: 'var(--shadow-md)' }) : null), ...style }}>
      {iconLeft && <Icon name={iconLeft} size={size === 'sm' ? 16 : 18} />}
      {children}
      {iconRight && <Icon name={iconRight} size={size === 'sm' ? 16 : 18} />}
    </button>
  );
}
