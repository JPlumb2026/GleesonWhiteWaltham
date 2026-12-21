import type { Metadata } from 'next';
import Link from 'next/link';
import { ClosingDate, EmailLink, FreepostAddress, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';
import { Tbc, TbcNote, tbcText } from '@/components/Tbc';
import { formatDate, isClosed, site } from '@/content/site.config';

export async function generateMetadata(): Promise<Metadata> {
  const date = site.closesAt ? formatDate(site.closesAt) : tbcText('CLOSING DATE');
  return {
    title: 'Have your say',
    description: `Tell us what you think of the early proposals for new homes south of Stoke Hammond. Feedback is open until ${date}.`,
  };
}

const STEPS: [string, React.ReactNode][] = [
  ['Public exhibition', '3 November 2026'],
  ['Feedback window closes', <ClosingDate key="c" />],
  ['Feedback reviewed and proposals refined', <Tbc key="r">November to December 2026</Tbc>],
  ['Outline planning application submitted', 'January 2027'],
  ['Buckinghamshire Council consults and decides', <Tbc key="s">Statutory period - Nexus to confirm</Tbc>],
  ['Start on site', 'Subject to planning permission'],
];

export default function HaveYourSayPage() {
  const closed = isClosed();
  return (
    <>
      <PageHeader title="Have your say" lede="We want to hear from you. Your feedback will help shape the proposals before any planning application is submitted to Buckinghamshire Council." />

      <Section narrow>
        <Prose>
          <h2>You can give your views by:</h2>
          <ul>
            <li>Completing our online feedback form on this page</li>
            <li>Emailing <EmailLink /></li>
            <li>Calling <PhoneLine /></li>
            <li>Writing to <FreepostAddress /></li>
          </ul>
          <p>Please send your feedback by <strong><ClosingDate /></strong>.</p>

          <h2>How your feedback will be used</h2>
          <p>We will read and analyse every response. We will publish a summary of what we heard, and how we have considered it, in the Statement of Community Involvement, which will be submitted to Buckinghamshire Council with any planning application. <TbcNote>Confirm whether a &quot;You said, we did&quot; summary will also be published on this site.</TbcNote></p>
        </Prose>
      </Section>

      <Section tone="mist" label="feedback-form">
        <h2 id="feedback-form" className="section-title">Feedback form</h2>
        {closed ? (
          <p style={{ fontSize: 17 }}>Feedback has now closed. Thank you to everyone who took part.</p>
        ) : (
          <div className="tbc-image" style={{ minHeight: 420 }}>
            <Tbc>FEEDBACK FORM EMBED</Tbc>
            <span>The online feedback form will be embedded here.</span>
          </div>
        )}
      </Section>

      <Section label="next">
        <h2 id="next" className="section-title">What happens next</h2>
        <ol className="steps">
          {STEPS.map(([stage, timing], i) => (
            <li key={i}>
              <span className="steps__num" aria-hidden="true">{i + 1}</span>
              <span className="steps__stage">{stage}</span>
              <span className="steps__time">{timing}</span>
            </li>
          ))}
        </ol>
        <p style={{ marginTop: 24, maxWidth: 760, color: 'var(--gl-forest-900)' }}>If an application is submitted, Buckinghamshire Council will run its own formal consultation and you will be able to comment again.</p>
      </Section>

      <Section tone="mist" narrow>
        <Prose>
          <h2>Your details</h2>
          <p>If you choose to share your views or contact details with us, they will be handled in line with UK data protection law. We will use them only for this consultation, to consider your feedback and to keep you informed about the project. Feedback may be summarised in a report to Buckinghamshire Council, and any such summary will not identify you. You can ask us to see, correct or delete your details at any time by emailing <EmailLink />.</p>
          <p>Read our <Link href="/privacy">privacy notice</Link>. <TbcNote>Privacy notice must be live at launch. Controller and processor wording to be confirmed with Gleeson.</TbcNote></p>
        </Prose>
      </Section>
    </>
  );
}
