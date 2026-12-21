const { MediaSplit: SMS, Button: SB, Icon: SI } = window.GleesonHomesDesignSystem_ad0648;
const sWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
const sP = (t) => <p style={{ margin: 0 }}>{t}</p>;
const S_AROUND = [['school','Local services','The primary school, GP surgery, village shop and village hall are all close by.'],['house','Existing homes','Existing homes on Station Road and Rectory Lane form the eastern edge of the site.'],['car','Road network','The A16 and A17 lie a short distance away, connecting Sutterton to Boston, Spalding and beyond.'],['bus','Public transport','Bus stops on Station Road give regular services to Boston and Spalding.']];
function ConsultAround() {
  return (
    <section style={{ padding: '88px 0' }}>
      <div style={sWrap}>
        <h2 style={{ fontSize: 28, fontWeight: 500, marginBottom: 14 }}>A sustainable location</h2><p style={{ fontSize: 16, color: 'var(--gl-forest-900)', maxWidth: 760, margin: '0 0 32px', textWrap: 'pretty' }}>The site is within easy reach of local services, public transport and the road network, making it a logical place for new homes that support village shops and services.</p>
        <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 760 ? '1fr' : window.innerWidth < 1100 ? 'repeat(2,minmax(0,1fr))' : 'repeat(3,minmax(0,1fr))', gap: 2, background: 'var(--gl-mist-100)' }}>{S_AROUND.map(([i, t, b]) => <div key={t} style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '28px 28px 32px', display: 'grid', gap: 12, alignContent: 'start' }}><span style={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><SI name={i} size={22} color="var(--gl-green-500)" /></span><div style={{ fontSize: 18, fontWeight: 700, color: 'var(--gl-forest-900)' }}>{t}</div><div style={{ fontSize: 15, lineHeight: 1.55, color: 'var(--gl-forest-900)' }}>{b}</div></div>)}</div>
      </div>
    </section>
  );
}
function ConsultPlanning() {
  const fig = [['[XXX] homes per year', 'Council housing requirement under the national method', 'Introduced December 2024'], ['[X.X] years', 'Current housing land supply', 'Five years required']];
  return (
    <section style={{ background: 'var(--gl-forest-900)', padding: '88px 0', color: '#fff' }}>
      <div style={{ ...sWrap, display: 'grid', gridTemplateColumns: window.innerWidth < 1000 ? '1fr' : 'minmax(0,1.6fr) minmax(0,1fr)', gap: 48, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 18, fontSize: 16, lineHeight: 1.65 }}>
          <h2 style={{ fontSize: 28, fontWeight: 500, color: 'var(--gl-mint-500)', margin: 0 }}>Planning context</h2>
          {sP('All councils in England are expected to allocate enough land to meet the housing needs of their residents. In December 2024, the Government introduced a new method for calculating how many homes each council needs to plan for.')}
          {sP('[Council name] cannot currently demonstrate a five-year supply of housing land, which is why we are bringing forward proposals for high-quality new homes in Sutterton.')}
          {sP('The site is [allocated / proposed for allocation] in the [Local Plan name] under [Policy ref]. Sutterton is identified as a [settlement tier] in the settlement hierarchy, making it a suitable location for growth.')}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12, marginTop: 8 }}>{fig.map(([v, l, n]) => <div key={v} style={{ background: 'rgba(255,255,255,.08)', padding: '22px 24px' }}><div style={{ fontSize: 26, fontWeight: 700 }}>{v}</div><div style={{ fontSize: 14, fontWeight: 600, marginTop: 6 }}>{l}</div><div style={{ fontSize: 13, color: 'var(--gl-mint-500)', marginTop: 2 }}>{n}</div></div>)}</div>
        </div>
        <a href="#" style={{ background: 'rgba(255,255,255,.08)', padding: '28px 28px 30px', color: '#fff', textDecoration: 'none', display: 'grid', gap: 10 }}>
          <span style={{ width: 40, height: 40, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--gl-forest-900)' }}><SI name="file-text" size={20} /></span>
          <span style={{ fontSize: 18, fontWeight: 700 }}>[Local Plan name]</span>
          <span style={{ fontSize: 14 }}>[Stage, e.g. Regulation 19 Proposed Submission]</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, fontWeight: 600, color: 'var(--gl-mint-500)', marginTop: 4 }}>View on the council's website<SI name="external-link" size={14} /></span>
        </a>
      </div>
    </section>
  );
}
function ConsultSiteCta() {
  return <section style={{ padding: '72px 0 88px' }}><div style={{ ...sWrap, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}><span style={{ fontSize: 20, fontWeight: 600, color: 'var(--gl-forest-900)' }}>Want to see what we're proposing?</span><SB onClick={() => { location.href = 'our-proposals.html'; }}>View our proposals</SB></div></section>;
}
Object.assign(window, { ConsultAround, ConsultPlanning, ConsultSiteCta });
