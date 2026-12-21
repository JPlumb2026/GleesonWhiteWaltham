import React from 'react';
import { Icon } from '../core/Icon.jsx';
import { Badge } from '../core/Badge.jsx';
export function DevelopmentCard({ name, location, price, bedrooms, image, badge, saved, onSave, onClick, style }) {
  const [h, setH] = React.useState(false);
  return (
    <div onClick={onClick} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ background: '#fff', borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: h ? 'var(--shadow-lg)' : 'var(--shadow-md)', transform: h ? 'translateY(-2px)' : 'none', transition: 'all var(--dur-slow) var(--ease-standard)', cursor: onClick ? 'pointer' : undefined, fontFamily: 'var(--font-body)', display: 'flex', flexDirection: 'column', ...style }}>
      <div style={{ position: 'relative', aspectRatio: '3 / 2', background: 'var(--gl-stone-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-subtle)', fontSize: 13 }}>
        {image ? <img src={image} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /> : <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Icon name="image" size={18} />Development photo</span>}
        {badge && <Badge tone="brand" style={{ position: 'absolute', top: 12, left: 12 }}>{badge}</Badge>}
        {onSave && <button aria-label="Save" onClick={(e) => { e.stopPropagation(); onSave(); }} style={{ position: 'absolute', top: 10, right: 10, width: 38, height: 38, borderRadius: '50%', border: 'none', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: saved ? 'var(--gl-green-700)' : 'var(--gl-forest-900)' }}><Icon name="heart" size={18} /></button>}
      </div>
      <div style={{ padding: '18px 20px 20px', display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
        <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-heading)', lineHeight: 1.25 }}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: 'var(--text-muted)' }}><Icon name="map-pin" size={15} />{location}</div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--border-default)' }}>
          <div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Prices from</div><div style={{ fontSize: 22, fontWeight: 800, color: 'var(--text-heading)' }}>{price}</div></div>
          {bedrooms && <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--text-heading)' }}><Icon name="bed-double" size={18} />{bedrooms}</div>}
        </div>
      </div>
    </div>
  );
}
