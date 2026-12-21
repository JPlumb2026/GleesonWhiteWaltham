const { Button: HB, Tabs: HT, Accordion: HA, Switch: HS, Icon: HI } = window.GleesonHomesDesignSystem_ad0648;
function SearchBar() {
  const [d, setD] = React.useState(30);
  return (
    <section style={{ padding: '48px 0 20px', textAlign: 'center' }}>
      <h2 style={{ fontSize: 26, fontWeight: 500, marginBottom: 28 }}>Find your new home</h2>
      <div style={{ display: 'flex', justifyContent: 'center' }}><HT variant="segment" items={[{ value: 'p', label: 'Postcode', eyebrow: 'Search by' }, { value: 'r', label: 'Region', eyebrow: 'Search by' }, { value: 'd', label: 'Development', eyebrow: 'Search by' }]} /></div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 32, marginTop: 30, textAlign: 'left' }}>
        <label style={{ width: 400, borderBottom: '2px solid var(--gl-mint-500)', paddingBottom: 8 }}><input placeholder="Type Development / Location / Postcode" style={{ border: 'none', outline: 'none', width: '100%', font: 'inherit', fontSize: 15, fontWeight: 500, color: 'var(--gl-forest-900)' }} /></label>
        <div style={{ width: 240, fontSize: 14 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 600, color: 'var(--gl-forest-900)' }}>Distance within: <span style={{ fontWeight: 400, color: 'var(--text-muted)' }}>{d} Miles</span></div><input type="range" min="5" max="100" value={d} onChange={(e) => setD(+e.target.value)} style={{ width: '100%', accentColor: 'var(--gl-green-500)' }} /></div>
        <HB variant="accent" size="sm" onClick={() => setD(30)}>Reset</HB>
        <div style={{ marginLeft: 'auto' }}><HS label="Map / List" defaultChecked /></div>
      </div>
    </section>
  );
}
function Hero({ onGo }) {
  return (
    <section style={{ position: 'relative', height: 370, marginTop: 16, overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: '#fff' }}>
      <img src="../../assets/photos/development-street.png" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,.18)' }} />
      <div style={{ position: 'relative' }}>
        <div style={{ fontSize: 34, fontWeight: 700 }}>Why wait <span style={{ color: 'var(--gl-mint-500)' }}>any longer?</span></div>
        <div style={{ fontSize: 22, marginBottom: 44 }}>Be settled in your new home for Christmas</div>
        <HB variant="brand" size="sm" onClick={onGo}>Show me all developments</HB>
      </div>
    </section>
  );
}
function Intro({ title, children }) {
  return <section style={{ padding: '96px 0', textAlign: 'center', maxWidth: 760, margin: '0 auto' }}><h2 style={{ fontSize: 32, fontWeight: 400, marginBottom: 28 }}>{title}</h2><div style={{ fontSize: 20, lineHeight: 1.6, color: 'var(--gl-forest-900)', fontWeight: 300, display: 'grid', gap: 22 }}>{children}</div></section>;
}
function SchemesSplit() {
  return (
    <section style={{ display: 'flex', alignItems: 'stretch', minHeight: 'max(560px, 35.2vw)' }}>
      <div style={{ flex: 1, position: 'relative' }}>
        <img src="../../assets/photos/kitchen-interior.png" alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', left: 0, right: 0, top: '38.5%', height: '27.5%', background: 'rgba(0,59,48,.72)', display: 'flex', alignItems: 'center', padding: '0 5.2vw' }}><span style={{ color: '#fff', fontSize: 'max(32px, 3.4vw)', fontWeight: 700, letterSpacing: '-.01em', lineHeight: 1, whiteSpace: 'nowrap' }}>Why wait <span style={{ color: 'var(--gl-mint-500)' }}>any longer?</span></span></div>
      </div>
      <div style={{ flex: 1, background: 'var(--gl-forest-900)', color: '#fff', padding: 'max(48px, 5vw) 5.2vw max(48px, 5vw) 5vw' }}>
        <h3 style={{ color: 'var(--gl-mint-500)', fontSize: 28, fontWeight: 500, lineHeight: 1.2, marginBottom: 26 }}>A brand-new home could be closer than you think</h3>
        <p style={{ fontSize: 17, lineHeight: '24px', marginBottom: 24 }}>With great value, energy-efficient features and a range of schemes designed to help make moving easier, there's never been a better time to start your next chapter.</p>
        <p style={{ fontSize: 17, lineHeight: '24px', marginBottom: 48 }}>Whether you're buying your first home, moving up the property ladder or simply looking for a fresh start, we could help you get settled into your new home in time for 2027.</p>
        <HA dark size="lg" items={[{ title: 'No deposit? No problem.', content: <span>We could <a href="#" style={{ color: '#fff' }}>contribute up to 5% towards your deposit</a>, reducing the amount you need to save and helping you get moving sooner.</span> }, { title: 'Part Exchange', content: 'We could buy your current home, so you can move without the hassle of a chain.' }, { title: 'Nothing compares to new', content: 'Energy-efficient features, a 10-year warranty and a home ready for you to make your own.' }]} />
      </div>
    </section>
  );
}
function MediaRow({ dark, img, title, body, cta, reverse }) {
  return (
    <section style={{ background: dark ? 'var(--gl-forest-900)' : '#fff', padding: '96px 0' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto', display: 'flex', flexDirection: reverse ? 'row-reverse' : 'row', alignItems: 'center', gap: 64 }}>
        <img src={img} alt="" style={{ width: 440, aspectRatio: reverse ? '3/2' : '1', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}><h3 style={{ fontSize: 26, fontWeight: 500, color: dark ? 'var(--gl-mint-500)' : 'var(--gl-forest-900)', marginBottom: 22 }}>{title}</h3><p style={{ fontSize: 15, color: dark ? '#fff' : 'var(--gl-forest-900)', marginBottom: 40 }}>{body}</p><HB size="sm" variant={dark ? 'onDark' : 'primary'}>{cta}</HB></div>
      </div>
    </section>
  );
}
function WidenSearch() {
  return <section style={{ padding: '96px 0' }}><div style={{ background: 'var(--gl-forest-900)', padding: '28px 64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><div><div style={{ color: 'var(--gl-mint-500)', fontSize: 26, fontWeight: 500 }}>Widen your search</div><div style={{ color: '#fff', fontSize: 15 }}>Explore our locations</div></div><HB size="sm" variant="onDark">Our locations</HB></div></section>;
}
function HomePage({ onToast }) {
  const wrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
  return (
    <main>
      <div style={wrap}><SearchBar /><Hero onGo={() => onToast('Showing all developments')} /><Intro title="Affordable new build homes for sale across the UK"><p>We build the right homes, in the right places, at the right price - delivering exceptional value without compromising on quality</p></Intro></div>
      <SchemesSplit />
      <MediaRow reverse img="../../assets/photos/kitchen-interior.png" title="Move sooner with Gleeson" body="Find your new home sooner with Gleeson. Explore a selection of homes at the final stages of build, helping you take the next step towards homeownership without the wait." cta="Explore our homes" />
      <MediaRow dark img="../../assets/photos/customer-laptop.png" title="Their journey, in their words" body="Read our customers' home buying stories to hear more about their experiences and why they chose a Gleeson home." cta="Read our customers' stories here" />
      <div style={wrap}><WidenSearch /></div>
    </main>
  );
}
window.HomePage = HomePage;
