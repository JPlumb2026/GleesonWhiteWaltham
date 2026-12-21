import type { Metadata } from 'next';
import { ButtonLink } from '@/components/ds/Button';
import { ActionsWithDisclosure } from '@/components/consult/Disclosure';
import { ExhibitionBox } from '@/components/consult/Exhibition';
import { HoldingPage } from '@/components/consult/Holding';
import { ClosingDate, FactTiles, Section } from '@/components/consult/Sections';
import { ImagePlaceholder } from '@/components/Tbc';
import { HOLDING } from '@/content/site.config';

export const metadata: Metadata = HOLDING ? {} : {
  description: 'Early proposals from Gleeson Land for up to 200 new homes on land south of Stoke Hammond. See the plans and have your say.',
};

export default function HomePage() {
  if (HOLDING) return <HoldingPage />;
  return (
    <>
      <section className="on-dark" style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(48px, 6vw, 80px) 0' }}>
        <div className="wrap home-hero">
          <div style={{ display: 'grid', gap: 18, alignContent: 'center' }}>
            <h1 style={{ color: '#fff', fontSize: 'clamp(34px, 4.4vw, 56px)', fontWeight: 700, lineHeight: 1.1 }}>
              Land south of <span style={{ color: 'var(--gl-mint-500)' }}>Stoke Hammond</span>
            </h1>
            <p style={{ fontSize: 'clamp(19px, 2vw, 24px)', fontWeight: 300 }}>Early proposals for new homes. Have your say.</p>
            <div style={{ marginTop: 8 }}>
              <ActionsWithDisclosure
                label="Exhibition details"
                actions={<>
                  <ButtonLink href="/the-proposals" variant="brand">View the exhibition boards</ButtonLink>
                  <ButtonLink href="/have-your-say" variant="inverse">Give us your feedback</ButtonLink>
                </>}
                panel={<ExhibitionBox />}
              />
            </div>
          </div>
          <ImagePlaceholder label="Hero: the site or the village edge" alt="Land south of Stoke Hammond, looking towards the village from Leighton Road" />
        </div>
      </section>

      <Section narrow>
        <div className="prose" style={{ maxWidth: 'none' }}>
          <p className="lead">Gleeson Land is preparing early proposals for up to 200 new homes on land south of Stoke Hammond and west of Leighton Road. Most of the site is in Soulbury Parish, next to Stoke Hammond village.</p>
          <p>We are at an early stage and no planning application has been submitted. This website explains why we think new homes are needed here, why we think this site is suitable, and what we are proposing. We want to hear what you think before the plans are finalised.</p>
        </div>
      </Section>

      <Section tone="mist" label="key-facts">
        <h2 id="key-facts" className="visually-hidden">Key facts</h2>
        <div style={{ display: 'grid', gap: 2 }}>
          <FactTiles items={[
            { value: 'Up to 200', label: 'new homes' },
            { value: '25%', label: 'affordable homes' },
            { value: 'About half', label: 'of the site kept as open space' },
          ]} />
          <FactTiles className="grid-tiles-2" items={[
            { kicker: 'Access from', value: 'Leighton Road' },
            { kicker: 'Feedback open until', value: <ClosingDate /> },
          ]} />
        </div>
      </Section>
    </>
  );
}
