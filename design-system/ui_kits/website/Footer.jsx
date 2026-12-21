const { Icon: GFIcon } = window.GleesonHomesDesignSystem_ad0648;
const GF_COLS = [
  ['Discover Gleeson', ['Find your home', 'Our locations', 'Why Gleeson?', 'Community engagement', 'NHQC', 'Terms of Use', 'Privacy Notice', 'Cookie Policy', 'Special Terms and Conditions', 'Prize Draw Terms and Conditions', 'Modern Slavery Statement', 'Covenants', 'Our Policies', 'Image Disclaimer', 'Additional Fees']],
  ['Purchasing and schemes', ['Schemes and Offers', 'Deposit Contribution', 'Part Exchange', 'Smooth Move', 'Shared Ownership', 'Own New Rate Reducer']],
  ['Help and advice', ['First-time buyer guides', 'Existing homeowner guides', 'Our blogs', 'Press Centre', 'Customer Service', 'My Gleeson']],
];
function ArrowBox({ hover }) {
  const [h, setH] = React.useState(false);
  return <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ width: 38, height: 38, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, background: h ? hover : 'rgba(255,255,255,.22)', color: '#fff', cursor: 'pointer', transition: 'background var(--dur-base)' }}><GFIcon name="arrow-right" size={20} /></span>;
}
function Panel({ bg, title, body, ink, hover, onClick }) {
  return (
    <div onClick={onClick} style={{ flex: 1, background: bg, padding: '0 32px', display: 'flex', alignItems: 'center', gap: 24, cursor: 'pointer' }}>
      <div style={{ flex: 1 }}><div style={{ fontSize: 26, fontWeight: 600, color: ink, marginBottom: 20 }}>{title}</div><div style={{ fontSize: 16, color: ink === '#fff' ? '#fff' : 'var(--gl-forest-700)', lineHeight: 1.5 }}>{body}</div></div>
      <ArrowBox hover={hover} />
    </div>
  );
}
function SocialRow() {
  const s = [['facebook', 'Like us on', 'Facebook'], ['youtube', 'Watch us on', 'Youtube'], ['instagram', 'Follow us on', 'Instagram'], ['music-2', 'Watch us on', 'Tiktok'], ['pin', 'Pin us on', 'Pinterest']];
  return (
    <section style={{ padding: '80px 0 56px', textAlign: 'center' }}>
      <h3 style={{ fontSize: 22, fontWeight: 500, marginBottom: 18 }}>Join our online community</h3>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 18 }}>{s.map(([i, a, b]) => <a key={b} href="#" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, textDecoration: 'none', color: 'var(--gl-forest-900)', fontSize: 12, lineHeight: 1.3 }}><GFIcon name={i} size={20} /><span style={{ color: 'var(--gl-green-700)' }}>{a}</span><b>{b}</b></a>)}</div>
    </section>
  );
}
function SiteFooter({ onRegister }) {
  return (
    <footer style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px 24px' }}>
      <div style={{ display: 'flex', minHeight: 660 }}>
        <div style={{ flex: 2, background: 'var(--gl-forest-900)', color: '#fff', padding: '64px 64px 56px', display: 'grid', gridTemplateColumns: '1.1fr 1fr 1fr', gap: 24, position: 'relative' }}>
          {GF_COLS.map(([h, l]) => <div key={h}><div style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{h}</div>{l.map((x) => <a key={x} href="#" style={{ display: 'block', color: '#fff', textDecoration: 'none', fontSize: 15, lineHeight: '28px' }}>{x}</a>)}</div>)}
          <div style={{ position: 'absolute', right: 80, bottom: 64, fontSize: 15 }}>We're registered<br />with <a href="#" style={{ color: '#fff' }}>NHQB</a></div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Panel bg="var(--gl-mint-500)" ink="var(--gl-forest-900)" hover="var(--gl-forest-900)" title="Register your interest" body="Sign up and let us know what type of information you'd like to receive." onClick={onRegister} />
          <Panel bg="var(--gl-slate-600)" ink="#fff" hover="#f4a9a8" title="My Gleeson" body="Are you a Gleeson homeowner? Visit My Gleeson for access to customer service and support." />
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--gl-forest-900)', paddingTop: 10 }}><span>© Gleeson Homes 2026. All rights reserved</span><span>Sitemap</span><span>MJ Gleeson plc</span><span>Gleeson Land</span><span>Careers</span></div>
    </footer>
  );
}
Object.assign(window, { SiteFooter, SocialRow });
