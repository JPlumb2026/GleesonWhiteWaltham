import type { Metadata } from 'next';
import { PageHeader, Prose, Section } from '@/components/consult/Sections';

export const metadata: Metadata = { title: 'Privacy notice' };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy notice" lede="Land south of Stoke Hammond, west of Leighton Road" />
      <Section narrow>
        <Prose>
          <h2>Who is running this consultation</h2>
          <p>This public consultation is being conducted by Development Communications Limited (DevComms), a Data Processor, acting on behalf of Gleeson Land, the Data Controller. No planning application has been submitted.</p>

          <h2>What information we collect</h2>
          <ul>
            <li>Your feedback: what you tell us in the online survey, on a paper form, or by email, phone or post, and how you are connected to the area</li>
            <li>Your details, only if you choose to give them: name, email address, telephone number and postcode</li>
            <li>Website information, basic analytics only</li>
          </ul>
          <p>You do not have to give us any personal details to respond.</p>

          <h2>How we use it</h2>
          <ul>
            <li>To understand and report what people think of the proposals</li>
            <li>To tell Buckinghamshire Council, as part of a planning application, what people said and how we considered it. We share aggregated insights only. No personal data will be shared as part of this process</li>
            <li>If you tick &ldquo;Yes&rdquo; to updates, to send you emails about this project, and nothing unrelated</li>
            <li>To reply to any questions you send us</li>
          </ul>

          <h2>Who sees it</h2>
          <p>Your responses will be shared with and considered by Gleeson Land and DevComms as part of the consultation process. We will not sell your details, and we will not pass them on for marketing.</p>

          <h2>How long we keep it</h2>
          <p>Personal information will be securely stored for the duration of the project, and securely destroyed or deleted on completion.</p>

          <h2>Stopping updates and your rights</h2>
          <p>You can choose to stop receiving updates from us at any time by emailing <a href="mailto:opt-out@devcomms.co.uk">opt-out@devcomms.co.uk</a> or calling <a href="tel:01296678320">01296 678320</a>.</p>
          <p>You can also ask to see the information we hold about you, correct it, have it deleted, or object to how it is used. To do this, email <a href="mailto:leightonroad@devcomms.co.uk">leightonroad@devcomms.co.uk</a>.</p>

          <h2>Complaints</h2>
          <p>If you are unhappy with how your information has been handled, please tell us first. You can also complain to the Information Commissioner&rsquo;s Office at <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a> or on <a href="tel:03031231113">0303 123 1113</a>.</p>

          <h2>Our full privacy statement</h2>
          <p>You can read DevComms&rsquo;s full privacy statement at <a href="https://products.privasee.io/privacy-portal/65f044f9e55f0100138dda74" target="_blank" rel="noopener">products.privasee.io/privacy-portal/65f044f9e55f0100138dda74</a>.</p>
        </Prose>
      </Section>
    </>
  );
}
