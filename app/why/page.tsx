import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/ds/Icon';
import { Council, DataTable, NextStep, OnThisPage, PageHeader, Prose, Section } from '@/components/consult/Sections';
import { ImagePlaceholder, Tbc, tbcText } from '@/components/Tbc';

export const metadata: Metadata = {
  title: 'Why',
  description: `Why we think land east of Waltham Road is suitable for new homes, how the design developed, and why ${tbcText('AREA')} needs more homes.`,
};

// Board 1: "Why this site". Replace each placeholder with a reason from the boards.
const SUITABLE: [string, ReactNode][] = [
  ['house', <Tbc key="1">RELATIONSHIP TO THE VILLAGE AND LOCAL FACILITIES</Tbc>],
  ['shield-check', <Tbc key="2">DESIGNATIONS, e.g. Green Belt, protected landscape, Local Green Space</Tbc>],
  ['droplets', <Tbc key="3">FLOOD ZONES</Tbc>],
  ['calendar-check', 'Available now, so homes could be delivered promptly'],
];

export default function WhyPage() {
  return (
    <>
      <PageHeader title="Why land east of Waltham Road?" />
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
          <h3>Local planning policy</h3>
          <p><Tbc>NEIGHBOURHOOD PLAN / LOCAL PLAN CONTEXT</Tbc></p>
          <h3>Where the site sits in the planning process</h3>
          <p><Tbc>SETTLEMENT BOUNDARY AND ALLOCATION STATUS</Tbc> We expect to submit <Tbc>APPLICATION TYPE, e.g. an outline planning application, which agrees the principle, scale and access</Tbc>. Any application would be decided by <Council />, which would run its own formal consultation.</p>
        </div>
      </Section>

      {/* 2. Why we are proposing this (Board 2) */}
      <Section tone="mist" label="why-we-are-proposing-this">
        <h2 id="why-we-are-proposing-this" className="section-title anchor">Why we are proposing this: how the design developed</h2>
        <div className="board">
          <div className="split split--plan">
            <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
              <Prose>
                <p className="lead"><Tbc>DESIGN APPROACH SUMMARY</Tbc></p>
              </Prose>
              <DataTable caption="How the design developed" head={['Step', 'What it did']} rows={[
                ['1. Existing connections', <Tbc key="1">ROUTES AND FACILITIES THE DESIGN STARTED FROM</Tbc>],
                ['2. Landscape and nature', <Tbc key="2">TREES, HEDGEROWS, WATERCOURSES RETAINED</Tbc>],
                ['3. Movement', <Tbc key="3">MOVEMENT CORRIDORS</Tbc>],
                ['4. Placemaking', <Tbc key="4">GREENS, ARRIVAL SPACES, FOCAL POINTS</Tbc>],
              ]} />
            </div>
            {/* Replace with <PlanFigure … credit={OS_CREDIT} /> (components/consult/Plan.tsx) once supplied. */}
            <ImagePlaceholder label="DEVELOPMENT AREA PLAN" alt="Describe the potential development area, open space and accesses" ratio="10 / 9" />
          </div>
        </div>
      </Section>

      {/* 3. Why new homes (Board 1) */}
      <section aria-labelledby="why-new-homes" className="on-dark" style={{ background: 'var(--gl-forest-800)', color: '#fff', padding: 'clamp(48px, 6vw, 80px) 0' }}>
        <div className="wrap" style={{ display: 'grid', gap: 24 }}>
          <h2 id="why-new-homes" className="section-title anchor" style={{ marginBottom: 0 }}>Why new homes: <Tbc>AREA</Tbc> needs more homes</h2>
          <ul className="stat-panel">
            <li><span className="stat-panel__value"><Tbc>NUMBER</Tbc></span><span>homes a year are needed in <Tbc>AREA</Tbc></span></li>
            <li><span className="stat-panel__value"><Tbc>NUMBER</Tbc></span><span>a year have been built</span></li>
          </ul>
        </div>
      </section>
      <Section narrow>
        <Prose>
          <p className="lead">There is a pressing need for new homes, locally and nationally. <Tbc>FIVE-YEAR LAND SUPPLY AND LOCAL PLAN STATUS</Tbc></p>
          <p><Tbc>LOCAL HOUSING NEED EVIDENCE</Tbc></p>
          <h3>What this means for local people</h3>
          <p>For local people, the shortage shows up as higher house prices and rents, fewer affordable homes, and younger people and families unable to stay in the villages where they grew up.</p>
          <h3>How this site could help</h3>
          <p>The proposals would provide <Tbc>NUMBER OF HOMES</Tbc> new homes, with <Tbc>%</Tbc> of them affordable. <Tbc>HOUSING MIX AND ACCESSIBLE HOMES</Tbc></p>
          <p>Find out more about <Link href="/the-proposals#homes">the homes we are proposing</Link>.</p>
        </Prose>
      </Section>

      <NextStep title="See the proposals" text="Explore the indicative masterplan, then read about access, landscape, drainage and community benefits." href="/the-proposals" label="The proposals" />
    </>
  );
}
