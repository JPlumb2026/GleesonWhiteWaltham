import type { Metadata } from 'next';
import Link from 'next/link';
import { Accordion } from '@/components/ds/Accordion';
import { EmailLink, FreepostAddress, InfoTiles, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';

export const metadata: Metadata = {
  title: 'FAQs and contact',
  description: 'Answers to common questions about the proposals for new homes south of Stoke Hammond, and how to contact the project team.',
};

// FAQ answers as supplied (2 November 2026).
const FAQS: { title: string; content: React.ReactNode }[] = [
  { title: 'Why are you building on land that is not allocated in the Local Plan?', content: <p>The site is outside the settlement boundary of Stoke Hammond and is not allocated in the emerging Local Plan. There is a pressing need for new homes, locally and nationally. Buckinghamshire Council cannot currently show a five-year supply of land for new homes, and the new Local Plan has not yet been submitted for examination. The site is in a sustainable location, and is available, suitable and deliverable.</p> },
  { title: 'Is this Green Belt?', content: <p>No. The site is not in the Green Belt, a National Landscape or any other protected landscape, and it is not designated as Local Green Space.</p> },
  { title: 'What about the Stoke Hammond Neighbourhood Plan?', content: <p>Our proposals have been informed by the Neighbourhood Plan, its supporting evidence and its Design Guide and Coding. As this would be an outline application, the detailed design of the homes and streets would come later, and would be developed with regard to the Design Guide and Coding. At this stage, the proposals aim to support the local green infrastructure network and promote sustainable travel. The proposed mix of homes, with more than half two or three bedrooms and at least 15% accessible and adaptable, also follows the Plan.</p> },
  { title: 'Has this land been looked at before?', content: <p>Yes. The site was assessed under two references in the Council&rsquo;s land availability assessment. One assessed a much larger area, which was described as heavily constrained and included existing homes and other assets. The site now is considerably smaller, relatively unconstrained by comparison, and avoids the existing homes and other assets. The other concluded the site did not relate well to the existing built form to the north. Further design work has since looked at the layout, to make sure it follows the general pattern of development and character of Stoke Hammond.</p> },
  { title: 'How many homes, and how many will be affordable?', content: <p>We are proposing up to 200 homes. 25% would be affordable, which is 50 homes if 200 are built. The type, size and tenure will be agreed with Buckinghamshire Council to reflect the latest evidence, with the greatest focus on rented homes. More than half of all homes will be two or three bedrooms, and at least 15% will be accessible and adaptable.</p> },
  { title: 'What will happen to traffic and road safety?', content: <p>We know traffic and road safety matter to local people. Our transport consultants are preparing a full Transport Assessment. Traffic counts have been carried out on Leighton Road to test how the new junction would work, and the results will be published with the planning application. A scoping note, prepared for our pre-application submission to Buckinghamshire Council, asks for its views on the access and what the Transport Assessment should cover. The main access would be a new priority junction on Leighton Road, and a second access for pedestrians and emergency vehicles is proposed. Both are still to be discussed with the highway authority. We also propose a new footway along the south side of Leighton Road to Mount Pleasant, and are investigating extra bus stops and extending the 30mph speed limit. Nothing has yet been discussed with the bus operator or the Council, and nothing is agreed. Local knowledge is key to an effective transport strategy, so please tell us what you know on the <Link href="/have-your-say#feedback-form">feedback form</Link>.</p> },
  { title: 'Will the local school and GP surgery be able to cope?', content: <p>We know this is a key concern. There is currently no Community Infrastructure Levy here, so any contributions would be agreed with Buckinghamshire Council in a legal agreement. They are likely to go towards public rights of way, healthcare, education and highway works away from the site. Nothing is agreed yet. We want to hear your priorities.</p> },
  { title: 'What is the flood risk, and what will you do about drainage?', content: <p>Most of the site is in Flood Zone 1, the lowest risk of river flooding. A small strip on the north western edge, beside a watercourse, is in Flood Zones 2 and 3. No homes will be built there, and it will stay as green space. Some surface water flooding is shown mainly in the western corner, where water from both inside and outside the site runs across it. Ground investigation tests show rainwater cannot soak into the ground here, so it will be collected using sustainable drainage features, including attenuation basins and permeable paving. These are sized to meet the required storm event, allowing for climate change, and release water into the existing watercourse no faster than the field does today. They also clean the water and provide habitat and green space. We are seeking pre-application advice from the Lead Local Flood Authority.</p> },
  { title: 'What about wildlife, including skylarks and bats?', content: <p>A full suite of ecology surveys has been carried out to understand the habitats and wildlife on the site, including protected species. The findings are shaping the design from the start. Habitats would be retained and strengthened where possible, and where protected species are present, the proposals would include the right level of protection and mitigation. The proposals would also deliver biodiversity net gain through on site features or offsite contributions.</p> },
  { title: 'What about the history of the land, including archaeology?', content: <p>A heritage assessment and geophysical survey are under way to understand the heritage assets and archaeology on and near the site, and the effect of the proposals on them. The assessment looks at the national and county heritage records, historic maps, aerial photography and a site visit. The geophysical survey is designed to identify any possible below-ground features of archaeological interest. The proposals will preserve the setting of local heritage assets, and retain views towards the original village farmstead at Moat Farm, in accordance with the Neighbourhood Plan Design Code.</p> },
  { title: 'How much of the site will be open space?', content: <p>About half. The site is 14.2 hectares. About 6.7 hectares (47%) would be housing, and about 7.5 hectares (53%) would be open space, landscaping and drainage features. This includes a park, a play area, informal green space and footpaths, with native trees and hedgerows planted along the edges.</p> },
  { title: 'What happens next, and how do I find out more?', content: <p>The consultation runs from 3pm on Tuesday 3 November until midnight on Tuesday 17 November 2026. After that, feedback closes and the proposals are refined. We expect to submit an outline planning application in early 2027, with all matters reserved except access. Buckinghamshire Council then consults and decides, within a 13 week determination period, subject to extension. We will publish a summary of what we heard, and how we have considered it, in the Statement of Community Involvement that goes to the Council with any application. You can see all the materials and give feedback at <Link href="/">www.landatleightonroad.co.uk</Link>, email <a href="mailto:leightonroad@devcomms.co.uk">leightonroad@devcomms.co.uk</a>, call <a href="tel:08000803299">0800 080 3299</a>, or post to FREEPOST DEVCOMMS.</p> },
];

export default function FaqsAndContactPage() {
  return (
    <>
      <PageHeader title="Questions and contact" />

      <Section label="faqs">
        <div style={{ maxWidth: 900 }}>
          <h2 id="faqs" className="section-title">Frequently asked questions</h2>
          <Accordion items={FAQS} />
        </div>
      </Section>

      <Section tone="mist" label="contact">
        <h2 id="contact" className="section-title">Contact us</h2>
        <InfoTiles items={[
          { icon: 'mail', label: 'Email', value: <EmailLink /> },
          { icon: 'phone', label: 'Phone', value: <PhoneLine /> },
          { icon: 'send', label: 'Post', value: <FreepostAddress /> },
        ]} />
      </Section>

      <Section narrow>
        <Prose>
          <h2>About this consultation</h2>
          <p>DevComms is preparing and delivering this pre-application consultation on behalf of Gleeson Land and the wider project team. No planning application has been submitted. Any application would be decided by Buckinghamshire Council.</p>
          <p>If you choose to contact us, any personal details you share will be handled in line with UK data protection law and used only for this consultation. See our <Link href="/privacy">privacy notice</Link>.</p>
        </Prose>
      </Section>
    </>
  );
}
