import type { Metadata } from 'next';
import Link from 'next/link';
import { ConsultationDates, DataTable, EmailLink, FreepostAddress, PageHeader, PhoneLine, Prose, Section } from '@/components/consult/Sections';

export const metadata: Metadata = {
  title: 'Have your say',
  description: 'The consultation on the early proposals for new homes south of Stoke Hammond has now closed. Thank you to everyone who took part.',
};

// The consultation closed at midnight on 17 November 2026; the online survey has been removed.
export default function HaveYourSayPage() {
  return (
    <>
      <PageHeader title="Have your say" lede="This consultation has now closed." />

      <Section narrow label="thank-you">
        <div style={{ display: 'grid', gap: 32 }}>
          <ConsultationDates />
          <div className="callout callout--panel">
            <h2 id="thank-you" style={{ fontSize: 'clamp(22px, 2.4vw, 28px)', fontWeight: 600 }}>Thank you</h2>
            <p>Thank you to everyone who attended our event, emailed us directly or submitted their views.</p>
            <p>We are now collating all the feedback we received, and will use it to inform our final application. We will share what we heard through an FAQ covering the headline topics and questions raised during the engagement.</p>
          </div>
          <Prose>
            <p>If you have a question about the proposals, you can still contact the project team by email at <EmailLink />, by calling <PhoneLine /> (freephone), or by post to <FreepostAddress />.</p>
            <p><em>We will publish a summary of what we heard, and how we have considered it, in the Statement of Community Involvement that goes to Buckinghamshire Council with any application.</em></p>
          </Prose>
        </div>
      </Section>

      <Section tone="mist" label="next">
        <h2 id="next" className="section-title">Next steps</h2>
        <div style={{ maxWidth: 900 }}>
          <DataTable caption="Next steps" head={['Step', 'Stage', 'Timing']} rows={[
            ['1', 'Public exhibition', '3 November 2026'],
            ['2', 'Feedback closes, and proposals refined', '17 November 2026'],
            ['3', 'Outline planning application submitted, with all matters reserved except access', 'January 2027'],
            ['4', 'Buckinghamshire Council consults and decides', '13 week determination period, subject to extension'],
            ['5', 'Reserved Matters planning application submitted, for detailed design', 'Subject to planning permission'],
            ['6', 'Start on site', 'Subject to planning permission'],
          ]} />
        </div>
        <p style={{ marginTop: 24, maxWidth: 760, color: 'var(--gl-forest-900)' }}>If an application is submitted, Buckinghamshire Council will run its own formal consultation and you will be able to comment again.</p>
      </Section>

      <Section narrow>
        <Prose>
          <h2>Your details</h2>
          <p>If you shared your views or contact details with us, they will be handled in line with UK data protection law. We will use them only for this consultation, to consider your feedback and to keep you informed about the project. Feedback may be summarised in a report to Buckinghamshire Council, and any such summary will not identify you. You can ask us to see, correct or delete your details at any time by emailing <EmailLink />.</p>
          <p>Read our <Link href="/privacy">privacy notice</Link>.</p>
        </Prose>
      </Section>
    </>
  );
}
