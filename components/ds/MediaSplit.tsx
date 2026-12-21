import type { CSSProperties, ReactNode } from 'react';

export function MediaSplit({ image, imageAlt = '', imageSide = 'left', tone = 'white', title, accentTitle = false, children, style }: {
  image?: string; imageAlt?: string; imageSide?: 'left' | 'right'; tone?: 'white' | 'mist'; title?: string; accentTitle?: boolean; children: ReactNode; style?: CSSProperties;
}) {
  return (
    <section style={{ display: 'flex', flexWrap: 'wrap', flexDirection: imageSide === 'right' ? 'row-reverse' : 'row', background: tone === 'mist' ? 'var(--surface-mist)' : '#fff', ...style }}>
      <div style={{ flex: '1 1 420px', minHeight: 360, position: 'relative', background: 'var(--gl-stone-100)' }}>
        {image
          ? <img src={image} alt={imageAlt} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
          : <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: 'var(--text-subtle)' }}>Lifestyle photo</span>}
      </div>
      <div style={{ flex: '1 1 420px', padding: 'clamp(40px,5vw,72px) clamp(24px,4vw,52px)', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 16, fontSize: 15, lineHeight: 1.6, color: 'var(--gl-forest-900)' }}>
        {title && <h2 style={{ fontSize: 26, fontWeight: 500, lineHeight: 1.25, color: accentTitle ? 'var(--text-accent)' : 'var(--text-heading)' }}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}
