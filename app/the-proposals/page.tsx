import type { Metadata } from 'next';
import Link from 'next/link';
import { Accordion } from '@/components/ds/Accordion';
import { Icon } from '@/components/ds/Icon';
import { PageHeader, Section } from '@/components/consult/Sections';
import { ImagePlaceholder, Tbc, TbcNote } from '@/components/Tbc';

export const metadata: Metadata = {
  title: 'The proposals',
  description: 'See the early plans for up to 200 new homes south of Stoke Hammond: layout, access, landscape, drainage and community benefits.',
};

const proposing = (
  <div className="prose">
    <p>Gleeson Land is proposing up to 200 new homes, of different types and tenures, set within new public open space. Main access would be from Leighton Road.</p>
    <p>We expect to submit an outline planning application, which agrees the principle, scale and access. Detailed design would follow. <TbcNote>Nexus to confirm this wording is acceptable publicly.</TbcNote></p>
    <ImagePlaceholder label="Indicative masterplan" alt="Early illustrative plan showing homes, open space and drainage areas on the site" caption="Early illustrative plan, subject to change" />
    <h3>Key facts</h3>
    <dl className="facts-list">
      <div><dt>Site area</dt><dd>14.2 hectares (35.1 acres)</dd></div>
      <div><dt>Homes</dt><dd>Up to 200</dd></div>
      <div><dt>Affordable homes</dt><dd>25% (50 homes if 200 are built)</dd></div>
      <div><dt>Housing</dt><dd>About 6.7 hectares (47% of the site)</dd></div>
      <div><dt>Open space, landscaping and drainage</dt><dd>About 7.5 hectares (53% of the site)</dd></div>
      <div><dt>Heights</dt><dd>Mostly two storeys, with some two and a half storeys for variety</dd></div>
      <div><dt>Access</dt><dd>A new junction on Leighton Road, plus a second access for emergency vehicles and pedestrians</dd></div>
    </dl>
    <h3>Design approach</h3>
    <p>Stoke Hammond has a strong landscape structure, with a sequence of green spaces, mature trees and hedges along the Leighton Road corridor, and streets that form connected loops. The layout continues that pattern so the new homes feel like a natural extension of the village.</p>
    <p>A central green and an arrival space sit at the heart of the plan. The arrival space takes its cue from the green spaces, tree groups and landscaped frontages along Leighton Road, and the two spaces give the scheme focal points of its own. <TbcNote>Stantec to complete the final sentence. The master copy text is cut off.</TbcNote></p>
  </div>
);

const gettingAround = (
  <div className="prose">
    <p>We know traffic and road safety matter to local people. Our transport consultants are preparing a full Transport Assessment. Traffic counts have been carried out on Leighton Road to test how the new junction would work, and the results will be published with the planning application.</p>
    <p>We have also asked Buckinghamshire Council for its views on the access, and on what the Transport Assessment should cover, as part of a pre-application submission. <TbcNote>Mayer Brown to confirm this has been submitted.</TbcNote></p>
    <h3>Getting into the site</h3>
    <p>The main access would be a new, simple junction on Leighton Road, near the existing site access. A second access for emergency vehicles and pedestrians is proposed towards the south east end of the site. These arrangements have not yet been agreed with the highway authority.</p>
    <h3>Walking</h3>
    <p>We propose a new footway along the south side of Leighton Road, using the existing grass verge, from the site entrance north to Mount Pleasant. There it joins the existing footway into Stoke Hammond. This would make the walk to the village centre easier, without needing to cross the road. Footpaths are also expected through the open space on the site.</p>
    <h3>Buses</h3>
    <p>Existing bus stops are within a reasonable walking distance of the site for a rural location. We are investigating additional bus stops along the site frontage, together with extending the 30mph speed limit along the frontage. We have not yet discussed these with the bus operator or the Council, and nothing is agreed.</p>
    <h3>Parking</h3>
    <p>This will be an outline application, so the layout shown is illustrative. Parking will follow the Buckinghamshire Countywide Parking Guidance, which sets standards by residential zone, with cycle parking meeting minimum standards.</p>
    <ImagePlaceholder label="Access and movement plan" alt="Plan showing the new junction on Leighton Road, the second access and the proposed footway to Mount Pleasant" />
    <p>Please use the <Link href="/have-your-say">feedback form</Link> to tell us where you see problems with roads and highway safety, so we can look at them.</p>
  </div>
);

const landscape = (
  <div className="prose">
    <h3>Landscape</h3>
    <p>The site is not in a protected landscape. We have assessed the character of the site and the wider landscape, and visited public footpaths and roads to see what views of the homes would be possible. We will go back in winter to take photographs, because that is when views are widest with the trees out of leaf. About half of the site (53%) will be open space, landscaping and drainage features.</p>
    <p>Planting along the edges of the site will use native trees and hedgerows, with ornamental species within the housing areas. Pockets of woodland may be used to soften views. We will set out how we will reduce the effect on views from nearby public footpaths and neighbouring homes. <TbcNote>Tyler Grange to confirm.</TbcNote></p>
    <h3>Nature</h3>
    <p>We have carried out a range of ecology surveys, including habitats, breeding birds, bats, reptiles, great crested newts, dormice, water vole and otter. <TbcNote>Ecologists to approve the wording of the findings below before use.</TbcNote></p>
    <ul>
      <li>Bats use the site, and lighting will be designed with them in mind</li>
      <li>Reptiles are present on the site</li>
      <li>Several bird species nest or feed on the site, including skylark</li>
      <li>No dormice or evidence of water vole or otter were found</li>
      <li>Great crested newts are present within 250 metres. Two ponds on the site are currently dry</li>
    </ul>
    <p>We will protect and enhance habitats and deliver biodiversity net gain. <TbcNote>Mitigation approach and net gain level - Aspect Ecology.</TbcNote></p>
    <p>Trees have been surveyed and an Arboricultural Impact Assessment <Tbc>has been completed / is under way - confirm</Tbc>.</p>
    <h3>Heritage</h3>
    <p>A heritage assessment is under way to identify heritage assets on and near the site and to consider the effect of the proposals on their significance and setting, alongside a geophysical survey to understand any archaeology. We expect the proposals to preserve the setting of local heritage assets. <TbcNote>SLR and Jason to confirm.</TbcNote></p>
    <ImagePlaceholder label="Landscape strategy plan / habitat plan" alt="Plan showing existing and proposed planting, open space and habitats" />
  </div>
);

const flooding = (
  <div className="prose">
    <p>We know flooding is a concern locally. Our flood and drainage consultants have carried out a flood risk assessment, using Environment Agency data and flood modelling. They have also done infiltration testing, groundwater monitoring and run-off modelling.</p>
    <h3>Flood risk on the site</h3>
    <ul>
      <li>Most of the site is in Flood Zone 1, the lowest risk of river flooding</li>
      <li>A small strip along the north western boundary, next to an ordinary watercourse, is in Flood Zones 2 and 3</li>
      <li>No homes will be built in Flood Zones 2 and 3, including an allowance for climate change, so the risk to neighbouring land is not increased</li>
      <li>Some surface water flooding is shown mainly in the western corner, where water from land outside the site runs across it. Less than 10% of the site is affected in a 1 in 100 year storm, allowing for climate change</li>
    </ul>
    <p>A small area of proposed homes falls within that surface water area. Floor levels will be raised above recorded flood levels and the homes will include flood resilience measures. We are also considering diverting water that flows onto the site from outside, around the north western edge and away from the homes. <TbcNote>Markides to confirm. The modelling for this has not been commissioned and depends on the Lead Local Flood Authority discussions.</TbcNote></p>
    <h3>How we will manage water</h3>
    <ul>
      <li>Ground tests show that rainwater cannot drain into the ground here, so surface water will be collected and released slowly</li>
      <li>Rainwater will be caught close to where it falls, using features such as permeable paving, and carried by pipes or swales to one of six detention basins</li>
      <li>The basins are sized for storms up to 1 in 100 years, allowing for climate change</li>
      <li>Water will leave the basins no faster than it does from the field today, and flow into the existing watercourse</li>
      <li>The features will clean the water before it leaves the site, and also provide habitat and green space for residents</li>
      <li>Groundwater was found at depths from 1.25 metres to more than 5.1 metres, and the drainage features will be designed with this in mind</li>
    </ul>
    <p>The exact features are not final. The detailed design will follow at a later stage. <TbcNote>Markides to confirm. Do not commit to specific components.</TbcNote></p>
    <p>Pre-application discussions with the Lead Local Flood Authority <Tbc>have started - confirm status</Tbc>.</p>
    <ImagePlaceholder label="Flood zone and surface water plan, and drainage strategy plan with six basins" alt="Plans showing flood zones, surface water flooding and the six drainage basins" />
    <h3>Water, sewerage and power</h3>
    <ul>
      <li>We have asked Anglian Water about water supply and foul drainage connections, and further investigations on foul drainage are under way. We are waiting for their response</li>
      <li>We have asked UK Power Networks about electricity connection and are reviewing their response</li>
      <li>We have identified no utilities constraints that would stop the scheme going ahead</li>
    </ul>
    <h3>Other assessments</h3>
    <p>We are also looking at noise, air quality, ground conditions and lighting. <TbcNote>Gleeson to confirm status. No findings supplied.</TbcNote></p>
  </div>
);

const homes = (
  <div className="prose">
    <h3>Homes</h3>
    <ul>
      <li>Up to 200 homes</li>
      <li>25% affordable, which is 50 homes if 200 are built. Type, size and tenure will be agreed with Buckinghamshire Council, with the greatest focus on rented homes, as the Neighbourhood Plan asks</li>
      <li>More than half of the homes would be two or three bedroom homes, in line with the Neighbourhood Plan. The final mix will be set at the detailed design stage</li>
      <li>At least 15% designed to be accessible and adaptable (M4(2) standard), so older residents can stay in the community. The exact number will be agreed with Buckinghamshire Council</li>
    </ul>
    <h3>Open space and play</h3>
    <p>About half of the site will be open space. We expect this to include semi-natural green space, amenity green space, a park, formal gardens, a children&apos;s play area, informal footpaths that link the different parts of the scheme, and drainage features.</p>
    <h3>Community benefits</h3>
    <ul>
      <li>New public open space and a local play area</li>
      <li>Biodiversity improvements across the site</li>
      <li>A new footway towards the village, and new bus stops being investigated</li>
      <li>Construction jobs, and more customers for local shops and services</li>
    </ul>
    <h3>Contributions to local services</h3>
    <p>There is no Community Infrastructure Levy in this part of Buckinghamshire, so any contributions would be agreed through a legal agreement with the Council once the effects of the scheme have been assessed. At this stage we expect these may cover rights of way, local healthcare, education and off-site highway works. Nothing is agreed yet. <TbcNote>Do not commit to specific sums.</TbcNote></p>
    <p>We know schools and GP capacity matter locally. <Tbc>Approach to engaging Buckinghamshire Council and the NHS - confirm with Nexus</Tbc></p>
  </div>
);

export default function ProposalsPage() {
  return (
    <>
      <PageHeader title="Our early proposals" lede="These are our early plans. They may change as we hear your views. Choose a heading below to read more, or download all the exhibition boards." />

      <Section tone="mist">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
          <span className="gl-btn gl-btn--lg gl-btn--primary" aria-disabled="true" style={{ opacity: 0.6, cursor: 'not-allowed', whiteSpace: 'normal', height: 'auto', minHeight: 52, padding: '10px 28px', textAlign: 'center' }}>
            <Icon name="download" size={18} />Download all exhibition boards (PDF)
          </span>
          <span style={{ color: 'var(--gl-forest-900)' }}>
            <Tbc>File size and date. Available from 3:30pm on 3 November 2026</Tbc>
          </span>
        </div>
      </Section>

      <Section>
        <Accordion size="lg" items={[
          { id: 'what-we-are-proposing', title: 'What we are proposing', content: proposing },
          { id: 'getting-around', title: 'Getting around', content: gettingAround },
          { id: 'landscape-nature-heritage', title: 'Landscape, nature and heritage', content: landscape },
          { id: 'flooding-drainage-services', title: 'Flooding, drainage and services', content: flooding },
          { id: 'homes', title: 'Homes, community benefits and contributions', content: homes },
        ]} />
      </Section>
    </>
  );
}
