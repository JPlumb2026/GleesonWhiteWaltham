import type { Metadata } from 'next';
import Link from 'next/link';
import { Icon } from '@/components/ds/Icon';
import { ClosingDate, Council, NextStep, OnThisPage, PageHeader, Section } from '@/components/consult/Sections';
import { ImagePlaceholder, Tbc, tbcText } from '@/components/Tbc';
import { isClosed } from '@/content/site.config';

// Plans: once supplied, put them in public/consultation/ and swap each <ImagePlaceholder> for
// <PlanFigure src=… width=… height=… alt=… caption=… credit={OS_CREDIT} legend={<Legend items=… />} />
// (components/consult/Plan.tsx). A full plan key can be rendered from JSON with <PlanKey> (components/consult/PlanKey.tsx).

export const metadata: Metadata = {
  title: 'The proposals',
  description: `See the early plans for ${tbcText('NUMBER OF HOMES')} new homes east of Waltham Road: the masterplan, access, landscape, drainage and community benefits.`,
};

// Board 3
const masterplan = (
  <div className="board">
    <div className="prose">
      <p className="lead">Gleeson Land is proposing <strong><Tbc>NUMBER OF HOMES</Tbc> new homes</strong>, in a mix of types and tenures, set within new public open space. Main access would be from Waltham Road.</p>
      <p><Tbc>APPLICATION TYPE AND WHAT IT AGREES</Tbc></p>
      <p><strong>This is our early, illustrative plan for the site.</strong> It shows one way the homes, open space, routes and drainage could fit together. The layout, design and mix may change as we hear your views, and again as the technical work continues.</p>
    </div>
    <div className="split split--plan">
      <ImagePlaceholder label="INDICATIVE MASTERPLAN WITH KEY" alt="Describe the homes, open space, drainage, play, routes and accesses" ratio="1 / 1" caption="Early illustrative plan, subject to change." />
      <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
        <div className="prose">
          <h3>Reading the plan</h3>
          <p><Tbc>BULLET LIST FROM BOARD 3</Tbc></p>
        </div>
        <div className="key-facts" role="group" aria-labelledby="key-facts-h">
          <h3 id="key-facts-h">Key facts</h3>
          <dl>
            <div><dt><Icon name="ruler" size={22} />Site area</dt><dd><Tbc>HECTARES (ACRES)</Tbc></dd></div>
            <div><dt><Icon name="house" size={22} />Homes</dt><dd><Tbc>NUMBER</Tbc></dd></div>
            <div><dt><Icon name="key-round" size={22} />Affordable homes</dt><dd><Tbc>%</Tbc></dd></div>
            <div><dt><Icon name="layout-grid" size={22} />Housing</dt><dd><Tbc>HECTARES (% OF SITE)</Tbc></dd></div>
            <div><dt><Icon name="trees" size={22} />Open space, landscaping and drainage</dt><dd><Tbc>HECTARES (% OF SITE)</Tbc></dd></div>
            <div><dt><Icon name="signpost" size={22} />Access</dt><dd><Tbc>ACCESS FROM WALTHAM ROAD</Tbc></dd></div>
          </dl>
        </div>
      </div>
    </div>
  </div>
);

// Board 4
const gettingAround = (
  <div className="board">
    <div className="prose">
      <p className="lead"><strong>We know traffic and road safety matter to local people.</strong> <Tbc>TRANSPORT ASSESSMENT STATUS</Tbc></p>
    </div>
    <div className="split split--plan">
      <div className="prose">
        <h3>Getting into the site</h3>
        <p><Tbc>SITE ACCESS FROM WALTHAM ROAD</Tbc></p>
        <h3>Walking and cycling</h3>
        <p><Tbc>FOOTWAYS, RIGHTS OF WAY AND CYCLE ROUTES</Tbc></p>
        <h3>Buses and trains</h3>
        <p><Tbc>PUBLIC TRANSPORT</Tbc></p>
        <h3>Parking</h3>
        <p><Tbc>PARKING STANDARDS</Tbc></p>
      </div>
      <ImagePlaceholder label="ACCESS AND MOVEMENT PLAN" alt="Describe the accesses, routes, paths and bus stops" ratio="6 / 7" />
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
        <p><Tbc>LANDSCAPE DESIGNATIONS AND LVIA</Tbc></p>
        <h3>Nature</h3>
        <p><Tbc>ECOLOGY SURVEYS, PROTECTED SPECIES AND BIODIVERSITY NET GAIN</Tbc></p>
        <h3>Trees</h3>
        <p><Tbc>TREE SURVEY AND ARBORICULTURAL ASSESSMENT</Tbc></p>
        <h3>Heritage</h3>
        <p><Tbc>HERITAGE ASSETS AND ARCHAEOLOGY</Tbc></p>
      </div>
      <ImagePlaceholder label="LANDSCAPE AND NATURE PLAN" alt="Describe the open spaces, planting, play and drainage features" ratio="6 / 7" />
    </div>
  </div>
);

// Board 6
const flooding = (
  <div className="board">
    <div className="split split--plan">
      <div className="prose">
        <h3>Flood risk</h3>
        <p><Tbc>FLOOD ZONES AND SURFACE WATER</Tbc></p>
        <h3>How we will manage water</h3>
        <p><Tbc>SUSTAINABLE DRAINAGE STRATEGY</Tbc></p>
        <h3>Sustainability approach</h3>
        <p>Creating a greener, more sustainable neighbourhood is central to the proposals. Thoughtful building orientation, sustainable drainage and tree-lined streets will help reduce energy demand, manage rainwater and create comfortable, attractive places for people.</p>
        <h3>Water and power</h3>
        <p><Tbc>UTILITIES ENQUIRIES</Tbc></p>
      </div>
      <ImagePlaceholder label="FLOOD AND DRAINAGE / CONSTRAINTS PLAN" alt="Describe the flood zones, drainage basins and other constraints" ratio="8 / 9" />
    </div>
  </div>
);

// Board 7
const homes = (
  <div className="board">
    <div className="split">
      <div className="prose">
        <h3>Benefits for the community</h3>
        <p><Tbc>BENEFITS LIST FROM BOARD 7</Tbc></p>
      </div>
      <aside className="callout callout--panel" aria-labelledby="affordable-h">
        <h3 id="affordable-h">Affordable homes</h3>
        <p><Tbc>% AFFORDABLE</Tbc></p>
        <p>The type, size and tenure will be agreed with <Council /> to reflect the latest evidence.</p>
        <p><Tbc>HOUSING MIX AND ACCESSIBLE HOMES</Tbc></p>
      </aside>
    </div>
    <div className="prose">
      <h3>Contributions</h3>
      <p><Tbc>CIL / SECTION 106 POSITION</Tbc> Nothing is agreed yet. We want to hear your priorities.</p>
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
        : <NextStep title="Have your say" text={<>Tell us what you think about the early proposals. Feedback is open until midnight, <ClosingDate />.</>} href="/have-your-say" label="Give us your feedback" />}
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
