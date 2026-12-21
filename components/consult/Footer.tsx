import Link from 'next/link';
import { Icon } from '@/components/ds/Icon';
import { ClosingDate, Council, EmailLink, PhoneLine } from '@/components/consult/Sections';
import { ImagePlaceholder } from '@/components/Tbc';
import { NAV } from '@/content/nav';
import { HOLDING, isClosed, site } from '@/content/site.config';

function HoldingCredits() {
  return (
    <>
      <div>© {new Date().getFullYear()} All rights reserved. Design by <a href="https://www.devcomms.co.uk/" target="_blank" rel="noopener" style={{ color: 'inherit' }}>DevComms</a>.</div>
      <div>This consultation is run by {site.dataProcessor} as data processor on behalf of {site.dataController}, the data controller.</div>
    </>
  );
}

const link = { color: '#fff', textDecoration: 'none', fontSize: 15, lineHeight: '30px' } as const;

export function ConsultFooter() {
  if (HOLDING) {
    return (
      <footer style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: '32px 0', fontSize: 13 }}>
        <div className="wrap" style={{ display: 'grid', gap: 6 }}><HoldingCredits /></div>
      </footer>
    );
  }
  const pad = 'clamp(32px,4vw,56px) clamp(24px,2.6vw,32px)';
  return (
    <footer className="wrap" style={{ paddingTop: 'clamp(40px, 5vw, 64px)', paddingBottom: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        <div className="on-dark" style={{ flex: '2 1 560px', background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(36px,4.5vw,56px) clamp(24px,4.5vw,56px)', display: 'grid', gap: 28, alignContent: 'start' }}>
          <p style={{ fontSize: 16, lineHeight: 1.6, maxWidth: 640 }}>
            This website and the consultation are run by DevComms on behalf of Gleeson Land. No planning application has been submitted. Any application would be decided by <Council />.
          </p>
          <div style={{ display: 'grid', gap: 8, fontSize: 15 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}><Icon name="mail" size={16} color="var(--gl-mint-500)" /><span style={{ overflowWrap: 'anywhere' }}>Email: <EmailLink /></span></div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}><Icon name="phone" size={16} color="var(--gl-mint-500)" /><span>Phone: <PhoneLine /></span></div>
          </div>
          <nav aria-label="Footer" style={{ display: 'flex', flexWrap: 'wrap', columnGap: 24 }}>
            {NAV.map(([href, label]) => <Link key={href} href={href} style={link}>{label}</Link>)}
          </nav>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 20px', fontSize: 14, borderTop: '1px solid rgba(255,255,255,.2)', paddingTop: 16 }}>
            <Link href="/privacy" style={{ ...link, fontSize: 14 }}>Privacy notice</Link>
            <Link href="/cookies" style={{ ...link, fontSize: 14 }}>Cookie policy</Link>
          </div>
        </div>
        <Link href="/have-your-say" style={{ flex: '1 1 320px', background: 'var(--gl-mint-500)', padding: pad, display: 'flex', alignItems: 'center', gap: 24, textDecoration: 'none', minHeight: 220 }}>
          <span style={{ flex: 1 }}>
            <span style={{ display: 'block', fontSize: 26, fontWeight: 600, color: 'var(--gl-forest-900)', marginBottom: 14 }}>Have your say</span>
            <span style={{ fontSize: 16, color: 'var(--gl-forest-900)', lineHeight: 1.5 }}>
              {isClosed() ? 'Feedback has now closed. Thank you to everyone who took part.' : <>Tell us what you think about the early proposals. Feedback is open until <ClosingDate />.</>}
            </span>
          </span>
          <span style={{ width: 38, height: 38, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, background: 'var(--gl-forest-900)', color: '#fff' }}><Icon name="arrow-right" size={20} /></span>
        </Link>
      </div>
      <div style={{ background: '#629353', padding: '18px clamp(16px, 3vw, 32px)' }}>
        {/* Replace with the team logo strip from the boards handoff, e.g.
            <img src="/consultation/team-logos.webp" width={…} height={…} style={{ display: 'block', width: '100%', height: 'auto' }} alt="The project team: …" /> */}
        <ImagePlaceholder label="TEAM LOGO STRIP" alt="The project team: list every organisation shown" ratio="auto" />
      </div>
      <div style={{ fontSize: 12, color: 'var(--gl-forest-900)', paddingTop: 10 }}>
        © {new Date().getFullYear()} All rights reserved. Design by <a href="https://www.devcomms.co.uk/" target="_blank" rel="noopener" style={{ color: 'inherit' }}>DevComms</a>.
      </div>
    </footer>
  );
}
