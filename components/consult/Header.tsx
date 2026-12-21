'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ds/Button';
import { Icon } from '@/components/ds/Icon';
import { ClosesAt, LocationLine } from '@/components/consult/Sections';
import { HOLDING, isClosed, site } from '@/content/site.config';
import { NAV } from '@/content/nav';


export function ConsultHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const closed = isClosed();
  useEffect(() => setOpen(false), [path]);
  return (
    <header style={{ background: 'var(--gl-forest-900)', position: 'sticky', top: 0, zIndex: 1000 }}>
      <div className="wrap" style={{ height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none' }}>
          {HOLDING
            ? <img src="/assets/logo-white.svg" alt="Gleeson – consultation home" style={{ height: 22 }} />
            : <img src="/consultation/gleeson-land-logo-white.png" alt="Gleeson Land – home" width={763} height={196} style={{ height: 26, width: 'auto' }} />}
          <span className={HOLDING ? undefined : 'header-label'} style={{ width: 1, height: 22, background: 'rgba(255,255,255,.3)' }} />
          <span className={HOLDING ? undefined : 'header-label'} style={{ color: 'var(--gl-mint-500)', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>{HOLDING ? 'Public consultation' : site.name}</span>
        </Link>
        {!HOLDING && <>
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="consult-nav" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'x' : 'menu'} size={26} /><span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>Menu</span>
        </button>
        <nav id="consult-nav" aria-label="Main" className="consult-nav" data-open={open || undefined}>
          {NAV.map(([href, label]) => href === '/have-your-say'
            ? <ButtonLink key={href} href={href} size="sm" variant="brand" className="nav-cta" aria-current={path === href ? 'page' : undefined}>{label}</ButtonLink>
            : <Link key={href} href={href} className="navlink" aria-current={path === href ? 'page' : undefined}>{label}</Link>)}
        </nav>
        </>}
      </div>
      <div style={{ background: 'var(--gl-mint-500)' }}>
        <div className="wrap" style={{ minHeight: 28, display: 'flex', alignItems: 'center', fontSize: 12, color: 'var(--gl-forest-900)', gap: 8 }}>
          {HOLDING
            ? <><Icon name="map-pin" size={13} /><LocationLine /></>
            : <><Icon name="calendar" size={13} /><strong style={{ fontWeight: 700 }}>{closed ? 'This consultation has now closed' : <>Consultation open until {site.closes ? site.closes.replace(/^midnight \w+ /, 'midnight, ') : <ClosesAt />}</>}</strong></>}
        </div>
      </div>
    </header>
  );
}
