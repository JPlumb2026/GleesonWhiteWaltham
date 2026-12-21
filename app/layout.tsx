import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@/design-system/styles.css';
import './globals.css';
import { ConsultHeader } from '@/components/consult/Header';
import { ConsultFooter } from '@/components/consult/Footer';
import { HOLDING, site } from '@/content/site.config';
import { Analytics } from '@vercel/analytics/next';

// Re-render hourly so the open/closed consultation state follows site.config.closesAt without a redeploy.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { default: HOLDING ? `${site.name} | Public consultation` : site.name, template: `%s | ${site.name}` },
  description: HOLDING
    ? 'Gleeson Land is preparing early proposals for up to 200 new homes on land south of Stoke Hammond. Come and meet the project team on Tuesday 3 November 2026.'
    : 'Early proposals from Gleeson Land for up to 200 new homes on land south of Stoke Hammond. See the plans and have your say.',
  icons: { icon: '/assets/logo.png' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB">
      <body>
        <a href="#main" className="skip-link">Skip to main content</a>
        {!HOLDING && process.env.VERCEL_ENV !== 'production' && (
          <div className="staging-banner" role="note">Staging preview – not public. Items highlighted in yellow are placeholders and must be resolved before the site goes live.</div>
        )}
        <ConsultHeader />
        <main id="main">{children}</main>
        <ConsultFooter />
        <Analytics />
      </body>
    </html>
  );
}
