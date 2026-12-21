const { NavMenu: GHNavMenu, Icon: GHIcon } = window.GleesonHomesDesignSystem_ad0648;
const GH_NAV = [
  { label: 'Find your home', items: ['Developments', 'Our locations', 'Move Sooner with Gleeson'] },
  { label: 'Buying with Gleeson', items: ['First-time buyer guides', 'Existing homeowner guides', 'Buy to let', 'Buying process', 'Customer stories', 'Digital Library', 'NHQC'] },
  { label: 'Discover Gleeson', items: ['Why Gleeson?', 'Community engagement', 'Our blogs', 'Press Centre'] },
  { label: 'Schemes and Offers' },
  { label: 'Contact us', items: ['Customer Service', 'Register your interest'] },
];
function SiteHeader({ onNavigate }) {
  const [open, setOpen] = React.useState(null);
  const [hov, setHov] = React.useState(null);
  const [foc, setFoc] = React.useState(null);
  React.useEffect(() => { const c = () => { setOpen(null); setFoc(null); }; document.addEventListener('click', c); return () => document.removeEventListener('click', c); }, []);
  return (
    <header style={{ background: 'var(--gl-forest-900)', height: 62, position: 'relative', zIndex: 50 }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', height: '100%', padding: '0 52px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <img src="../../assets/logo-white.svg" alt="Gleeson" style={{ height: 22, cursor: 'pointer' }} onClick={() => onNavigate('home')} />
        <nav style={{ display: 'flex', gap: 18, height: '100%' }}>
          {GH_NAV.map((n, i) => (
            <div key={n.label} onMouseEnter={() => setHov(i)} onMouseLeave={() => setHov(null)} onClick={(e) => { e.stopPropagation(); setFoc(i); if (n.items) setOpen(open === i ? null : i); }} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 4, cursor: 'pointer', color: '#fff', fontSize: 14, fontWeight: 500 }}>
              {n.label}{n.items && <span style={{ width: 22, height: 22, borderRadius: '50%', marginLeft: 4, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: hov === i ? 'var(--gl-mint-500)' : foc === i ? 'transparent' : 'rgba(255,255,255,.2)', boxShadow: foc === i ? 'inset 0 0 0 2px #f2d13b' : 'none', color: '#fff', transition: 'background var(--dur-base)' }}><GHIcon name={open === i ? 'chevron-up' : 'chevron-down'} size={13} /></span>}
              {open === i && n.items && <GHNavMenu style={{ position: 'absolute', top: 54, left: '50%', transform: 'translateX(-50%)' }} align="left" items={n.items} onSelect={(it) => { setOpen(null); onNavigate(it === 'Community engagement' ? 'community' : it === 'Developments' ? 'development' : 'home'); }} />}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
window.SiteHeader = SiteHeader;
