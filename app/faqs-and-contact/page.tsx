import type { Metadata } from 'next';
import Link from 'next/link';
import { Accordion } from '@/components/ds/Accordion';
import { ClosesAt, Council, EmailLink, FreepostAddress, InfoTiles, OpensAt, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';
import { Tbc } from '@/components/Tbc';

export const metadata: Metadata = {
  title: 'FAQs and contact',
  description: 'Answers to common questions about the proposals for new homes east of Waltham Road, and how to contact the project team.',
};

// Replace each placeholder with the approved answer. Add, remove or reword questions to match the FAQ sign-off.
const FAQS: { title: string; content: React.ReactNode }[] = [
  { title: 'Is the site allocated in the Local Plan?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'Is this Green Belt?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'How many homes, and how many will be affordable?', content: <p><Tbc>ANSWER</Tbc> The type, size and tenure will be agreed with <Council /> to reflect the latest evidence.</p> },
  { title: 'What will happen to traffic and road safety?', content: <p><Tbc>ANSWER</Tbc> Local knowledge is key to an effective transport strategy, so please tell us what you know on the <Link href="/have-your-say#feedback-form">feedback form</Link>.</p> },
  { title: 'Will local schools and GP surgeries be able to cope?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'What is the flood risk, and what will you do about drainage?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'What about wildlife?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'What about the history of the land, including archaeology?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'How much of the site will be open space?', content: <p><Tbc>ANSWER</Tbc></p> },
  { title: 'What happens next, and how do I find out more?', content: <p>The consultation runs from <OpensAt /> until <ClosesAt />. After that, feedback closes and the proposals are refined. <Tbc>APPLICATION TYPE AND TARGET SUBMISSION</Tbc> <Council start /> then consults and decides. We will publish a summary of what we heard, and how we have considered it, in the Statement of Community Involvement that goes to the Council with any application. You can see all the materials and give feedback on this website, email <EmailLink />, call <PhoneLine />, or post to <FreepostAddress />.</p> },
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
          <p>DevComms is preparing and delivering this pre-application consultation on behalf of Gleeson Land and the wider project team. No planning application has been submitted. Any application would be decided by <Council />.</p>
          <p>If you choose to contact us, any personal details you share will be handled in line with UK data protection law and used only for this consultation. See our <Link href="/privacy">privacy notice</Link>.</p>
        </Prose>
      </Section>
    </>
  );
}
