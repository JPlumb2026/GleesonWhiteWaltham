import React from 'react';
import { Icon } from './Icon.jsx';
export function Tag({ icon, selected, onClick, onRemove, children, style }) {
  const interactive = !!onClick;
  return (
    <span onClick={onClick} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, height: 34, padding: '0 14px', borderRadius: 'var(--radius-pill)', border: '1px solid ' + (selected ? 'var(--gl-forest-900)' : 'var(--border-strong)'), background: selected ? 'var(--gl-forest-900)' : '#fff', color: selected ? '#fff' : 'var(--text-body)', fontSize: 14, fontWeight: 500, cursor: interactive ? 'pointer' : 'default', fontFamily: 'var(--font-body)', transition: 'all var(--dur-base)', ...style }}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {onRemove && <span onClick={(e) => { e.stopPropagation(); onRemove(); }} style={{ display: 'inline-flex', cursor: 'pointer' }}><Icon name="x" size={14} /></span>}
    </span>
  );
}
