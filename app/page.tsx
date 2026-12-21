import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ds/Button';
import { ConsentMap } from '@/components/consult/ConsentMap';
import { ExhibitionBox } from '@/components/consult/Exhibition';
import { HoldingPage } from '@/components/consult/Holding';
import { PlanFigure } from '@/components/consult/Plan';
import { ClosingDate, ConsultationDates, DataTable, FactTiles, NextStep, Prose, Section } from '@/components/consult/Sections';
import { HOLDING, isClosed, site } from '@/content/site.config';

export const metadata: Metadata = HOLDING ? {} : {
  description: 'Early proposals from Gleeson Land for up to 200 new homes on land south of Stoke Hammond. See the plans and have your say.',
};

export default function HomePage() {
  if (HOLDING) return <HoldingPage />;
  const pin = site.sitePin;
  const closed = isClosed();
  return (
    <>
      <section className="on-dark" style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(48px, 6vw, 80px) 0' }}>
        <div className="wrap home-hero">
          <div style={{ display: 'grid', gap: 18, alignContent: 'center' }}>
            <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 700, lineHeight: 1.1 }}>
              Land south of <span style={{ color: 'var(--gl-mint-500)' }}>Stoke Hammond</span>
            </h1>
            <p style={{ fontSize: 'clamp(19px, 2vw, 24px)', fontWeight: 300 }}>Early proposals for new homes. Have your say.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
              <ButtonLink href="/the-proposals" variant="brand">See the proposals</ButtonLink>
              {closed
                ? <ButtonLink href="/have-your-say" variant="inverse">What happens next</ButtonLink>
                : <>
                  <ButtonLink href="/have-your-say" variant="inverse">Give us your feedback</ButtonLink>
                  <a href="#exhibition" className="gl-btn gl-btn--md gl-btn--onDark">Exhibition details</a>
                </>}
            </div>
          </div>
          <PlanFigure
            src="/consultation/hero-aerial.webp" width={1800} height={1140}
            alt="Aerial view showing the indicative site layout on land south of Stoke Hammond, west of Leighton Road. The village lies to the north, with St Luke's Church, the post office and The Dolphin pub marked. The A4146 and the railway run along the south western side of the site, and The Three Locks pub, the River Ouzel and Three Locks Golf Club lie to the east."
            caption="Indicative site layout, south of Stoke Hammond."
            credit="Imagery ©2026 Google, Airbus, Maxar Technologies. Map data ©2026 Google."
          />
        </div>
      </section>

      {/* Who we are (Board 1) */}
      <Section label="who-we-are">
        <div className="split">
          <Prose>
            <h2 id="who-we-are">Who we are</h2>
            <p>Established in the 1990s, Gleeson Land is part of MJ Gleeson plc which has been creating much needed new homes and community facilities for local people for almost 120 years. We understand that each site has its own individual requirements, and pride ourselves on providing a totally bespoke approach.</p>
            <p>A wider team of specialist consultants is also supporting the project, covering landscape, ecology, trees, heritage and archaeology. Their reports would be submitted with any planning application.</p>
          </Prose>
          <div style={{ display: 'grid', gap: 12 }}>
            <h3 style={{ fontSize: 19, fontWeight: 700 }}>The project team</h3>
            <DataTable caption="The project team" head={['Organisation', 'Role']} rows={[
              ['Gleeson Land', 'Promoter of the site'],
              ['Nexus Planning', 'Planning'],
              ['Stantec', 'Masterplanning & design'],
              ['Mayer Brown', 'Transport & highways'],
              ['Markides Associates', 'Flood risk & drainage'],
              ['DevComms', 'Community consultation'],
            ]} />
          </div>
        </div>
      </Section>

      {/* About the consultation */}
      <Section tone="mist" label="about-the-consultation">
        <div style={{ display: 'grid', gap: 28 }}>
          <Prose>
            <h2 id="about-the-consultation">About the consultation</h2>
            <p className="lead">Gleeson Land is preparing early proposals for up to 200 new homes on land south of Stoke Hammond and west of Leighton Road. Most of the site is in Soulbury Parish, next to Stoke Hammond village.</p>
            <p>We are at an early stage and no planning application has been submitted. This website explains why we think new homes are needed here, why we think this site is suitable, and what we are proposing. We want to hear what you think before the plans are finalised.</p>
          </Prose>
          <ConsultationDates />
          <div style={{ display: 'grid', gap: 2 }}>
            <FactTiles items={[
              { value: 'Up to 200', label: 'new homes' },
              { value: '25%', label: 'affordable homes' },
              { value: 'About half', label: 'of the site kept as open space' },
            ]} />
            <FactTiles className="grid-tiles-2" items={[
              { kicker: 'Access from', value: 'Leighton Road' },
              closed
                ? { kicker: 'Consultation closed', value: <ClosingDate /> }
                : { kicker: 'Feedback open until', value: <>midnight, <ClosingDate /></> },
            ]} />
          </div>
          {!closed && <ExhibitionBox />}
        </div>
      </Section>

      {/* Where is the site */}
      <Section label="where-is-the-site">
        <h2 id="where-is-the-site" className="section-title">Where is the site?</h2>
        <div className="split">
          <dl className="facts-list">
            <div><dt>Area</dt><dd>14.2 hectares (35.1 acres)</dd></div>
            <div><dt>Location</dt><dd>South of Stoke Hammond, west of Leighton Road, in the Newton Longville ward of Buckinghamshire Council. Most of the site is in Soulbury Parish</dd></div>
          </dl>
          {pin && (
            <ConsentMap
              src={`https://maps.google.com/maps?q=${pin.lat},${pin.lng}&t=k&z=16&output=embed`}
              title="Interactive map showing the approximate site location, south of Stoke Hammond"
              label="Approximate site location"
              openUrl={`https://www.google.com/maps/search/?api=1&query=${pin.lat},${pin.lng}`}
            />
          )}
        </div>
      </Section>

      <NextStep title="Why here, and why now?" text="Find out why we think this site is suitable, how the design developed, and why new homes are needed in Buckinghamshire." href="/why" label="Why" />
    </>
  );
}
