const { Button: CB, Accordion: CA, Icon: CI } = window.GleesonHomesDesignSystem_ad0648;
const PLEDGES = ['1-affordable', '2-infrastructure', '3-sustainable', '4-communicate', '5-employment', '6-community'];
function Split({ img, reverse, children }) {
  return <section style={{ display: 'flex', flexDirection: reverse ? 'row-reverse' : 'row', minHeight: 480 }}><div style={{ flex: 1, padding: '72px 72px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 18 }}>{children}</div><img src={img} alt="" style={{ flex: 1, width: '50%', objectFit: 'cover' }} /></section>;
}
const h3c = { fontSize: 22, fontWeight: 600 };
const pc = { fontSize: 14, color: 'var(--gl-forest-900)' };
function CommunityPage() {
  return (
    <main>
      <div style={{ background: 'var(--gl-mint-500)', padding: '6px 52px', fontSize: 12, color: 'var(--gl-forest-900)' }}>Home &gt; Community engagement</div>
      <img src="../../assets/photos/development-street.png" alt="" style={{ width: '100%', height: 400, objectFit: 'cover', display: 'block' }} />
      <section style={{ padding: '72px 0', textAlign: 'center', maxWidth: 560, margin: '0 auto', display: 'grid', gap: 20 }}>
        <h2 style={{ fontSize: 26, fontWeight: 400 }}>Our commitment to your community</h2>
        {['We don\'t just build homes, we build communities.', 'We\'re proud to support local people, invest in local areas, and create places where everyone feels they belong.'].map((t) => <p key={t} style={{ fontSize: 17, fontWeight: 300, color: 'var(--gl-forest-900)' }}>{t}</p>)}
      </section>
      <section style={{ background: 'var(--gl-mist-100)', padding: '64px 52px', textAlign: 'center' }}>
        <h3 style={{ ...h3c, fontSize: 20, marginBottom: 16 }}>Community pledge</h3>
        <p style={{ ...pc, maxWidth: 600, margin: '0 auto 40px' }}>Alongside building sustainable developments where communities can thrive, we are committed to supporting the surrounding areas near our new build developments through our six-point community pledge.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12, textAlign: 'left' }}>{PLEDGES.map((p) => <div key={p} style={{ background: '#fff', border: '1px solid var(--gl-stone-200)' }}><img src={'../../assets/pledges/pledge-' + p + '.webp'} alt="" style={{ width: '100%', display: 'block' }} /></div>)}</div>
      </section>
      <Split img="../../assets/photos/family-kitchen.png"><h3 style={h3c}>Make homeownership affordable</h3><p style={pc}>We are committed to making homeownership affordable and accessible to everyone, and we're proud to say that a proportion of homes on our new build developments are affordable to a couple both earning the National Living Wage*.</p><div><CB size="sm">Read our customers' stories here</CB></div><CA items={[{ title: 'References', content: '*MJ Gleeson Annual Report for the year ended June 2024' }]} /></Split>
      <Split reverse img="../../assets/photos/ecologist-meadow.webp"><h3 style={h3c}>Investment in local infrastructure</h3><p style={pc}>Our collaboration with local authorities enables us to deliver significant infrastructure improvements through Section 106 agreements.</p><h3 style={h3c}>Building sustainably and responsibly</h3><p style={pc}>We recognise the importance of maintaining green, outdoor spaces for you and your families to enjoy, ensuring our developments positively impact the environment.</p></Split>
      <Split img="../../assets/photos/site-manager.webp"><h3 style={h3c}>Supporting local employment and skills</h3><p style={pc}>We also offer both site and office-based apprenticeships in construction, with further training opportunities available.</p><div><CB size="sm">Careers at Gleeson</CB></div></Split>
    </main>
  );
}
window.CommunityPage = CommunityPage;
