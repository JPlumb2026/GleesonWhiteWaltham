import type { ReactNode } from 'react';
import { Badge } from '@/components/ds/Badge';
import { Icon } from '@/components/ds/Icon';
import { Council, EmailLink, InfoTiles, NameWithHighlight, PhoneLine } from '@/components/consult/Sections';
import { ImagePlaceholder, Tbc } from '@/components/Tbc';
import { site } from '@/content/site.config';

// Holding page shown from the leaflet drop until the full site goes live on exhibition day.
// Replace each placeholder with the approved leaflet text.

const PROPOSALS: [string, ReactNode][] = [
  ['key-round', <Tbc key="a">AFFORDABLE HOMES, e.g. &quot;X% affordable homes&quot;</Tbc>],
  ['bed-double', <Tbc key="b">HOUSING MIX</Tbc>],
  ['trees', <Tbc key="c">OPEN SPACE, PLAY AND LANDSCAPING</Tbc>],
  ['droplets', <Tbc key="d">FLOOD RISK AND DRAINAGE</Tbc>],
  ['bus', <Tbc key="e">ACCESS FROM WALTHAM ROAD, WALKING, CYCLING AND BUSES</Tbc>],
];

const h2 = { fontSize: 'clamp(24px, 2.6vw, 30px)', fontWeight: 600 } as const;

export function HoldingPage() {
  const { exhibition: ex } = site;
  return (
    <>
      <section style={{ background: 'var(--gl-forest-900)', padding: 'clamp(56px, 7vw, 96px) 0' }}>
        <div className="wrap">
          <Badge tone="brand" style={{ marginBottom: 18 }}>Public exhibition: {ex.date ?? <Tbc>EXHIBITION DATE</Tbc>}</Badge>
          <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 700, lineHeight: 1.1 }}><NameWithHighlight /></h1>
          <p style={{ color: '#fff', fontSize: 'clamp(19px, 2vw, 24px)', fontWeight: 300, marginTop: 14 }}>Early plans for new homes</p>
        </div>
      </section>

      <section style={{ padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap holding-intro">
          <div style={{ display: 'grid', gap: 20, color: 'var(--gl-forest-900)' }}>
            <p style={{ fontSize: 'clamp(18px, 1.8vw, 21px)', lineHeight: 1.55 }}>
              Gleeson Land is preparing early proposals for <Tbc>NUMBER OF HOMES, e.g. &quot;up to X&quot;</Tbc> new homes on land east of Waltham Road, <Tbc>VILLAGE / PARISH</Tbc>.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.65 }}>
              <Tbc>WHY NEW HOMES ARE NEEDED IN THE AREA</Tbc> We are at an early stage and no planning application has been submitted. We want to hear from local people while the proposals can still be shaped, so that any future application reflects the needs of the area. Any application would be decided by <Council />.
            </p>
          </div>
          <ImagePlaceholder label="EARLY SITE PLAN WITH KEY" alt="Describe the site boundary, development areas, open space, accesses and routes" ratio="9 / 10" caption="Early site plan, subject to change." />
        </div>
        {site.sitePin && <SiteLocation pin={site.sitePin} />}
      </section>

      <section aria-labelledby="exhibition" style={{ background: 'var(--gl-mist-100)', padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap holding-event">
          <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            <h2 id="exhibition" style={h2}>Come and meet the project team</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 2, background: 'var(--gl-mist-100)' }}>
              <EventRow icon="calendar" label="Date"><strong style={{ fontSize: 18 }}>{ex.date ?? <Tbc>EXHIBITION DATE</Tbc>}</strong></EventRow>
              <EventRow icon="map-pin" label="Venue">{ex.venue ?? <Tbc>VENUE AND ADDRESS</Tbc>}</EventRow>
              <EventRow icon="clock" label="Times">{ex.sessions.length ? ex.sessions.map((s) => <div key={s}>{s}</div>) : <Tbc>SESSION TIMES</Tbc>}</EventRow>
            </ul>
            <p style={{ fontSize: 16, color: 'var(--gl-forest-900)', borderLeft: '4px solid var(--gl-green-500)', paddingLeft: 16 }}>
              No need to book. Come along at any point to see the plans, ask questions and give us your feedback in person.
            </p>
          </div>
          {ex.mapEmbed && ex.venue && (
            <div style={{ display: 'grid', gap: 8 }}>
              <iframe
                src={ex.mapEmbed}
                title={`Map showing ${ex.venue}`}
                style={{ border: 0, width: '100%', aspectRatio: '4 / 3', minHeight: 300, background: '#fff' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ex.venue)}`} target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                Open in Google Maps<Icon name="external-link" size={14} />
              </a>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="proposals" style={{ padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap">
          <h2 id="proposals" style={{ ...h2, marginBottom: 32 }}>What we are proposing</h2>
          <ul className="holding-grid">
            {PROPOSALS.map(([icon, text]) => (
              <li key={icon}>
                <span style={{ width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                  <Icon name={icon} size={24} color="var(--gl-green-500)" />
                </span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="cant-make-it" style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap">
          <div style={{ maxWidth: 760, display: 'grid', gap: 14 }}>
            <h2 id="cant-make-it" style={{ ...h2, color: 'var(--gl-mint-500)' }}>Can&apos;t make it?</h2>
            <p style={{ fontSize: 17, lineHeight: 1.6 }}>
              The exhibition boards and an online feedback form will be available on this website from <Tbc>GO-LIVE TIME AND DATE</Tbc>. Please check back then.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="get-in-touch" style={{ padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap" style={{ display: 'grid', gap: 24 }}>
          <div style={{ maxWidth: 760, display: 'grid', gap: 14 }}>
            <h2 id="get-in-touch" style={h2}>Get in touch</h2>
            <p style={{ fontSize: 17, color: 'var(--gl-forest-900)' }}>If you have a question before the exhibition, or would like to be kept informed, please contact the project team.</p>
          </div>
          <InfoTiles
            className="grid-tiles-2"
            items={[
              { icon: 'mail', label: 'Email', value: <EmailLink style={{ color: 'inherit' }} /> },
              { icon: 'phone', label: 'Phone', value: <PhoneLine style={{ color: 'inherit' }} /> },
            ]}
          />
        </div>
      </section>
    </>
  );
}

function SiteLocation({ pin }: { pin: { lat: number; lng: number } }) {
  const embed = `https://maps.google.com/maps?q=${pin.lat},${pin.lng}&t=k&z=16&output=embed`; // t=k: satellite view
  return (
    <div className="wrap" style={{ marginTop: 'clamp(48px, 6vw, 72px)' }}>
      <div role="region" aria-labelledby="site-location" className="holding-location">
        <div style={{ position: 'relative' }}>
          <iframe
            src={embed}
            title={`Map showing the approximate site location, ${site.name.toLowerCase()}`}
            style={{ display: 'block', border: 0, width: '100%', height: '100%', minHeight: 340, background: '#fff' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <span style={{ position: 'absolute', left: 12, bottom: 12, background: 'var(--gl-forest-900)', color: '#fff', fontSize: 13, fontWeight: 600, padding: '6px 10px', borderRadius: 'var(--radius-sm)', display: 'inline-flex', alignItems: 'center', gap: 6, pointerEvents: 'none' }}>
            <Icon name="map-pin" size={14} color="var(--gl-mint-500)" />Approximate site location
          </span>
        </div>
        <div style={{ padding: 'clamp(24px, 4vw, 44px)', display: 'grid', gap: 16, alignContent: 'center', color: 'var(--gl-forest-900)' }}>
          <h2 id="site-location" style={h2}>Site location</h2>
          <p style={{ fontSize: 17, lineHeight: 1.6 }}>
            The site is east of Waltham Road. <Tbc>SITE DESCRIPTION AND AREA IN HECTARES</Tbc>
          </p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${pin.lat},${pin.lng}`} target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Open in Google Maps<Icon name="external-link" size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

function EventRow({ icon, label, children }: { icon: string; label: string; children: ReactNode }) {
  return (
    <li style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '20px 24px', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <span style={{ width: 40, height: 40, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: 'var(--gl-forest-900)' }}><Icon name={icon} size={20} /></span>
      <div style={{ color: 'var(--gl-forest-900)', fontSize: 16, lineHeight: 1.5 }}>
        <div style={{ fontWeight: 700, fontSize: 14 }}>{label}</div>
        {children}
      </div>
    </li>
  );
}
