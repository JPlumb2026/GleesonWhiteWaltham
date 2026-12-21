const { MediaSplit: HMS, Button: HB, Icon: HI } = window.GleesonHomesDesignSystem_ad0648;
const hWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
const go = (u) => () => { location.href = u; };
function ConsultWelcome() {
  return <section style={{ background: 'var(--gl-mist-100)', padding: '64px 0' }}><div style={{ ...hWrap, maxWidth: 960, textAlign: 'center' }}><h2 style={{ fontSize: 'clamp(22px,2.2vw,28px)', fontWeight: 500, lineHeight: 1.4, color: 'var(--gl-forest-900)', textWrap: 'balance' }}>Welcome, and thank you for visiting our consultation website. Please explore the site to find out more about our proposals for new homes in Sutterton and tell us what you think.</h2></div></section>;
}
function ConsultAbout() {
  return (
    <section style={{ padding: '88px 0' }}>
      <div style={{ ...hWrap, display: 'grid', gridTemplateColumns: window.innerWidth < 960 ? '1fr' : 'minmax(0,1.5fr) minmax(0,1fr)', gap: 48, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 18, fontSize: 16, lineHeight: 1.65, color: 'var(--gl-forest-900)' }}>
          <h2 style={{ fontSize: 28, fontWeight: 500, margin: 0 }}>About this consultation</h2>
          <p style={{ margin: 0 }}>We want to hear from the Sutterton community to help us understand local priorities as we shape our plans for Land off Station Road.</p>
          <p style={{ margin: 0 }}>Gleeson is preparing an outline planning application for around 120 new homes, including 30% affordable housing, public open space, play areas and new walking and cycling routes linking the site to the village.</p>
          <p style={{ margin: 0 }}>Nothing has been decided yet. Your feedback will help shape the final proposals before we submit our application to the council.</p>
          <div style={{ marginTop: 6 }}><HB onClick={go('our-proposals.html')}>View our proposals</HB></div>
        </div>
        <aside style={{ background: 'var(--gl-forest-900)', color: '#fff', padding: '36px 36px 40px', display: 'grid', gap: 16 }}>
          <h3 style={{ fontSize: 24, fontWeight: 600, color: 'var(--gl-mint-500)', margin: 0 }}>Have your say</h3>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6 }}>Feedback from the local community is important at this stage. Please look through our proposals and share your views by <strong>10 November 2026</strong>.</p>
          <div><HB variant="brand" onClick={go('have-your-say.html')}>Have your say</HB></div>
        </aside>
      </div>
    </section>
  );
}
function ConsultExhibition() {
  const d = [['calendar', 'Date', 'Thursday 15 October 2026'], ['clock', 'Time', '3pm – 7pm'], ['map-pin', 'Venue', 'Sutterton Village Hall, Station Road, PE20']];
  return (
    <section style={{ background: 'var(--gl-mist-100)', padding: '80px 0' }}>
      <div style={hWrap}>
        <h2 style={{ fontSize: 28, fontWeight: 500, marginBottom: 14 }}>Public exhibition</h2>
        <p style={{ fontSize: 16, color: 'var(--gl-forest-900)', maxWidth: 720, margin: '0 0 32px', textWrap: 'pretty' }}>Come along to view the proposals and speak to the project team in person. There's no need to book. Just drop in at any time.</p>
        <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 900 ? '1fr' : 'repeat(3,minmax(0,1fr))', gap: 2, background: 'var(--gl-mist-100)' }}>{d.map(([i, l, v]) => <div key={l} style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '24px 28px', display: 'flex', gap: 16, alignItems: 'flex-start' }}><span style={{ width: 40, height: 40, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><HI name={i} size={20} /></span><div><div style={{ fontWeight: 700, color: 'var(--gl-forest-900)', fontSize: 14 }}>{l}</div><div style={{ fontSize: 17, color: 'var(--gl-forest-900)', marginTop: 2 }}>{v}</div></div></div>)}</div>
      </div>
    </section>
  );
}
const H_PLEDGE = [['1-affordable', 'Make homeownership affordable'], ['2-infrastructure', 'Invest in local infrastructure'], ['3-sustainable', 'Build sustainably and responsibly'], ['4-communicate', 'Communicate openly'], ['5-employment', 'Support local employment and skills'], ['6-community', 'Enhance the community']];
function ConsultAboutGleeson() {
  const p = { margin: 0 };
  return (
    <HMS image="../../assets/photos/family-laughing.png" imageAlt="A family at home" title="About Gleeson">
      <p style={p}>Gleeson builds high-quality, affordable new homes for first-time buyers and local families, helping people on modest incomes own a home of their own.</p>
      <p style={p}>We're proud to be rated a 5-star housebuilder for customer satisfaction by the Home Builders Federation. Our homes are energy-efficient as standard, helping homeowners save on their bills.</p>
      <p style={{ ...p, fontWeight: 700 }}>Our community pledge</p>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(190px,1fr))', gap: '12px 20px' }}>{H_PLEDGE.map(([n, t]) => <li key={n} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, fontWeight: 600 }}><img src={'../../assets/pledges/icons/pledge-icon-' + n + '.png'} alt="" style={{ width: 40, height: 40, flex: 'none' }} />{t}</li>)}</ul>
      <a href="https://www.gleesonhomes.co.uk" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--text-link)', fontWeight: 600, textDecoration: 'none', marginTop: 4 }}>Visit gleesonhomes.co.uk<HI name="arrow-right" size={16} /></a>
    </HMS>
  );
}
Object.assign(window, { ConsultWelcome, ConsultAbout, ConsultExhibition, ConsultAboutGleeson });
