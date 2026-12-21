import type { Metadata } from 'next';
import { Icon } from '@/components/ds/Icon';
import { ConsentMap } from '@/components/consult/ConsentMap';
import { PageHeader, Prose, Section } from '@/components/consult/Sections';
import { ImagePlaceholder, Tbc, TbcNote } from '@/components/Tbc';
import { site } from '@/content/site.config';

export const metadata: Metadata = {
  title: 'Why this site',
  description: 'Why we think land south of Stoke Hammond is a suitable site for new homes, and where it sits in the planning process.',
};

const SUITABLE: [string, React.ReactNode][] = [
  ['shield-check', 'It is not in the Green Belt or a National Landscape'],
  ['house', <>It is next to the edge of Stoke Hammond, so new homes can use the village&apos;s existing facilities <TbcNote>Nexus to confirm wording</TbcNote></>],
  ['trees', <>It is not covered by landscape, ecological or tree preservation designations <TbcNote>confirm</TbcNote></>],
  ['droplets', 'No homes will be built in the areas of the site at higher risk of river flooding, and surface water will be managed through a drainage system designed for the site'],
  ['calendar-check', 'It is available now, and homes could be delivered quickly'],
];

export default function WhyThisSitePage() {
  const pin = site.sitePin;
  return (
    <>
      <PageHeader title="Why land south of Stoke Hammond?" />

      <Section label="suitable">
        <h2 id="suitable" className="section-title">Why we think this site is suitable</h2>
        <ul className="holding-grid">
          {SUITABLE.map(([icon, text], i) => (
            <li key={i}>
              <span style={{ width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}>
                <Icon name={icon} size={24} color="var(--gl-green-500)" />
              </span>
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="mist" narrow>
        <Prose>
          <h2>Where the site sits in the planning process</h2>
          <p>The site is outside the Stoke Hammond settlement boundary and is not allocated in the emerging Local Plan. We expect to submit an outline planning application, which agrees the principle, scale and access. Detailed design would follow. Any application would be decided by Buckinghamshire Council, which would run its own formal consultation.</p>
        </Prose>
      </Section>

      <Section label="the-site">
        <div className="split">
          <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
            <h2 id="the-site" className="section-title" style={{ marginBottom: 0 }}>The site</h2>
            <dl className="facts-list">
              <div><dt>Area</dt><dd>14.2 hectares (35.1 acres)</dd></div>
              <div><dt>Location</dt><dd>South of Stoke Hammond, west of Leighton Road, in the Newton Longville ward of Buckinghamshire Council. Most of the site is in Soulbury Parish</dd></div>
              <div><dt>Current use</dt><dd><Tbc>CURRENT LAND USE - confirm</Tbc></dd></div>
            </dl>
            {pin && (
              <ConsentMap
                src={`https://maps.google.com/maps?q=${pin.lat},${pin.lng}&t=k&z=16&output=embed`}
                title="Map showing the approximate site location, south of Stoke Hammond"
                label="Approximate site location"
                openUrl={`https://www.google.com/maps/search/?api=1&query=${pin.lat},${pin.lng}`}
              />
            )}
          </div>
          <ImagePlaceholder
            label="Red line site location plan, with the village, Leighton Road and the parish boundary marked"
            alt="Map showing the site boundary south of Stoke Hammond, west of Leighton Road"
            ratio="1 / 1.1"
          />
        </div>
      </Section>

      <Section tone="mist" narrow>
        <Prose>
          <h2>The Stoke Hammond Neighbourhood Plan</h2>
          <p>We recognise the work the community put into the Neighbourhood Plan and we have read it, with its evidence and Design Code. The proposals have regard to the Design Code, protect the setting of local heritage assets, support the local green infrastructure network, and promote sustainable travel. <TbcNote>Nexus to confirm each point. Do not say the proposals comply with the Neighbourhood Plan.</TbcNote></p>
        </Prose>
      </Section>

      <Section narrow>
        <Prose>
          <h2>Who we are</h2>
          <p>Gleeson is a housebuilder that specialises in good quality homes that local people can afford, in the places where they are needed most. <TbcNote>Short company paragraph - confirm which Gleeson entity.</TbcNote></p>
          <p>The project team includes Nexus Planning (planning), Stantec (masterplanning and urban design), Mayer Brown (transport), Aspect Ecology, Tyler Grange, SLR and Markides Associates (ecology, landscape, heritage, flood risk and drainage), and DevComms (consultation). <TbcNote>Confirm names and logos with each consultant.</TbcNote></p>
        </Prose>
      </Section>
    </>
  );
}
