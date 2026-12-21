const { Accordion: FA, Icon: FI } = window.GleesonHomesDesignSystem_ad0648;
const fWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
function ConsultFeedback({ inPage }) {
  return (
    <section id="say" style={{ background: 'var(--gl-mist-100)', padding: '88px 0' }}>
      <div style={{ ...fWrap, display: 'grid', gridTemplateColumns: window.innerWidth < 900 ? '1fr' : 'minmax(0,1fr) minmax(0,1.4fr)', gap: 64, alignItems: 'start' }}>
        <div>{!inPage && <h3 style={{ fontSize: 28, fontWeight: 600, marginBottom: 18 }}>Have your say</h3>}<p style={{ fontSize: 16, color: 'var(--gl-forest-900)', marginBottom: 18 }}>It takes about five minutes. You can also send feedback by post or email — details below.</p>{!inPage && <p style={{ fontSize: 14, color: 'var(--text-muted)' }}>Consultation closes 10 November 2026.</p>}</div>
        <div data-iframe-slot="feedback-form" style={{ background: '#fff', border: '1px solid var(--gl-stone-200)', minHeight: 480, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, padding: 40, textAlign: 'center' }}>
          <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--gl-forest-900)' }}>Feedback form</div>
          <div style={{ fontSize: 16, color: 'var(--text-muted)' }}>Feedback form coming soon</div>
        </div>
      </div>
    </section>
  );
}
function ConsultFaqs({ inPage }) {
  return (
    <section id="faqs" style={{ padding: '96px 0' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '0 52px' }}>
        {!inPage && <h3 style={{ fontSize: 28, fontWeight: 500, marginBottom: 28, textAlign: 'center' }}>Frequently asked questions</h3>}
        <FA size="lg" items={[{ title: 'Has planning permission been granted?', content: 'No. We are consulting before submitting a planning application. The council will then run its own statutory consultation.' }, { title: 'How will my feedback be used?', content: 'Every response is read and summarised in a Statement of Community Involvement submitted with the application.' }, { title: 'What about local schools and doctors?', content: 'We will agree contributions towards local infrastructure with the council through a Section 106 agreement.' }, { title: 'When would building start?', content: 'If permission is granted, we would expect work to start in 2028.' }]} />
      </div>
    </section>
  );
}
function ConsultDocs() {
  const d = [['Exhibition boards', '4.2MB'], ['Proposed site layout', '2.8MB'], ['Feedback form (printable)', '0.3MB']];
  return (
    <section style={{ padding: '0 0 96px' }}>
      <div style={fWrap}><div style={{ background: 'var(--gl-forest-900)', padding: '32px 48px', display: 'grid', gridTemplateColumns: window.innerWidth < 1100 ? '1fr' : '1fr 2fr', gap: 32, alignItems: 'center' }}>
        <div><div style={{ color: 'var(--gl-mint-500)', fontSize: 24, fontWeight: 500 }}>Consultation documents</div><div style={{ color: '#fff', fontSize: 14 }}>Download and read at your own pace</div></div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>{d.map(([t, s]) => <a key={t} href="#" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,.08)', padding: '14px 16px', color: '#fff', textDecoration: 'none', fontSize: 14 }}><span style={{ width: 28, height: 28, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2 }}><FI name="download" size={16} /></span><span style={{ flex: 1 }}>{t}<br /><span style={{ fontSize: 12, opacity: .7 }}>PDF · {s}</span></span></a>)}</div>
      </div></div>
    </section>
  );
}
const F_COLS = [['The consultation', [['Home', 'index.html'], ['The site', 'the-site.html'], ['Our proposals', 'our-proposals.html'], ['FAQs', 'faqs.html']]], ['Get involved', [['Have your say', 'have-your-say.html'], ['Contact', 'contact.html']]], ['Information', [['Privacy notice', '#'], ['Accessibility', '#'], ['Cookie policy', '#'], ['gleesonhomes.co.uk', 'https://www.gleesonhomes.co.uk']]]];
function FArrow({ hover }) {
  const [h, setH] = React.useState(false);
  return <span onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)} style={{ width: 38, height: 38, flex: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, background: h ? hover : 'rgba(255,255,255,.22)', color: '#fff', transition: 'background var(--dur-base)' }}><FI name="arrow-right" size={20} /></span>;
}
function ConsultFooter({ hideContact }) {
  const c = [['mail', 'sutterton@consultation.example'], ['phone', '0800 000 0000'], ['send', 'Freepost DEVCOMMS']];
  const pad = 'clamp(32px,4vw,56px) clamp(24px,2.6vw,32px)';
  return (
    <footer style={{ ...fWrap, paddingBottom: 24 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', minHeight: 440 }}>
        <div style={{ flex: '2 1 560px', background: 'var(--gl-forest-900)', color: '#fff', padding: 'clamp(40px,4.5vw,64px) clamp(28px,4.5vw,64px)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 24, alignContent: 'start' }}>
          {F_COLS.map(([h, l]) => <div key={h}><div style={{ fontSize: 17, fontWeight: 600, marginBottom: 18 }}>{h}</div>{l.map(([x, u]) => <a key={x} href={u} style={{ display: 'block', color: '#fff', textDecoration: 'none', fontSize: 15, lineHeight: '28px' }}>{x}</a>)}</div>)}
        </div>
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column' }}>
          <a href="have-your-say.html" style={{ flex: 1, background: 'var(--gl-mint-500)', padding: pad, display: 'flex', alignItems: 'center', gap: 24, textDecoration: 'none' }}>
            <span style={{ flex: 1 }}><span style={{ display: 'block', fontSize: 26, fontWeight: 600, color: 'var(--gl-forest-900)', marginBottom: 14 }}>Have your say</span><span style={{ fontSize: 16, color: 'var(--gl-forest-700)', lineHeight: 1.5 }}>Tell us what you think about the proposals. Consultation closes 10 November 2026.</span></span>
            <FArrow hover="var(--gl-forest-900)" />
          </a>
          {hideContact ? <div style={{ flex: 1, background: 'var(--gl-slate-600)', color: '#fff', padding: pad, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}><div style={{ fontSize: 26, fontWeight: 600, marginBottom: 14 }}>Need this in another format?</div><div style={{ fontSize: 16, lineHeight: 1.5 }}>We can provide large print, translated or paper copies of all materials.</div></div> :
          <div style={{ flex: 1, background: 'var(--gl-slate-600)', color: '#fff', padding: pad, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 600, marginBottom: 16 }}>Contact us</div>
            <div style={{ display: 'grid', gap: 10 }}>{c.map(([i, v]) => <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15 }}><FI name={i} size={16} color="var(--gl-mint-500)" /><span style={{ overflowWrap: 'anywhere' }}>{v}</span></div>)}</div>
            <div style={{ fontSize: 13, marginTop: 16 }}>Large print, translated and paper copies available on request.</div>
          </div>}
        </div>
      </div>
      <div style={{ fontSize: 11, color: 'var(--gl-forest-900)', paddingTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}><div>© 2026 All rights Reserved. Design by <a href="https://www.devcomms.co.uk/" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'underline' }}>DevComms</a>.</div><div>Consultation managed on behalf of Gleeson by <a href="https://www.devcomms.co.uk/" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'underline' }}>DevComms</a>.</div></div>
    </footer>
  );
}
Object.assign(window, { ConsultFeedback, ConsultFaqs, ConsultDocs, ConsultFooter });
