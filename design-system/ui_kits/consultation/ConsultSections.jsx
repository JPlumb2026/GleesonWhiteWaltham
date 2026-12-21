const { Button: KB, Icon: KI, Accordion: KA, Input: KIn, Radio: KR, Checkbox: KC, Badge: KBd } = window.GleesonHomesDesignSystem_ad0648;
const KP = '../../assets/';
const kWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
const kNav = [['home', 'Home'], ['site', 'The site'], ['proposals', 'Our proposals'], ['faqs', 'FAQs'], ['contact', 'Contact'], ['say', 'Have your say']];
const kHref = { home: 'index.html', site: 'the-site.html', proposals: 'our-proposals.html', faqs: 'faqs.html', contact: 'contact.html', say: 'have-your-say.html' };
function ConsultHeader({ active }) {
  return (
    <header style={{ background: 'var(--gl-forest-900)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ ...kWrap, height: 62, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href={kHref.home} style={{ display: 'flex', alignItems: 'center', gap: 16, textDecoration: 'none' }}><img src={KP + 'logo-white.svg'} alt="Gleeson" style={{ height: 22 }} /><span style={{ width: 1, height: 22, background: 'rgba(255,255,255,.3)' }} /><span style={{ color: 'var(--gl-mint-500)', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap' }}>Public consultation</span></a>
        <nav style={{ display: 'flex', gap: 'clamp(10px, 1.6vw, 22px)', alignItems: 'center' }}>{kNav.map(([k, l]) => k === 'say' ? <KB key={k} size="sm" variant="brand" onClick={() => { location.href = kHref.say; }}>{l}</KB> : <a key={k} href={kHref[k]} aria-current={active === k ? 'page' : undefined} style={{ color: active === k ? 'var(--gl-mint-500)' : '#fff', textDecoration: 'none', fontSize: 'clamp(12px, 1.1vw, 14px)', fontWeight: active === k ? 700 : 500, whiteSpace: 'nowrap', padding: '20px 0', borderBottom: '3px solid ' + (active === k ? 'var(--gl-mint-500)' : 'transparent') }}>{l}</a>)}</nav>
      </div>
      <div style={{ background: 'var(--gl-mint-500)' }}><div style={{ ...kWrap, height: 28, display: 'flex', alignItems: 'center', fontSize: 12, color: 'var(--gl-forest-900)', gap: 8 }}><KI name="map-pin" size={13} />Land off Station Road, Sutterton, PE20</div></div>
    </header>
  );
}
function ConsultPageHeader({ title, lede }) {
  return (
    <section style={{ background: 'var(--gl-forest-900)', padding: '64px 0 72px' }}>
      <div style={kWrap}>
        <a href={kHref.home} style={{ color: 'var(--gl-mint-500)', fontSize: 13, fontWeight: 600, textDecoration: 'none' }}>Consultation home</a>
        <h1 style={{ color: '#fff', fontSize: 'max(30px, 3vw)', fontWeight: 700, lineHeight: 1.1, marginTop: 14 }}>{title}</h1>
        {lede && <p style={{ color: '#fff', fontSize: 18, fontWeight: 300, marginTop: 14, maxWidth: 720, textWrap: 'pretty' }}>{lede}</p>}
      </div>
    </section>
  );
}
function ConsultExplore() {
  const p = [['about', 'About the proposals', 'Homes, open space, access and documents'], ['pledge', 'Our pledge', 'Six commitments to every community'], ['timeline', 'Timeline', 'Where we are in the process'], ['events', 'Events', 'Exhibitions and online sessions'], ['faqs', 'FAQs', 'Answers to common questions'], ['say', 'Have your say', 'Five-minute feedback form']];
  return (
    <section style={{ ...kWrap, paddingBottom: 96 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 2, background: 'var(--gl-mist-100)' }}>{p.map(([k, t, b]) => <a key={k} href={kHref[k]} style={{ background: k === 'say' ? 'var(--gl-mint-500)' : '#fff', padding: '28px 24px', borderTop: '3px solid var(--gl-green-500)', textDecoration: 'none', color: 'var(--gl-forest-900)', display: 'flex', alignItems: 'center', gap: 16 }}><span style={{ flex: 1 }}><span style={{ display: 'block', fontSize: 18, fontWeight: 700, marginBottom: 6 }}>{t}</span><span style={{ fontSize: 14 }}>{b}</span></span><KI name="arrow-right" size={20} /></a>)}</div>
    </section>
  );
}
function ConsultHero() {
  return (
    <section style={{ position: 'relative', height: 520, overflow: 'hidden' }}>
      <img src={KP + 'photos/football-team.png'} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: '30%', background: 'rgba(0,59,48,.75)', padding: '36px 0' }}>
        <div style={kWrap}>
          <KBd tone="brand" style={{ marginBottom: 16 }}>Consultation open until 10 November 2026</KBd>
          <h1 style={{ color: '#fff', fontSize: 'max(32px, 3.4vw)', fontWeight: 700, lineHeight: 1.1 }}>Land off Station Road, <span style={{ color: 'var(--gl-mint-500)' }}>Sutterton</span></h1>
          <p style={{ color: '#fff', fontSize: 18, marginTop: 12, maxWidth: 640 }}>New homes for local people, shaped by the community.</p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24 }}><KB variant="brand" onClick={() => { location.href = kHref.say; }}>Have your say</KB><KB variant="onDark" onClick={() => { location.href = kHref.proposals; }}>View the proposals</KB></div>
        </div>
      </div>
    </section>
  );
}
function ConsultIntro() {
  return <section id="about" style={{ padding: '96px 0 64px', textAlign: 'center', maxWidth: 760, margin: '0 auto', display: 'grid', gap: 22 }}><h2 style={{ fontSize: 32, fontWeight: 400 }}>Welcome</h2><p style={{ fontSize: 19, fontWeight: 300, color: 'var(--gl-forest-900)' }}>Gleeson is consulting on plans for new homes on land off Station Road. Nothing has been decided yet — your feedback will help shape the layout, open spaces and community benefits before we submit our application to the local council.</p></section>;
}
function ConsultFacts({ top }) {
  const f = [['Homes', 'Around 120 two, three and four-bedroom homes'], ['Affordable housing', 'A mix of shared ownership and affordable rent'], ['Open space', 'Public green space, play area and new footpaths'], ['Access', 'A new vehicle entrance from Station Road']];
  return (
    <section style={{ ...kWrap, paddingTop: top || 0, paddingBottom: 96 }}>
      <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 1000 ? 'repeat(2,minmax(0,1fr))' : 'repeat(4,minmax(0,1fr))', gap: 2, background: 'var(--gl-mist-100)' }}>{f.map(([t, b]) => <div key={t} style={{ background: '#fff', padding: '28px 24px', borderTop: '3px solid var(--gl-green-500)' }}><div style={{ fontSize: 18, fontWeight: 700, color: 'var(--gl-forest-900)', marginBottom: 8 }}>{t}</div><div style={{ fontSize: 14, color: 'var(--gl-forest-900)' }}>{b}</div></div>)}</div>
    </section>
  );
}
const K_PLEDGE = [['1-affordable', 'Make homeownership affordable'], ['2-infrastructure', 'Invest in local infrastructure'], ['3-sustainable', 'Build sustainably and responsibly'], ['4-communicate', 'Communicate openly'], ['5-employment', 'Support local employment and skills'], ['6-community', 'Enhance the community']];
function ConsultPledge({ inPage }) {
  return (
    <section id="pledge" style={{ background: 'var(--gl-mist-100)', padding: '72px 0' }}>
      <div style={{ ...kWrap, textAlign: 'center' }}>
        {!inPage && <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 12 }}>Our community pledge</h3>}
        <p style={{ fontSize: 15, color: 'var(--gl-forest-900)', maxWidth: 640, margin: '0 auto 40px' }}>{inPage ? 'Tell us which matter most to you when you have your say.' : 'Six commitments we make to every community we build in. Tell us which matter most to you here.'}</p>
        <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 1000 ? 'repeat(3,minmax(0,1fr))' : 'repeat(6,minmax(0,1fr))', gap: 12 }}>{K_PLEDGE.map(([n, t]) => <div key={n} style={{ background: '#fff', border: '1px solid var(--gl-stone-200)', padding: '24px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}><img src={KP + 'pledges/icons/pledge-icon-' + n + '.png'} alt="" style={{ width: 88, height: 88 }} /><div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gl-forest-900)', lineHeight: 1.3 }}>{t}</div></div>)}</div>
      </div>
    </section>
  );
}
function ConsultTimeline({ inPage }) {
  const s = [['Spring 2026', 'Early engagement', 'Meetings with the parish council and local groups.', 'done'], ['Autumn 2026', 'Public consultation', 'Exhibitions, online feedback and drop-in sessions.', 'now'], ['Winter 2026', 'Review feedback', 'We consider every comment and refine the plans.'], ['Early 2027', 'Planning application', 'Submitted to the council, who run their own consultation.']];
  return (
    <section id="timeline" style={{ background: inPage ? '#fff' : 'var(--gl-forest-900)', padding: '88px 0' }}>
      <div style={kWrap}>
        {!inPage && <h3 style={{ color: 'var(--gl-mint-500)', fontSize: 28, fontWeight: 500, marginBottom: 48 }}>Where we are in the process</h3>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>{s.map(([d, t, b, st]) => (
          <div key={t} style={{ borderTop: '3px solid ' + (st === 'now' ? 'var(--gl-green-500)' : st === 'done' ? 'var(--gl-mint-500)' : inPage ? 'var(--gl-stone-200)' : 'rgba(255,255,255,.25)'), paddingTop: 20, color: inPage ? 'var(--gl-forest-900)' : '#fff' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: inPage ? 'var(--gl-green-600, var(--gl-forest-900))' : 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', gap: 8 }}>{d}{st === 'now' && <KBd tone="brand">We are here</KBd>}</div>
            <div style={{ fontSize: 20, fontWeight: 700, margin: '10px 0 8px' }}>{t}</div><div style={{ fontSize: 14, lineHeight: 1.55 }}>{b}</div>
          </div>))}</div>
      </div>
    </section>
  );
}
function ConsultEvents() {
  const e = [['Thu 15 Oct', '3pm – 7pm', 'Sutterton Village Hall', 'Drop-in exhibition'], ['Sat 17 Oct', '10am – 1pm', 'Sutterton Village Hall', 'Drop-in exhibition'], ['Wed 21 Oct', '6pm – 7pm', 'Online', 'Live webinar and Q&A']];
  return (
    <section id="events" style={{ padding: '96px 0' }}>
      <div style={{ ...kWrap, display: 'grid', gridTemplateColumns: 'minmax(0,1.3fr) minmax(0,1fr)', gap: 48, alignItems: 'center' }}>
        <div><h3 style={{ fontSize: 28, fontWeight: 500, marginBottom: 18 }}>Come and talk to us</h3><p style={{ fontSize: 16, color: 'var(--gl-forest-900)', marginBottom: 28 }}>Our team will be on hand to walk you through the plans and answer your questions. No need to book — just drop in.</p>
          <div style={{ borderTop: '1px solid var(--border-divider)' }}>{e.map(([d, t, p, k]) => <div key={d} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', padding: '16px 0', borderBottom: '1px solid var(--border-divider)' }}><div style={{ width: 72, height: 64, background: 'var(--gl-forest-900)', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flex: 'none', fontWeight: 700, fontSize: 13, lineHeight: 1.2, textAlign: 'center' }}>{d.split(' ').slice(0, 1)}<span style={{ fontSize: 20 }}>{d.split(' ')[1]}</span>{d.split(' ')[2]}</div><div style={{ flex: 1, minWidth: 0 }}><div style={{ fontWeight: 700, color: 'var(--gl-forest-900)' }}>{k}</div><div style={{ fontSize: 14, color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', columnGap: 14, rowGap: 2 }}><span style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><KI name="clock" size={14} />{t}</span><span style={{ display: 'flex', alignItems: 'center', gap: 4, whiteSpace: 'nowrap' }}><KI name={p === 'Online' ? 'monitor' : 'map-pin'} size={14} />{p}</span></div></div><KB size="sm" variant="secondary">Add to calendar</KB></div>)}</div>
        </div>
        <img src={KP + 'photos/site-manager.webp'} alt="" style={{ width: '100%', aspectRatio: '1', objectFit: 'cover' }} />
      </div>
    </section>
  );
}
Object.assign(window, { kHref, ConsultPageHeader, ConsultExplore, ConsultHeader, ConsultHero, ConsultIntro, ConsultFacts, ConsultPledge, ConsultTimeline, ConsultEvents });
