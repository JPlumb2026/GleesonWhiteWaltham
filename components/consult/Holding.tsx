import type { ReactNode } from 'react';
import { Badge } from '@/components/ds/Badge';
import { Icon } from '@/components/ds/Icon';
import { InfoTiles, NameWithVillage } from '@/components/consult/Sections';
import { site } from '@/content/site.config';

// Holding page shown from the leaflet drop until the full site goes live on exhibition day.
// Copy is the approved text; edit with care.

const PROPOSALS: [string, string][] = [
  ['key-round', '25% affordable homes, which is 50 homes if 200 are built'],
  ['bed-double', 'More than 50% of homes would be 2 or 3 bedroom homes, in accordance with the Neighbourhood Plan'],
  ['accessibility', 'At least 15% of homes designed to be accessible and adaptable'],
  ['trees', 'More than half of the site kept as open space, with new play areas, tree planting, landscaping and drainage features'],
  ['droplets', 'No homes in the areas of the site at higher risk of river flooding, and a drainage system designed to manage surface water'],
  ['bus', 'Access from Leighton Road, a new footway towards the village, and new bus stops being investigated'],
];

const h2 = { fontSize: 'clamp(24px, 2.6vw, 30px)', fontWeight: 600 } as const;

export function HoldingPage() {
  const { exhibition: ex, contact } = site;
  return (
    <>
      <section style={{ background: 'var(--gl-forest-900)', padding: 'clamp(56px, 7vw, 96px) 0' }}>
        <div className="wrap">
          <Badge tone="brand" style={{ marginBottom: 18 }}>Public exhibition: {ex.date}</Badge>
          <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 700, lineHeight: 1.1 }}><NameWithVillage /></h1>
          <p style={{ color: '#fff', fontSize: 'clamp(19px, 2vw, 24px)', fontWeight: 300, marginTop: 14 }}>Early plans for new homes</p>
        </div>
      </section>

      <section style={{ padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap holding-intro">
          <div style={{ display: 'grid', gap: 20, color: 'var(--gl-forest-900)' }}>
            <p style={{ fontSize: 'clamp(18px, 1.8vw, 21px)', lineHeight: 1.55 }}>
              Gleeson Land is preparing early proposals for up to 200 new homes on land south of Stoke Hammond and west of Leighton Road. Most of the site is in Soulbury Parish, next to Stoke Hammond village.
            </p>
            <p style={{ fontSize: 17, lineHeight: 1.65 }}>
              Buckinghamshire needs more homes, including more affordable homes. We are at an early stage and no planning application has been submitted. We want to hear from local people while the proposals can still be shaped, so that any future application reflects the needs of the area.
            </p>
          </div>
          <SitePlan />
        </div>
        {site.sitePin && <SiteLocation pin={site.sitePin} />}
      </section>

      <section aria-labelledby="exhibition" style={{ background: 'var(--gl-mist-100)', padding: 'clamp(56px, 7vw, 88px) 0' }}>
        <div className="wrap holding-event">
          <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
            <h2 id="exhibition" style={h2}>Come and meet the project team</h2>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 2, background: 'var(--gl-mist-100)' }}>
              <EventRow icon="calendar" label="Date"><strong style={{ fontSize: 18 }}>{ex.date}</strong></EventRow>
              <EventRow icon="map-pin" label="Venue">{ex.venue}</EventRow>
              <EventRow icon="clock" label="Times">{ex.sessions.map((s) => <div key={s}>{s}</div>)}</EventRow>
            </ul>
            <p style={{ fontSize: 16, color: 'var(--gl-forest-900)', borderLeft: '4px solid var(--gl-green-500)', paddingLeft: 16 }}>
              No need to book. Come along at any point to see the plans, ask questions and give us your feedback in person.
            </p>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <iframe
              src={ex.mapEmbed}
              title="Map showing Stoke Hammond Community Centre"
              style={{ border: 0, width: '100%', aspectRatio: '4 / 3', minHeight: 300, background: '#fff' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <a href="https://www.google.com/maps/search/?api=1&query=Stoke+Hammond+Community+Centre+MK17+9DB" target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              Open in Google Maps<Icon name="external-link" size={14} />
            </a>
          </div>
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
              The exhibition boards and an online feedback form will be available on this website from 3:30pm on 3 November 2026. Please check back then.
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
              { icon: 'mail', label: 'Email', value: <a href={`mailto:${contact.email}`} style={{ color: 'inherit' }}>{contact.email}</a> },
              { icon: 'phone', label: 'Phone', value: <a href={`tel:${contact.phone.replace(/\s/g, '')}`} style={{ color: 'inherit' }}>{contact.phone}</a> },
            ]}
          />
        </div>
      </section>
    </>
  );
}

// Plan key rebuilt as text (from the supplied key image) so it stays legible beside the plan at any width.
const KEY: [ReactNode, string][] = [
  [<svg viewBox="0 0 40 20"><line x1="2" y1="10" x2="38" y2="10" stroke="#e3141b" strokeWidth="3" /></svg>, 'Site boundary (14.20ha / 35.10ac)'],
  [<svg viewBox="0 0 40 20"><rect x="2" y="2" width="36" height="16" rx="3" fill="#f4dca6" /></svg>, 'Potential areas for development'],
  [<svg viewBox="0 0 40 20"><rect x="2" y="2" width="36" height="16" rx="3" fill="#9fc2c6" /></svg>, 'Open space'],
  [<svg viewBox="0 0 40 20"><line x1="3" y1="10" x2="38" y2="10" stroke="#6f8f72" strokeWidth="3" strokeLinecap="round" strokeDasharray="0 6" /></svg>, 'Footpath through open space; and emergency access'],
  [<svg viewBox="0 0 40 20"><line x1="2" y1="10" x2="38" y2="10" stroke="#e2dcc0" strokeWidth="4" /></svg>, 'Main route'],
  [<svg viewBox="0 0 40 20"><line x1="2" y1="10" x2="38" y2="10" stroke="#ea6a1f" strokeWidth="4" strokeDasharray="6 3" /></svg>, 'Public right of way'],
  [<svg viewBox="0 0 40 20"><path d="M3 7h24V3l10 7-10 7v-4H3z" fill="#943f33" /></svg>, 'Main access'],
  [<svg viewBox="0 0 40 20"><path d="M3 7h24V3l10 7-10 7v-4H3z" fill="#d8612f" /></svg>, 'Emergency access'],
  [<svg viewBox="0 0 40 20"><circle cx="20" cy="10" r="8.5" fill="#e8781c" /><rect x="15.5" y="5.5" width="9" height="8" rx="1.5" fill="#fff" /><rect x="16.8" y="7" width="6.4" height="3" fill="#e8781c" /><rect x="15.5" y="13" width="2.4" height="2" fill="#fff" /><rect x="22.1" y="13" width="2.4" height="2" fill="#fff" /></svg>, 'Potential location of proposed bus stop'],
];

function SiteLocation({ pin }: { pin: { lat: number; lng: number } }) {
  const embed = `https://maps.google.com/maps?q=${pin.lat},${pin.lng}&t=k&z=16&output=embed`; // t=k: satellite view, matching the supplied embed
  return (
    <div className="wrap" style={{ marginTop: 'clamp(48px, 6vw, 72px)' }}>
      <div role="region" aria-labelledby="site-location" className="holding-location">
        <div style={{ position: 'relative' }}>
          <iframe
            src={embed}
            title="Map showing the approximate site location, south of Stoke Hammond"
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
            The site is directly south of Stoke Hammond and extends along the western edge of Leighton Road. It comprises approximately 14 hectares.
          </p>
          <a href={`https://www.google.com/maps/search/?api=1&query=${pin.lat},${pin.lng}`} target="_blank" rel="noopener" style={{ fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            Open in Google Maps<Icon name="external-link" size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

function SitePlan() {
  return (
    <figure style={{ margin: 0, display: 'grid', gap: 16 }}>
      <a href="/holding/site-plan.webp" target="_blank" rel="noopener" style={{ display: 'block', background: '#fff' }}>
        <img
          src="/holding/site-plan.webp"
          width={1143}
          height={1256}
          alt="Early site plan. The site boundary, outlined in red, covers land south of Stoke Hammond between Leighton Road and the railway. Potential areas for development sit in the centre and north of the site, served by a main route from a main site access on Leighton Road. Open space with footpaths and leisure routes surrounds them, with a larger area of open space to the south. A public right of way crosses the north-west of the site. Pedestrian and cyclist access, also for emergencies, joins Leighton Road further south, and two potential bus stop locations are shown on Leighton Road."
          style={{ display: 'block', width: '100%', height: 'auto' }}
        />
      </a>
      <figcaption style={{ display: 'grid', gap: 14 }}>
        <ul className="plan-key" aria-label="Plan key">
          {KEY.map(([swatch, label]) => <li key={label}><span aria-hidden="true">{swatch}</span>{label}</li>)}
        </ul>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, fontSize: 13, color: 'var(--text-muted)' }}>
          <span>Early site plan, subject to change.</span>
          <a href="/holding/site-plan.webp" target="_blank" rel="noopener" style={{ fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>View full-size plan<Icon name="external-link" size={14} /></a>
        </div>
      </figcaption>
    </figure>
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
