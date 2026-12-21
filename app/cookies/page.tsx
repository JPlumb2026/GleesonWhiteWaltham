import type { Metadata } from 'next';
import { PageHeader, Prose, Section } from '@/components/consult/Sections';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Cookie policy' };

export default function CookiesPage() {
  return (
    <>
      <PageHeader title="Cookie policy" />
      <Section narrow>
        <Prose>
          <p>This website does not set any cookies, and we do not use analytics that track you.</p>
          <h2>Maps</h2>
          <p>Some pages include a map provided by Google. The map only loads if you choose &quot;Show map&quot;. Google may then set cookies on your device. You can read about these in Google&apos;s privacy policy.</p>
          <p>For more about how your information is handled, see our <Link href="/privacy">privacy notice</Link> and DevComms&rsquo;s <a href="https://products.privasee.io/privacy-portal/65f044f9e55f0100138dda74" target="_blank" rel="noopener">full privacy statement</a>.</p>
        </Prose>
      </Section>
    </>
  );
}
