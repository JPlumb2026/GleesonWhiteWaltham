import React from 'react';
const T = {
  brand: ['var(--gl-green-500)', 'var(--gl-forest-900)'],
  forest: ['var(--gl-forest-900)', '#fff'],
  success: ['var(--status-success-bg)', 'var(--status-success)'],
  warning: ['var(--status-warning-bg)', 'var(--status-warning)'],
  error: ['var(--status-error-bg)', 'var(--status-error)'],
  neutral: ['var(--surface-sunken)', 'var(--text-muted)'],
};
export function Badge({ tone = 'brand', children, style }) {
  const [bg, fg] = T[tone];
  return <span style={{ display: 'inline-flex', alignItems: 'center', height: 24, padding: '0 10px', borderRadius: 'var(--radius-sm)', background: bg, color: fg, fontSize: 12, fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', fontFamily: 'var(--font-body)', whiteSpace: 'nowrap', ...style }}>{children}</span>;
}
