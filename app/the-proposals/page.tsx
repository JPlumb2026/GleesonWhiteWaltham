import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/ds/Icon';
import { Legend, OS_CREDIT, PlanFigure, swatch } from '@/components/consult/Plan';
import { PlanKey, type PlanKeyData } from '@/components/consult/PlanKey';
import constraintsKeyJson from '@/content/constraints-plan-key.json';

const constraintsKey = constraintsKeyJson as PlanKeyData;
import { NextStep, OnThisPage, PageHeader, Section } from '@/components/consult/Sections';
import { isClosed } from '@/content/site.config';

export const metadata: Metadata = {
  title: 'The proposals',
  description: 'See the early plans for up to 200 new homes south of Stoke Hammond: the masterplan, access, landscape, drainage and community benefits.',
};

// Board 3
const masterplan = (
  <div className="board">
    <div className="prose">
      <p className="lead">Gleeson Land is proposing <strong>up to 200 new homes</strong>, in a mix of types and tenures, set within new public open space. Main access would be from Leighton Road.</p>
      <p>We expect to submit an outline planning application, which agrees the principle, quantum of development and access. All other detail, including layout and design, would follow later.</p>
      <p><strong>This is our early, illustrative plan for the site.</strong> It shows one way the homes, open space, routes and drainage could fit together. The layout, design and mix may change as we hear your views, and again as the technical work continues.</p>
    </div>
    <div className="split split--plan">
      <PlanFigure
        src="/consultation/masterplan.webp" width={1600} height={1554}
        alt="Indicative masterplan showing homes, open space, attenuation basins, a play area, the public right of way and two access points. Homes are arranged in blocks along a looping network of streets in the centre and north of the site, with a central green. Open space with trees, footpaths and drainage basins wraps around the homes, with a larger area of open space and woodland to the south east."
        caption="Early illustrative plan, subject to change."
        credit={OS_CREDIT}
        legend={<Legend items={[
          { swatch: swatch.line('#e3141b'), label: 'Site boundary (14.20ha / 35.10ac)' },
          { swatch: swatch.fill('#d6cda4'), label: 'Residential area' },
          { swatch: swatch.fill('#6f8f3e'), label: 'Open space' },
          { swatch: swatch.line('#e9dc8a', 4), label: 'Footpath through open space; and emergency access' },
          { swatch: swatch.line('#8a8d7c', 4), label: 'Primary route' },
          { swatch: swatch.line('#b0b2a0', 4), label: 'Secondary route' },
          { swatch: swatch.line('#bdbdbd', 4), label: 'Tertiary route' },
          { swatch: swatch.line('#f07a1a', 4, '6 3'), label: 'Public right of way' },
          { swatch: swatch.fill('#9fc2c6'), label: 'Attenuation basin' },
          { swatch: swatch.play, label: 'Potential location of play' },
          { swatch: swatch.arrow('#9c3d2e'), label: 'Main access' },
          { swatch: swatch.arrow('#d8612f'), label: 'Emergency access' },
        ]} />}
      />
      <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
        <div className="prose">
          <h3>Reading the plan</h3>
          <ul>
            <li>Up to 200 homes in about 6.7 hectares of housing (47%)</li>
            <li>About 7.5 hectares of open space, landscaping and drainage (53%)</li>
            <li>A central green and an arrival space</li>
            <li>The existing public right of way kept, with leisure routes through the open space</li>
            <li>Drainage basins and the existing watercourse, with retained trees and hedgerows around them</li>
            <li>A new play area</li>
            <li>Main access from Leighton Road, and a second access for pedestrians and emergency vehicles</li>
            <li>The railway runs along the south western edge of the site. Noise is being assessed, and homes will be set back with landscape buffering.</li>
          </ul>
        </div>
        <div className="key-facts" role="group" aria-labelledby="key-facts-h">
          <h3 id="key-facts-h">Key facts</h3>
          <dl>
            <div><dt><Icon name="ruler" size={22} />Site area</dt><dd>14.2 hectares (35.1 acres)</dd></div>
            <div><dt><Icon name="house" size={22} />Homes</dt><dd>up to 200</dd></div>
            <div><dt><Icon name="key-round" size={22} />Affordable homes</dt><dd>25% (50 homes if 200 are built)</dd></div>
            <div><dt><Icon name="layout-grid" size={22} />Housing</dt><dd>about 6.7 hectares (47% of the site)</dd></div>
            <div><dt><Icon name="trees" size={22} />Open space, landscaping and drainage</dt><dd>about 7.5 hectares (53% of the site)</dd></div>
            <div><dt><Icon name="signpost" size={22} />Access</dt><dd>a new junction on Leighton Road, plus a second access for pedestrians and emergency vehicles</dd></div>
          </dl>
          <p><em>No shops, offices or other non-residential buildings are proposed</em></p>
        </div>
      </div>
    </div>
  </div>
);

// Board 4
const gettingAround = (
  <div className="board">
    <div className="prose">
      <p className="lead"><strong>We know traffic and road safety matter to local people. Our transport consultants are preparing a full Transport Assessment. Traffic counts have been carried out on Leighton Road to test how the new junction would work, and the results will be published with the planning application.</strong></p>
      <p>A scoping note, prepared for our pre-application submission to Buckinghamshire Council, asks for its views on the access and what the Transport Assessment should cover.</p>
    </div>
    <div className="split split--plan">
      <div className="prose">
        <h3>Getting into the site</h3>
        <p>A new priority junction on Leighton Road, between the current site access and Willow Lodge, would provide the main access. A second access for pedestrians and emergency vehicles is proposed towards the south east end of the site. Both are still to be discussed with the highway authority.</p>
        <h3>Walking and cycling</h3>
        <ul>
          <li>A new footway along the south side of Leighton Road, from the site entrance north to Mount Pleasant, where it joins the existing footway into the village</li>
          <li>The existing public right of way through the site kept, as part of a network of paths through the open space</li>
          <li>National Cycle Network route 6 runs along the canal, east of the site, and links to Milton Keynes</li>
        </ul>
        <h3>Buses</h3>
        <p>Existing bus stops on Leighton Road offer services to Milton Keynes, Leighton Buzzard and Luton Airport. We are investigating extra stops along the site frontage and enabling transport improvements. Any contributions would be subject to local highway authority assessment and approval.</p>
        <h3>Parking</h3>
        <p>As this is an outline application, the layout is illustrative. Parking and cycle parking will follow the Buckinghamshire Countywide Parking Guidance.</p>
      </div>
      <PlanFigure
        src="/consultation/access-and-movement-plan.webp" width={1276} height={1495}
        alt="Access and movement plan. The main site access is from Leighton Road at the northern end of the site, with a pedestrian, cyclist and emergency access further south east. A main through route loops through the housing areas. The public right of way runs along the north west of the site, proposed foot and cycle paths run through the open space, and two potential new bus stops are shown on Leighton Road."
        caption="Key: main site access; pedestrian and emergency access; main through route; public right of way; potential new bus stops; proposed foot and cycle paths."
        credit={OS_CREDIT}
      />
    </div>
    {!isClosed() && (
      <aside className="callout">
        <Icon name="pencil" size={22} />
        <p><em>Local knowledge is key to an effective transport strategy, and we want to hear your views on local access and movement. Please use the <Link href="/have-your-say#feedback-form">feedback form</Link> to tell us.</em></p>
      </aside>
    )}
  </div>
);

// Board 5
const landscape = (
  <div className="board">
    <div className="split split--plan">
      <div className="prose">
        <h3>Landscape</h3>
        <p>The site is not within a protected landscape. A landscape and visual assessment is under way to understand the site&apos;s character, its relationship with Stoke Hammond and the wider countryside, and what views of the proposed homes would be possible from nearby public footpaths and roads. Further photography will be taken in the winter, when views are more open.</p>
        <p>Existing trees, hedgerows and watercourses would be retained wherever possible, with open space and drainage features positioned around them to create connected green spaces. More than half of the site would be open space, landscaping and drainage features.</p>
        <p>New planting along the edges of the site would use native trees and hedgerows, with ornamental species within the housing areas. Pockets of woodland and sections of hedgerow along the edges may be used to soften views from nearby public footpaths and neighbouring homes.</p>
        <h3>Nature</h3>
        <p>A full suite of ecology surveys has been carried out to understand the habitats and wildlife on the site, including protected species.</p>
        <p>The findings are shaping the design from the start. Habitats would be retained and strengthened where possible, with open space, planting and drainage features positioned around them. Where protected species are present, the proposals would include the right level of protection and mitigation.</p>
        <p>The proposals would protect and enhance the environment, and deliver biodiversity net gain through on site features or offsite contributions.</p>
        <p>Trees have been surveyed, and an Arboricultural Impact Assessment is being prepared.</p>
        <h3>Heritage</h3>
        <p>A heritage assessment and geophysical survey are under way to understand the heritage assets and archaeology on and near the site, and the effect of the proposals on them.</p>
        <p>The proposals will preserve the setting of local heritage assets, and retain views towards the original village farmstead at Moat Farm, in accordance with the Neighbourhood Plan Design Code.</p>
      </div>
      <PlanFigure
        src="/consultation/landscape-and-nature-plan.webp" width={1276} height={1495}
        alt="Landscape and nature plan. Green open space covers the site, with an arrival space at the main entrance from Leighton Road, a central open space, and play areas. Surface water attenuation basins sit beside the existing watercourse on the north west edge and within the open space. Tree and hedgerow planting runs along the site edges, including a strong belt along the south western boundary."
        caption="Labelled: an arrival space; existing watercourse; surface water attenuation; central open space; play area."
        credit={OS_CREDIT}
      />
    </div>
  </div>
);

// Board 6 (typo and grammar fixes from flags 1 and 2; sustainability bullet as its own section per flag 3; heading per flag 4)
const flooding = (
  <div className="board">
    <div className="split split--plan">
      <div className="prose">
        <h3>Flood risk</h3>
        <ul>
          <li>Most of the site is in Flood Zone 1, the lowest risk of river flooding</li>
          <li>A small strip on the north western edge, beside a watercourse, is in Flood Zones 2 and 3. No homes will be built there, and it will stay as green space</li>
          <li>Some surface water flooding is shown mainly in the western corner, where water from both inside and outside the site runs across it.</li>
        </ul>
        <h3>How we will manage water</h3>
        <ul>
          <li>Ground investigation tests show rainwater cannot soak into the ground here, so it will be collected using a number of different sustainable drainage features including attenuation basins and permeable paving.</li>
          <li>The basins, and other sustainable drainage elements, are sized to meet the required storm event, allowing for climate change, and release water into the existing watercourse no faster than the field does today.</li>
          <li>The sustainable drainage features also clean the water before it flows into the watercourse and provide habitat and green space.</li>
        </ul>
        <p>We are seeking pre-application advice from the Lead Local Flood Authority.</p>
        <h3>Sustainability approach</h3>
        <p>Creating a greener, more sustainable neighbourhood is central to the proposals. Thoughtful building orientation, sustainable drainage and tree-lined streets will help reduce energy demand, manage rainwater and create comfortable, attractive places for people.</p>
        <h3>Water and power</h3>
        <p>Enquiries are with Anglian Water and UK Power Networks. We have found no utilities constraints that would stop the scheme going ahead.</p>
      </div>
      <PlanFigure
        src="/consultation/flood-and-drainage-plan.webp" width={1526} height={1715}
        alt="Constraints plan of the site, outlined in red, with 5 metre ground contours. Blue hatched areas show proposed attenuation locations within the site. The existing watercourse runs along the north western edge, with flood zones beside it, and a pink hatched strip along the south western edge marks potential noise from the railway. Utility routes run along Leighton Road, and existing pylons are marked across the site."
        caption="Constraints plan with illustrative site layout. See the key below."
        credit="Reproduced from the Ordnance Survey Map with the permission of the Controller of HMSO. Crown Copyright Reserved. Licence No. EMS - 928549. Source: Stantec drawing STN-GEN-SW-DR-MP-01-1 rev A."
      />
    </div>
    <PlanKey data={constraintsKey} />
  </div>
);

// Board 7 (benefits; affordable homes shown once, per flag 5)
const homes = (
  <div className="board">
    <div className="split">
      <div className="prose">
        <h3>Benefits for the community</h3>
        <ul>
          <li>About half the site as open space, with a park, a play area, informal green space and footpaths</li>
          <li>Biodiversity improvements across the site</li>
          <li>A new footway towards the village, and new bus stops being investigated</li>
          <li>Construction jobs, and more customers for local shops</li>
        </ul>
      </div>
      <aside className="callout callout--panel" aria-labelledby="affordable-h">
        <h3 id="affordable-h">Affordable homes</h3>
        <p>25% affordable, which is 50 homes if 200 are built.</p>
        <p>The type, size and tenure will be agreed with Buckinghamshire Council to reflect the latest evidence, with the greatest focus on rented homes.</p>
        <p>More than half of all homes will be two or three bedrooms, and at least 15% accessible and adaptable.</p>
      </aside>
    </div>
    <div className="prose">
      <h3>Contributions</h3>
      <p>There is currently no Community Infrastructure Levy here. Any contributions would be agreed with Buckinghamshire Council in a legal agreement. They are likely to go towards public rights of way, healthcare, education and highway works away from the site. Nothing is agreed yet. We know the parish has grown quickly and has told us what it needs, including footpath and crossing improvements and more sports, recreation and community facilities. We want to hear your priorities.</p>
      <p><Link href="/have-your-say">Have your say</Link> on the proposals.</p>
    </div>
  </div>
);

export default function ProposalsPage() {
  return (
    <>
      <PageHeader title="Our early proposals" lede="These are our early plans. They may change as we hear your views. All the information from the public exhibition boards is on this page: start with the masterplan, then read about each topic in turn." />
      <OnThisPage items={[
        ['masterplan', 'The masterplan'],
        ['getting-around', 'Getting around'],
        ['landscape-nature-heritage', 'Landscape, nature and heritage'],
        ['flooding-drainage-services', 'Flooding, drainage and services'],
        ['homes', 'Homes and community benefits'],
      ]} />

      <Topic id="masterplan" title="The indicative masterplan" board={3}>{masterplan}</Topic>
      <Topic id="getting-around" title="Getting around" board={4} tone="mist">{gettingAround}</Topic>
      <Topic id="landscape-nature-heritage" title="Landscape, nature and heritage" board={5}>{landscape}</Topic>
      <Topic id="flooding-drainage-services" title="Flooding, drainage and services" board={6} tone="mist">{flooding}</Topic>
      <Topic id="homes" title="Homes and community benefits" board={7}>{homes}</Topic>


      {isClosed()
        ? <NextStep title="The consultation has now closed" text="Thank you to everyone who took part. Find out what happens next." href="/have-your-say" label="What happens next" />
        : <NextStep title="Have your say" text="Tell us what you think about the early proposals. Feedback is open until midnight, 17 November 2026." href="/have-your-say" label="Give us your feedback" />}
    </>
  );
}

/** One topic in the cascade: numbered to match the exhibition boards. */
function Topic({ id, title, board, tone, children }: { id: string; title: string; board: number; tone?: 'mist'; children: React.ReactNode }) {
  return (
    <Section tone={tone} label={id}>
      <div className="topic">
        <span className="topic__board">Board {board}</span>
        <h2 id={id} className="section-title anchor">{title}</h2>
        {children}
      </div>
    </Section>
  );
}
