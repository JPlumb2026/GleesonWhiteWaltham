import type { Metadata } from 'next';
import Link from 'next/link';
import { Accordion } from '@/components/ds/Accordion';
import { EmailLink, FreepostAddress, InfoTiles, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';
import { Tbc } from '@/components/Tbc';

export const metadata: Metadata = {
  title: 'FAQs and contact',
  description: 'Answers to common questions about the proposals for new homes south of Stoke Hammond, and how to contact the project team.',
};

// Answers are being written separately; each shows as a placeholder until supplied.
const QUESTIONS = [
  'Why are you building on land that is not allocated in the Local Plan?',
  'Is this Green Belt?',
  'What about the Stoke Hammond Neighbourhood Plan?',
  'Has this land been looked at before?',
  'How many homes, and how many will be affordable?',
  'What will happen to traffic and road safety?',
  'Will the local school and GP surgery be able to cope?',
  'What is the flood risk, and what will you do about drainage?',
  'What about wildlife, including skylarks and bats?',
  'What about the history of the land, including archaeology?',
  'How much of the site will be open space?',
  'What happens next, and how do I find out more?',
];

export default function FaqsAndContactPage() {
  return (
    <>
      <PageHeader title="Questions and contact" />

      <Section label="faqs">
        <div style={{ maxWidth: 900 }}>
          <h2 id="faqs" className="section-title">Frequently asked questions</h2>
          <Accordion items={QUESTIONS.map((q) => ({ title: q, content: <p><Tbc>Answer to be supplied</Tbc></p> }))} />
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
