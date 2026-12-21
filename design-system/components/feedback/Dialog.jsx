import React from 'react';
import { IconButton } from '../core/IconButton.jsx';
export function Dialog({ open, title, onClose, children, footer, width = 520, inline }) {
  if (!open) return null;
  const panel = (
    <div role="dialog" aria-modal="true" style={{ width, maxWidth: '100%', background: '#fff', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', fontFamily: 'var(--font-body)', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, padding: '20px 24px 0' }}>
        <h3 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: 'var(--text-heading)' }}>{title}</h3>
        {onClose && <IconButton icon="x" label="Close" variant="plain" size={40} onClick={onClose} />}
      </div>
      <div style={{ padding: '12px 24px 24px', color: 'var(--text-body)', lineHeight: 1.6 }}>{children}</div>
      {footer && <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12, padding: '16px 24px', background: 'var(--surface-muted)', borderTop: '1px solid var(--border-default)' }}>{footer}</div>}
    </div>
  );
  if (inline) return panel;
  return <div onClick={(e) => e.target === e.currentTarget && onClose && onClose()} style={{ position: 'fixed', inset: 0, background: 'rgba(0,59,47,.55)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, zIndex: 1000 }}>{panel}</div>;
}
