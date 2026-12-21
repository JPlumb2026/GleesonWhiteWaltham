import React from 'react';
import { Icon } from '../core/Icon.jsx';
const I = { success: ['circle-check', 'var(--gl-green-500)'], error: ['circle-alert', '#f08a7e'], info: ['info', '#fff'] };
export function Toast({ tone = 'success', title, children, onClose, style }) {
  const [ic, col] = I[tone];
  return (
    <div role="status" style={{ display: 'flex', gap: 12, alignItems: 'flex-start', width: 380, maxWidth: '100%', padding: '14px 16px', background: 'var(--gl-forest-900)', color: '#fff', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-lg)', fontFamily: 'var(--font-body)', boxSizing: 'border-box', ...style }}>
      <Icon name={ic} size={22} color={col} />
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && <div style={{ fontWeight: 700, fontSize: 15 }}>{title}</div>}
        {children && <div style={{ fontSize: 14, opacity: 0.85, marginTop: 2 }}>{children}</div>}
      </div>
      {onClose && <span onClick={onClose} style={{ cursor: 'pointer', display: 'inline-flex' }}><Icon name="x" size={18} /></span>}
    </div>
  );
}
