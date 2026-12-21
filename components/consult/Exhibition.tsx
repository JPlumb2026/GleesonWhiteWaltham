import Link from 'next/link';
import { Icon } from '@/components/ds/Icon';
import { Tbc } from '@/components/Tbc';
import { site } from '@/content/site.config';

/** "Come and meet the project team" details box. */
export function ExhibitionBox() {
  const ex = site.exhibition;
  const rows: [string, string, React.ReactNode][] = [
    ['calendar', 'Date', <strong key="d">{ex.date ?? <Tbc>EXHIBITION DATE</Tbc>}</strong>],
    ['clock', 'Times', ex.sessions.length ? ex.sessions.map((s) => <div key={s}>{s}</div>) : <Tbc>SESSION TIMES</Tbc>],
    ['map-pin', 'Venue', ex.venue ?? <Tbc>VENUE AND ADDRESS</Tbc>],
  ];
  return (
    <div id="exhibition" style={{ scrollMarginTop: 110, background: '#fff', color: 'var(--gl-forest-900)', borderTop: '3px solid var(--gl-green-500)', padding: 'clamp(20px, 3vw, 32px)', display: 'grid', gap: 18, maxWidth: 760 }}>
      <h3 style={{ fontSize: 22, fontWeight: 600 }}>Come and meet the project team</h3>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 14 }}>
        {rows.map(([icon, label, value]) => (
          <li key={label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
            <span style={{ width: 36, height: 36, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><Icon name={icon} size={18} /></span>
            <div style={{ fontSize: 16, lineHeight: 1.5 }}><span className="visually-hidden">{label}: </span>{value}</div>
          </li>
        ))}
      </ul>
      <p style={{ fontSize: 16, borderLeft: '4px solid var(--gl-green-500)', paddingLeft: 14 }}>No need to book. Come along at any point to see the plans, ask questions and give us your feedback in person.</p>
      <p style={{ fontSize: 16 }}>Can&apos;t make it? All the information from the exhibition is on this website, in <Link href="/why">Why</Link> and <Link href="/the-proposals">The proposals</Link>, and you can <Link href="/have-your-say">give your feedback online</Link>.</p>
    </div>
  );
}
