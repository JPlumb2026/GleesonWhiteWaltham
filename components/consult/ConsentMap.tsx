'use client';
import { useState } from 'react';
import { Icon } from '@/components/ds/Icon';

// Google Maps sets cookies, so the embed only loads after the visitor chooses to show it.
export function ConsentMap({ src, title, label, openUrl }: { src: string; title: string; label?: string; openUrl: string }) {
  const [show, setShow] = useState(false);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ position: 'relative', aspectRatio: '4 / 3', background: 'var(--gl-mist-200)' }}>
        {show ? (
          <iframe src={src} title={title} style={{ display: 'block', border: 0, width: '100%', height: '100%' }} allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <div style={{ position: 'absolute', inset: 0, display: 'grid', placeContent: 'center', justifyItems: 'center', gap: 12, padding: 24, textAlign: 'center', color: 'var(--gl-forest-900)' }}>
            <Icon name="map" size={36} color="var(--gl-forest-700)" />
            <p style={{ fontSize: 15, maxWidth: 360 }}>This map is provided by Google, which may set cookies on your device.</p>
            <button type="button" className="gl-btn gl-btn--md gl-btn--primary" onClick={() => setShow(true)}>Show map</button>
          </div>
        )}
        {show && label && (
          <span style={{ position: 'absolute', left: 12, bottom: 12, background: 'var(--gl-forest-900)', color: '#fff', fontSize: 13, fontWeight: 600, padding: '6px 10px', borderRadius: 'var(--radius-sm)', display: 'inline-flex', alignItems: 'center', gap: 6, pointerEvents: 'none' }}>
            <Icon name="map-pin" size={14} color="var(--gl-mint-500)" />{label}
          </span>
        )}
      </div>
      <a href={openUrl} target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6, width: 'fit-content' }}>
        Open in Google Maps<Icon name="external-link" size={14} />
      </a>
    </div>
  );
}
