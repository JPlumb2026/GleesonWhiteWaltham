import type { Metadata } from 'next';
import Link from 'next/link';
import { ClosesAt, ConsultationDates, Council, DataTable, EmailLink, FreepostAddress, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';
import { Tbc, TbcNote } from '@/components/Tbc';
import { isClosed } from '@/content/site.config';

export function generateMetadata(): Metadata {
  return {
    title: 'Have your say',
    description: isClosed()
      ? 'The consultation on the early proposals for new homes east of Waltham Road has now closed. Thank you to everyone who took part.'
      : 'Tell us what you think about the early proposals for new homes east of Waltham Road.',
  };
}

export default function HaveYourSayPage() {
  const closed = isClosed();
  return (
    <>
      <PageHeader title="Have your say" lede={closed ? 'This consultation has now closed.' : 'We want to hear what you think before the plans are finalised.'} />

      {closed ? (
        <Section narrow label="thank-you">
          <div style={{ display: 'grid', gap: 32 }}>
            <ConsultationDates />
            <div className="callout callout--panel">
              <h2 id="thank-you" style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 600 }}>Thank you</h2>
              <p>Thank you to everyone who attended our event, emailed us directly or submitted their views.</p>
              <p>We are now collating all the feedback we received, and will use it to inform our final application.</p>
            </div>
            <Prose>
              <p>If you have a question about the proposals, you can still contact the project team by email at <EmailLink />, by calling <PhoneLine /> (freephone), or by post to <FreepostAddress />.</p>
              <p><em>We will publish a summary of what we heard, and how we have considered it, in the Statement of Community Involvement that goes to <Council /> with any application.</em></p>
            </Prose>
          </div>
        </Section>
      ) : (
        <Section narrow label="feedback-form">
          <div style={{ display: 'grid', gap: 32 }}>
            <ConsultationDates />
            <Prose>
              <h2 id="feedback-form" className="anchor">Give us your feedback</h2>
              <p>Please read about <Link href="/why">why we are proposing new homes here</Link> and <Link href="/the-proposals">the proposals</Link>, then tell us what you think. Feedback closes at <ClosesAt />.</p>
            </Prose>
            <div><TbcNote>ONLINE FEEDBACK FORM: embed or link the survey here</TbcNote></div>
            <Prose>
              <h3>Other ways to respond</h3>
              <ul>
                <li>Email <EmailLink /></li>
                <li>Call <PhoneLine /> (freephone)</li>
                <li>Post a feedback form or letter to <FreepostAddress /> (no stamp needed)</li>
              </ul>
              <p>If you need the information in another format, such as large print, please contact us and we will help.</p>
            </Prose>
          </div>
        </Section>
      )}

      <Section tone="mist" label="next">
        <h2 id="next" className="section-title">Next steps</h2>
        <div style={{ maxWidth: 900 }}>
          <DataTable caption="Next steps" head={['Step', 'Stage', 'Timing']} rows={[
            ['1', 'Public exhibition', <Tbc key="1">DATE</Tbc>],
            ['2', 'Feedback closes, and proposals refined', <Tbc key="2">DATE</Tbc>],
            ['3', <Tbc key="3a">APPLICATION TYPE</Tbc>, <Tbc key="3b">TARGET SUBMISSION</Tbc>],
            ['4', <><Council start /> consults and decides</>, '13 week determination period, subject to extension'],
            ['5', 'Reserved Matters planning application submitted, for detailed design', 'Subject to planning permission'],
            ['6', 'Start on site', 'Subject to planning permission'],
          ]} />
        </div>
        <p style={{ marginTop: 24, maxWidth: 760, color: 'var(--gl-forest-900)' }}>If an application is submitted, <Council /> will run its own formal consultation and you will be able to comment again.</p>
      </Section>

      <Section narrow>
        <Prose>
          <h2>Your details</h2>
          <p>If you share your views or contact details with us, they will be handled in line with UK data protection law. We will use them only for this consultation, to consider your feedback and to keep you informed about the project. Feedback may be summarised in a report to <Council />, and any such summary will not identify you. You can ask us to see, correct or delete your details at any time by emailing <EmailLink />.</p>
          <p>Read our <Link href="/privacy">privacy notice</Link>.</p>
        </Prose>
      </Section>
    </>
  );
}
