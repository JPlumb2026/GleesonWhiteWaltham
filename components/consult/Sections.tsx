import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { Icon } from '@/components/ds/Icon';
import { Tbc } from '@/components/Tbc';
import { formatDate, isClosed, site } from '@/content/site.config';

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

/** Site name with the highlight picked out in mint, e.g. "Land east of *Waltham Road*". */
export function NameWithHighlight() {
  const { name, highlight: h } = site;
  const mint = <span style={{ color: 'var(--gl-mint-500)' }}>{h}</span>;
  const i = name.indexOf(h);
  if (i < 0) return <>{name}, {mint}</>;
  return <>{name.slice(0, i)}{mint}{name.slice(i + h.length)}</>;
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

export function PhoneLine({ style }: { style?: CSSProperties }) {
  const { phone } = site.contact;
  return phone ? <a href={`tel:${phone.replace(/\s/g, '')}`} style={style}>{phone}</a> : <Tbc>PHONE NUMBER</Tbc>;
}

export function FreepostAddress() {
  return site.contact.freepost ? <>{site.contact.freepost}</> : <Tbc>FREEPOST ADDRESS</Tbc>;
}

export function EmailLink({ style }: { style?: CSSProperties }) {
  const { email } = site.contact;
  return email ? <a href={`mailto:${email}`} style={style}>{email}</a> : <Tbc>PROJECT EMAIL</Tbc>;
}

/** The deciding council, e.g. "the Royal Borough of Windsor and Maidenhead". Capitalised at the start of a sentence. */
export function Council({ start }: { start?: boolean }) {
  if (!site.council) return <Tbc>COUNCIL</Tbc>;
  return <>{start ? site.council.charAt(0).toUpperCase() + site.council.slice(1) : site.council}</>;
}

export function OpensAt() {
  return site.opens ? <>{site.opens}</> : <Tbc>OPENING DATE AND TIME</Tbc>;
}

export function ClosesAt() {
  return site.closes ? <>{site.closes}</> : <Tbc>CLOSING DATE AND TIME</Tbc>;
}

export function LocationLine() {
  return site.locationLine ? <>{site.locationLine}</> : <Tbc>LOCATION LINE</Tbc>;
}

/** Simple data table (project team, design steps, timeline). First column is the row header. */
export function DataTable({ caption, head, rows }: { caption?: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        {caption && <caption className="visually-hidden">{caption}</caption>}
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j}>{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

/** Consultation dates, as worded on the boards. */
export function ConsultationDates() {
  return (
    <div className="dates-band">
      <Icon name="calendar" size={22} color="var(--gl-forest-900)" />
      {isClosed()
        ? <p>The consultation ran from <strong><OpensAt /></strong> to <strong><ClosesAt /></strong>, and has now closed.</p>
        : <p>Consultation opens <strong><OpensAt /></strong> and closes <strong><ClosesAt /></strong>.</p>}
    </div>
  );
}

/** Jump links to the sections of a long page. */
export function OnThisPage({ items }: { items: [string, string][] }) {
  return (
    <nav aria-label="On this page" className="on-this-page">
      <div className="wrap">
        <span className="on-this-page__label">On this page</span>
        <ul>{items.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ul>
      </div>
    </nav>
  );
}

/** Closing prompt that leads on to the next page. */
export function NextStep({ title, text, href, label }: { title: string; text: ReactNode; href: string; label: string }) {
  return (
    <section className="on-dark" style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(48px, 6vw, 72px) 0' }}>
      <div className="wrap" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <div style={{ maxWidth: 680, display: 'grid', gap: 10 }}>
          <h2 style={{ color: 'var(--gl-mint-500)', fontSize: 'clamp(24px, 2.6vw, 30px)', fontWeight: 600 }}>{title}</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6 }}>{text}</p>
        </div>
        <Link href={href} className="gl-btn gl-btn--lg gl-btn--brand">{label}</Link>
      </div>
    </section>
  );
}
