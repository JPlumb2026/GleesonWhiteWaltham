import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/ds/Icon';
import { OS_CREDIT, PlanFigure } from '@/components/consult/Plan';
import { DataTable, NextStep, OnThisPage, PageHeader, Prose, Section } from '@/components/consult/Sections';

export const metadata: Metadata = {
  title: 'Why',
  description: 'Why we think land south of Stoke Hammond is suitable for new homes, how the design developed, and why Buckinghamshire needs more homes.',
};

// Board 1: "Why this site"
const SUITABLE: [string, string][] = [
  ['house', 'Adjacent to the existing settlement edge of Stoke Hammond, forming a logical extension to the village and close to the post office, pub, community centre, sports club and church'],
  ['shield-check', 'Relatively unconstrained: not in the Green Belt, a National Landscape or any other protected landscape, and not designated as Local Green Space'],
  ['droplets', 'Flood risk avoided: the majority of the site is in Flood Zone 1, and no homes are proposed in Flood Zones 2 or 3'],
  ['calendar-check', 'Available now, so homes could be delivered promptly'],
];

export default function WhyPage() {
  return (
    <>
      <PageHeader title="Why land south of Stoke Hammond?" />
      <OnThisPage items={[['why-this-site', 'Why this site'], ['why-we-are-proposing-this', 'Why we are proposing this'], ['why-new-homes', 'Why new homes']]} />

      {/* 1. Why this site (Board 1) */}
      <Section label="why-this-site" id="why-this-site-section">
        <h2 id="why-this-site" className="section-title anchor">Why this site</h2>
        <ul className="holding-grid grid-2col">
          {SUITABLE.map(([icon, text], i) => (
            <li key={i}>
              <span style={{ width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                <Icon name={icon} size={24} color="var(--gl-green-500)" />
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
        <div className="prose" style={{ marginTop: 40 }}>
          <h3>The Stoke Hammond Neighbourhood Plan</h3>
          <p><em>Our proposals have been informed by the Stoke Hammond Neighbourhood Plan, its supporting evidence and its Design Guide and Coding. As this would be an outline application, the detailed design of the homes and streets would come later, and would be developed with regard to the Design Guide and Coding. At this stage, the proposals aim to support the local green infrastructure network and promote sustainable travel.</em></p>
          <h3>Where the site sits in the planning process</h3>
          <p>The site is outside the Stoke Hammond settlement boundary and is not allocated in the emerging Local Plan. We expect to submit an outline planning application, which agrees the principle, scale and access. Detailed design would follow. Any application would be decided by Buckinghamshire Council, which would run its own formal consultation.</p>
        </div>
      </Section>

      {/* 2. Why we are proposing this (Board 2) */}
      <Section tone="mist" label="why-we-are-proposing-this">
        <h2 id="why-we-are-proposing-this" className="section-title anchor">Why we are proposing this: how the design developed</h2>
        <div className="board">
          <div className="split split--plan">
            <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
              <Prose>
                <p className="lead">Our design builds on the existing pattern of development in Stoke Hammond through a linear layout and strong landscape focus, so the new homes feel like a natural extension of the village.</p>
              </Prose>
              <DataTable caption="How the design developed" head={['Step', 'What it did']} rows={[
                ['1. Existing connections', 'We started from the routes and facilities that already exist: the public right of way through the site, the bus stops on Leighton Road, and the canal route to the east'],
                ['2. Landscape and nature', 'Retained existing trees, hedgerows and watercourses, and designed open spaces and drainage features around them to create connected green spaces throughout the site'],
                ['3. Movement', 'Kept and improved the public right of way as the main movement corridor, with clear routes to local facilities and open spaces'],
                ['4. Placemaking', 'Created a central green and an arrival space, drawing on the sequence of green spaces, mature tree groups and landscaped frontages along Leighton Road. Together they create focal points, reinforce local distinctiveness and establish a memorable arrival experience'],
              ]} />
            </div>
            <PlanFigure
              src="/consultation/development-area-plan.webp" width={1600} height={1440}
              alt="Site plan showing the potential area for development, shaded pale amber, in the centre and north of the site, surrounded by green open space. Arrows mark the main access from Leighton Road at the northern end and a second access further south east. Two potential bus stop locations are shown on Leighton Road, and the public right of way crosses the north west of the site."
              caption="Potential area for development (pale amber)."
              credit={OS_CREDIT}
            />
          </div>
        </div>
      </Section>

      {/* 3. Why new homes (Board 1) */}
      <section aria-labelledby="why-new-homes" className="on-dark" style={{ background: 'var(--gl-forest-800)', color: '#fff', padding: 'clamp(48px, 6vw, 80px) 0' }}>
        <div className="wrap" style={{ display: 'grid', gap: 24 }}>
          <h2 id="why-new-homes" className="section-title anchor" style={{ marginBottom: 0 }}>Why new homes: Buckinghamshire needs more homes</h2>
          <ul className="stat-panel">
            <li><span className="stat-panel__value">About 4,300</span><span>homes a year are needed in Buckinghamshire</span></li>
            <li><span className="stat-panel__value">Fewer than 2,700</span><span>a year have been built</span></li>
          </ul>
        </div>
      </section>
      <Section narrow>
        <Prose>
          <p className="lead">There is a pressing need for new homes, locally and nationally. Buckinghamshire Council cannot currently show a five-year supply of land for new homes, and the new Local Plan has not yet been submitted for examination.</p>
          <p>Stoke Hammond&apos;s own Housing Needs Assessment found that local earnings are no longer enough to buy a home anywhere in the parish.</p>
          <h3>What this means for local people</h3>
          <p>For local people, the shortage shows up as higher house prices and rents, fewer affordable homes, and younger people and families unable to stay in the villages where they grew up.</p>
          <h3>How this site could help</h3>
          <p>The proposals would provide up to 200 new homes, with 25% of them affordable. That is 50 affordable homes if 200 are built. The greatest focus would be on rented homes, and more than half of all the homes would be two or three bedroom homes, as the Stoke Hammond Neighbourhood Plan asks. At least 15% of homes would be designed to be accessible and adaptable, so that older residents can stay in the community.</p>
          <p>Find out more about <Link href="/the-proposals#homes">the homes we are proposing</Link>.</p>
        </Prose>
      </Section>

      <NextStep title="See the proposals" text="Explore the indicative masterplan, then read about access, landscape, drainage and community benefits." href="/the-proposals" label="The proposals" />
    </>
  );
}
