import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ds/Icon';
import { Tbc } from '@/components/Tbc';
import { formatDate, site } from '@/content/site.config';

export function PageHeader({ title, lede }: { title: string; lede?: ReactNode }) {
  return (
    <section style={{ background: 'var(--gl-forest-900)', padding: 'clamp(48px, 6vw, 64px) 0 clamp(52px, 6vw, 72px)' }}>
      <div className="wrap">
        <Link href="/" style={{ color: 'var(--gl-mint-500)', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Home</Link>
        <h1 style={{ color: '#fff', fontSize: 'clamp(30px, 3.4vw, 44px)', fontWeight: 700, lineHeight: 1.1, marginTop: 14 }}>{title}</h1>
        {lede && <p style={{ color: '#fff', fontSize: 18, fontWeight: 300, marginTop: 14, maxWidth: 760 }}>{lede}</p>}
      </div>
    </section>
  );
}

/** Site name with the village picked out in mint, e.g. "Land south of *Stoke Hammond*". */
export function NameWithVillage() {
  const i = site.name.indexOf(site.village);
  if (i < 0) return <>{site.name}, <span style={{ color: 'var(--gl-mint-500)' }}>{site.village}</span></>;
  return <>{site.name.slice(0, i)}<span style={{ color: 'var(--gl-mint-500)' }}>{site.village}</span>{site.name.slice(i + site.village.length)}</>;
}

/** Tiles with a green top rule and a mint icon square (contact details, exhibition info). */
export function InfoTiles({ items, className = 'grid-tiles-3' }: { items: { icon: string; label: string; value: ReactNode; note?: string }[]; className?: string }) {
  return (
    <div className={className}>
      {items.map((it) => (
        <div key={it.label} style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
          <span style={{ width: 40, height: 40, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: 'var(--gl-forest-900)' }}><Icon name={it.icon} size={20} /></span>
          <div style={{ minWidth: 0 }}>
            <div style={{ fontWeight: 700, color: 'var(--gl-forest-900)' }}>{it.label}</div>
            <div style={{ fontSize: 17, color: 'var(--gl-forest-900)', marginTop: 2, overflowWrap: 'anywhere' }}>{it.value}</div>
            {it.note && <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 2 }}>{it.note}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A plain section with consistent vertical rhythm. */
export function Section({ children, tone = 'white', id, narrow, label }: { children: ReactNode; tone?: 'white' | 'mist' | 'forest'; id?: string; narrow?: boolean; label?: string }) {
  const bg = tone === 'mist' ? 'var(--gl-mist-100)' : tone === 'forest' ? 'var(--gl-forest-900)' : '#fff';
  return (
    <section id={id} aria-labelledby={label} className={tone === 'forest' ? 'on-dark' : undefined} style={{ background: bg, color: tone === 'forest' ? '#fff' : undefined, padding: 'clamp(48px, 6vw, 80px) 0' }}>
      <div className="wrap" style={narrow ? { maxWidth: 860 } : undefined}>{children}</div>
    </section>
  );
}

/** Body copy block: short paragraphs, headings, lists. */
export function Prose({ children }: { children: ReactNode }) {
  return <div className="prose">{children}</div>;
}

/** Large-number tiles (key facts, housing figures). */
export function FactTiles({ items, className = 'grid-tiles-3' }: { items: { value: ReactNode; label?: ReactNode; kicker?: ReactNode }[]; className?: string }) {
  return (
    <ul className={className} style={{ listStyle: 'none', margin: 0, padding: 0 }}>
      {items.map((it, i) => (
        <li key={i} style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '24px 28px', color: 'var(--gl-forest-900)' }}>
          {it.kicker && <div style={{ fontSize: 15, lineHeight: 1.5, marginBottom: 6 }}>{it.kicker}</div>}
          <div style={{ fontSize: 'clamp(24px, 2.6vw, 32px)', fontWeight: 700, lineHeight: 1.15 }}>{it.value}</div>
          {it.label && <div style={{ fontSize: 15, lineHeight: 1.5, marginTop: 8 }}>{it.label}</div>}
        </li>
      ))}
    </ul>
  );
}

// ---- Values still awaiting confirmation (highlighted until set in site.config.ts) ----

export function ClosingDate() {
  return site.closesAt ? <>{formatDate(site.closesAt)}</> : <Tbc>CLOSING DATE</Tbc>;
}

/** The copy marks the project phone line as unconfirmed; the holding page uses site.contact.phone. */
export function PhoneLine() {
  return <Tbc>{`PROJECT PHONE LINE – holding page uses ${site.contact.phone}`}</Tbc>;
}

export function FreepostAddress() {
  return <Tbc>FREEPOST ADDRESS - TBC</Tbc>;
}

export function EmailLink() {
  return <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>;
}
