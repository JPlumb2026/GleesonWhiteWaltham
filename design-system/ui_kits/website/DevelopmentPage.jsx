const { Button: DB, Icon: DI } = window.GleesonHomesDesignSystem_ad0648;
const P = '../../assets/photos/';
const PLOTS = [
  ['51', 'Mayfield', 'plot-mayfield', '3 Bed Semi-Detached House', 'Driveway', 'Available for £179,995', '£8,000 towards your deposit'],
  ['53', 'Leitrim', 'plot-leitrim', '2 Bed Semi-Detached House', 'Double Allocated Parking Space', 'Available from: £92,498*', 'shared ownership available', true],
  ['233', 'Kilkenny', 'plot-kilkenny', '3 Bed Detached House', 'Single Attached Garage', 'Available for £222,995', 'flooring included'],
  ['50', 'Fergus', 'plot-fergus', '3 Bed Semi-Detached House', 'Single Integral Garage', 'Available for £229,995'],
  ['177', 'Lucan', 'plot-lucan', '3 Bed Semi Detached House', 'Double Allocated Parking Space', 'Available from: £114,998*', 'shared ownership available', true],
  ['179', 'Longford', 'plot-longford', '4 bedroom detached home', 'Single Attached Garage', 'Available for £279,995', '£8,000 towards moving costs'],
];
function SubNav() {
  const [a, setA] = React.useState('Overview');
  return (
    <div style={{ background: '#fff', borderBottom: '1px solid var(--border-default)' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px', height: 42, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gl-forest-900)' }}>Harriers Croft <span style={{ fontSize: 10, fontWeight: 400, color: 'var(--text-muted)' }}>– PE20 2JX</span></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {['Overview', 'Availability', 'Siteplan', 'Community', 'Affordability'].map((l) => <SubLink key={l} on={a === l} onClick={() => setA(l)}>{l}</SubLink>)}
          <DB size="sm" style={{ height: 22, padding: '0 10px', fontSize: 12 }}>Enquire</DB>
        </div>
      </div>
    </div>
  );
}
function SubLink({ on, onClick, children }) {
  const [h, setH] = React.useState(false);
  return <a href="#" onClick={(e) => { e.preventDefault(); onClick(); }} onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ fontSize: 12, fontWeight: 700, textDecoration: 'none', color: on || h ? 'var(--gl-green-500)' : 'var(--gl-forest-900)' }}>{children}</a>;
}
function ActionTile({ icon, label, tone }) {
  const [h, setH] = React.useState(false);
  const mint = tone === 'slate';
  return (
    <div onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ flex: 1, padding: '18px 8px 14px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, borderLeft: '1px solid ' + (mint ? 'rgba(255,255,255,.12)' : 'var(--border-default)'), cursor: 'pointer', background: h ? (mint ? 'rgba(255,255,255,.06)' : 'var(--surface-muted)') : 'transparent' }}>
      <span style={{ width: 24, height: 24, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', background: mint ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)', color: '#fff' }}><DI name={icon} size={15} /></span>
      <span style={{ fontSize: 9, lineHeight: 1.1, textAlign: 'center', color: mint ? '#fff' : 'var(--gl-forest-900)', whiteSpace: 'pre-line' }}>{label}</span>
    </div>
  );
}
function DevHero() {
  const rows = [['1 Bed Homes', 'Sold Out'], ['2 Bed Homes', 'From £92,498'], ['3 Bed Homes', 'From £114,998'], ['4 Bed Homes', 'From £279,995'], ['Tenure', 'Freehold & Leasehold']];
  return (
    <section style={{ background: 'var(--gl-mist-100)', padding: '64px 0' }}>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'start' }}>
        <div>
          <div style={{ background: 'var(--gl-slate-600)', color: '#fff', fontSize: 9, textAlign: 'center', padding: '4px 20px' }}>Images shown are for illustrative purposes only. Some elements may be AI enhanced. Optional upgrades may be shown and are available at an additional cost.</div>
          <div style={{ background: 'var(--gl-forest-900)', display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: 88 }}><span style={{ fontSize: 19, fontWeight: 600, color: 'var(--gl-mint-500)' }}>Part <span style={{ color: '#fff' }}>Exchange</span> Event</span><span style={{ border: '1.5px solid var(--gl-mint-500)', borderRadius: 8, color: '#fff', fontWeight: 700, padding: '8px 40px' }}>10 October</span></div>
          <div style={{ position: 'relative' }}><img src={P + 'harriers-croft-lake.png'} alt="" style={{ width: '100%', display: 'block', aspectRatio: '2/1', objectFit: 'cover' }} />
            {['chevron-left', 'chevron-right'].map((c, j) => <span key={c} style={{ position: 'absolute', top: '50%', [j ? 'right' : 'left']: 12, marginTop: -13, width: 26, height: 26, borderRadius: '50%', background: 'rgba(0,0,0,.35)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><DI name={c} size={16} /></span>)}
          </div>
          <div style={{ background: 'var(--gl-green-500)', color: '#fff', fontSize: 12, fontWeight: 600, textAlign: 'center', padding: '6px' }}>Why wait any longer? Discover how Part Exchange could help you move sooner.</div>
        </div>
        <div style={{ paddingTop: 0 }}>
          <div style={{ textAlign: 'center', color: 'var(--gl-forest-900)', marginBottom: 18 }}><div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.1 }}>Harriers Croft</div><div style={{ fontSize: 20, fontWeight: 400 }}>Sutterton, Lincolnshire</div><div style={{ fontSize: 11, marginTop: 18 }}>Station Road, Sutterton, PE20 2JX</div></div>
          {rows.map(([a, b], j) => <div key={a} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, padding: '3px 0', borderBottom: '1px solid var(--border-strong)', color: 'var(--gl-forest-900)' }}><span>{a}</span><span style={{ fontWeight: j && j < 4 ? 700 : 400, color: j === 0 ? 'var(--text-subtle)' : j < 4 ? 'var(--gl-green-500)' : 'var(--gl-forest-900)' }}>{b}</span></div>)}
          <div style={{ background: '#fff', marginTop: 24 }}>
            <div style={{ padding: '14px 16px', fontSize: 11, color: 'var(--gl-forest-900)', borderBottom: '1px solid var(--border-default)' }}>Our sales centre and show homes are open 10am until 5pm Thursday to Monday.</div>
            <div style={{ padding: '14px 16px', fontSize: 11, color: 'var(--gl-forest-900)', borderBottom: '1px solid var(--border-default)' }}>Contact sales team <b style={{ color: 'var(--gl-green-500)', marginLeft: 4 }}>01205 331 445</b></div>
            <div style={{ display: 'flex' }}><ActionTile icon="arrow-right" label={'Enquire\nNow'} /><ActionTile icon="calendar" label={'Request an\nAppointment'} /><ActionTile icon="download" label={'Download\nBrochure'} /><ActionTile icon="calculator" label={'Mortgage\nCalculator'} /></div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: 20, fontSize: 11, fontWeight: 700, color: 'var(--gl-green-500)' }}>Explore <span style={{ width: 24, height: 24, background: 'var(--gl-green-500)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2 }}><DI name="arrow-down" size={15} /></span></div>
        </div>
      </div>
    </section>
  );
}
function SchemesBand() {
  return (
    <section style={{ background: '#f6b6b7', padding: '56px 0 80px' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center', color: '#b5135a' }}>
        <div><div style={{ fontSize: 15, fontWeight: 600, marginBottom: 100 }}>Schemes and Offers</div><div style={{ fontSize: 19, lineHeight: 1.15, marginBottom: 48 }}>We could be your guaranteed buyer with Part Exchange, enabling a quick and hassle-free move.</div><a href="#" style={{ color: '#b5135a', fontWeight: 700, fontSize: 18 }}>Find out more</a></div>
        <div style={{ position: 'relative', height: 270 }}><div style={{ position: 'absolute', inset: '-10px -20px', background: 'rgba(255,255,255,.18)', transform: 'rotate(8deg)' }} /><div style={{ position: 'relative', height: '100%', background: 'var(--gl-forest-900) url(' + P + 'kitchen-interior.png) center/cover', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 40px', color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,.4)' }}><div style={{ fontSize: 26, fontWeight: 700 }}>100% Part Exchange</div>{['No delays', 'No estate agency fees', 'No chains'].map((t) => <div key={t} style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 18 }}><DI name="circle-check" size={18} color="var(--gl-mint-500)" />{t}</div>)}</div></div>
      </div>
    </section>
  );
}
function PlotCard({ p }) {
  const [no, name, img, l1, l2, price, band, so] = p;
  return (
    <div style={{ color: 'var(--gl-forest-900)', fontSize: 11 }}>
      <div style={{ position: 'relative' }}><img src={P + img + '.png'} alt="" style={{ width: '100%', aspectRatio: '200/117', objectFit: 'cover', display: 'block' }} />{band && <div style={{ background: so ? 'var(--gl-slate-600)' : '#00664f', color: '#fff', fontSize: 9, fontWeight: 600, textAlign: 'center', padding: '3px 0' }}>{band}</div>}</div>
      <div style={{ margin: '12px 0 10px', fontSize: 13, color: 'var(--gl-green-500)' }}><b>Plot {no}</b> <span style={{ color: '#8fbf8a' }}>– {name}</span></div>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: '1px solid var(--gl-green-500)', borderRadius: 2, padding: '4px 8px', fontSize: 9, color: 'var(--gl-green-500)', cursor: 'pointer' }}><DI name="video" size={12} />View virtual tour</span>
      <div style={{ margin: '12px 0', lineHeight: 1.4 }}>{l1}<br />{l2}</div>
      <b style={{ fontSize: 11 }}>{price}</b>
      {so && <div style={{ fontSize: 7.5, marginTop: 10, lineHeight: 1.3 }}>* Price shown based on a <b>50%</b> share of the full purchase price. T&amp;Cs apply.<br /><br />Eligibility Criteria applies, speak to our Sales Executive for more information</div>}
    </div>
  );
}
function Available() {
  return <section style={{ background: 'var(--gl-mist-100)', padding: '40px 0 80px' }}><div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px' }}><h3 style={{ textAlign: 'center', fontSize: 18, fontWeight: 600, marginBottom: 28 }}>Available homes for sale at Harriers Croft</h3><div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: 20, rowGap: 48 }}>{PLOTS.map((p) => <PlotCard key={p[0]} p={p} />)}</div></div></section>;
}
function SpendTile({ bg, ink, title, body, hover, hoverInk = '#fff', onClick }) {
  const [h, setH] = React.useState(false);
  return (
    <div onClick={onClick} style={{ flex: 1, background: bg, padding: '0 64px', display: 'flex', alignItems: 'center', gap: 48, cursor: 'pointer' }}>
      <div style={{ flex: 1 }}><div style={{ fontSize: 26, fontWeight: 600, color: ink, marginBottom: 28 }}>{title}</div><div style={{ fontSize: 16, lineHeight: 1.5, color: ink }}>{body}</div></div>
      <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ width: 38, height: 38, flex: 'none', background: h ? hover : 'rgba(255,255,255,.22)', color: h ? hoverInk : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, transition: 'background var(--dur-base)' }}><DI name="arrow-right" size={20} /></span>
    </div>
  );
}
function SpendSplit({ onRegister }) {
  return (
    <section style={{ padding: '30px 0 60px' }}><h3 style={{ textAlign: 'center', fontSize: 18, fontWeight: 500, marginBottom: 32 }}>How much could you spend on a new home?</h3>
      <div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, height: 712 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}><SpendTile hover="var(--gl-forest-900)" bg="var(--gl-mint-500)" ink="var(--gl-forest-900)" title="Mortgage calculator" body="Find out how much you could spend on a new home with our clever mortgage calculator." /><SpendTile hover="#fff" hoverInk="var(--gl-forest-900)" bg="var(--gl-forest-900)" ink="#fff" title="Register your interest" body="Sign up and let us know what type of information you'd like to receive." onClick={onRegister} /></div>
        <div style={{ position: 'relative' }}><img src={P + 'living-room.png'} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} /></div>
      </div>
    </section>
  );
}
function CallYourOwn() {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 400 }}>
      <img src={P + 'family-laughing.png'} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ background: 'var(--gl-slate-600)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 60px', textAlign: 'center' }}>
        <div style={{ fontSize: 20, fontWeight: 300, marginBottom: 18 }}>Find somewhere to call <b>your own</b></div>
        <div style={{ fontSize: 10, fontWeight: 700 }}>Visit our sales centre</div><div style={{ fontSize: 10, marginBottom: 28 }}>Station Road, Sutterton, PE20 2JX</div>
        <div style={{ width: '100%', background: 'rgba(255,255,255,.06)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 16px', fontSize: 10, borderBottom: '1px solid rgba(255,255,255,.12)' }}><span>Contact sales team <b style={{ color: 'var(--gl-mint-500)' }}>01205 331 445</b></span><span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>Opening hours <DI name="circle-plus" size={14} /></span></div>
          <div style={{ display: 'flex' }}><ActionTile tone="slate" icon="arrow-right" label={'Enquire\nNow'} /><ActionTile tone="slate" icon="calendar" label={'Request an\nAppointment'} /><ActionTile tone="slate" icon="download" label={'Download\nBrochure'} /><ActionTile tone="slate" icon="share-2" label={'Share\nThis'} /></div>
        </div>
      </div>
    </section>
  );
}
function DevelopmentPage({ onRegister }) {
  return (
    <main>
      <SubNav /><DevHero />
      <section style={{ padding: '64px 0', textAlign: 'center', maxWidth: 820, margin: '0 auto', color: 'var(--gl-forest-900)' }}><h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 16 }}>New homes in Sutterton, Lincolnshire</h3><p style={{ fontSize: 12, fontWeight: 600 }}>Thinking of moving but worried about selling your current home? With our Part Exchange event on 10 October, there's no better time to find out how we could help you move sooner.</p></section>
      <SchemesBand /><Available />
      <section style={{ background: 'var(--gl-mist-100)', padding: '0 0 60px' }}><div style={{ maxWidth: 1240, margin: '0 auto', padding: '0 52px' }}><div style={{ background: '#fff', padding: '22px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><div><div style={{ fontSize: 15, fontWeight: 600, color: 'var(--gl-forest-900)' }}>Widen your search</div><div style={{ fontSize: 10 }}>View other developments in Lincolnshire</div></div><DB size="sm">Nearby developments</DB></div></div></section>
      <section style={{ padding: '40px 52px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, border: '1px dashed var(--border-strong)', maxWidth: 1136, margin: '40px auto' }}>Site plan, community map and transport sections — not recreated (interactive map content).</section>
      <SpendSplit onRegister={onRegister} /><CallYourOwn />
    </main>
  );
}
window.DevelopmentPage = DevelopmentPage;
