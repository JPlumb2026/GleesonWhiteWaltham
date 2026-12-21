import type { Metadata } from 'next';
import { EmailLink, PageHeader, Prose, Section } from '@/components/consult/Sections';
import { Tbc, TbcNote } from '@/components/Tbc';

export const metadata: Metadata = { title: 'Privacy notice' };

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy notice" />
      <Section narrow>
        <Prose>
          <p><TbcNote>Draft privacy notice. Must be reviewed and live at launch. Controller and processor wording to be confirmed with Gleeson.</TbcNote></p>
          <h2>Who we are</h2>
          <p>This website and the consultation are run by DevComms on behalf of Gleeson Land. <Tbc>Data controller and data processor wording - confirm with Gleeson</Tbc></p>
          <h2>What we collect</h2>
          <p>The only personal information we collect is through the online feedback form and by email, post or phone, if you choose to contact us. This may include:</p>
          <ul>
            <li>your comments on the proposals</li>
            <li>your postcode, so we understand where feedback comes from</li>
            <li>your name and contact details, only if you choose to give them</li>
          </ul>
          <h2>How we use it</h2>
          <p>We will use your information only for this consultation, to consider your feedback and to keep you informed about the project. Feedback may be summarised in a report to Buckinghamshire Council, and any such summary will not identify you.</p>
          <h2>How long we keep it</h2>
          <p><Tbc>Retention period - confirm</Tbc></p>
          <h2>Your rights</h2>
          <p>You can ask us to see, correct or delete your details at any time by emailing <EmailLink />. You can also complain to the Information Commissioner&apos;s Office at ico.org.uk.</p>
        </Prose>
      </Section>
    </>
  );
}
