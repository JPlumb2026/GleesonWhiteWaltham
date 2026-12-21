const { Toast: AT } = window.GleesonHomesDesignSystem_ad0648;
const CONSULT_PAGES = {
  home: () => <><ConsultHero /><ConsultWelcome /><ConsultAbout /><ConsultAboutGleeson /></>,
  site: () => <><ConsultPageHeader title="The site" lede="Where the site is, what's around it and the planning background to our proposals." /><ConsultSite /><ConsultAround /><ConsultPlanning /><ConsultSiteCta /></>,
  proposals: () => <><ConsultPageHeader title="Our proposals" lede="We want to create a high-quality, energy-efficient neighbourhood that meets local housing needs and sits naturally within the landscape and the village of Sutterton. Nothing has been decided yet, and your feedback will help shape the final plans." /><ConsultMasterplanMap /><ConsultInclude /><ConsultThemes /></>,
  contact: () => <><ConsultPageHeader title="Contact" lede="Questions about the proposals or the consultation? Get in touch with our team." /><ConsultContact /></>,
  say: (p) => <><ConsultPageHeader title="Have your say" lede="Consultation closes 10 November 2026." /><ConsultFeedback inPage /></>,
  faqs: () => <><ConsultPageHeader title="Frequently asked questions" /><ConsultFaqs inPage /></>,
};
function ConsultApp() {
  const page = window.CONSULT_PAGE || 'home';
  const [toast, setToast] = React.useState(null);
  const Body = CONSULT_PAGES[page];
  return (<div>
    <ConsultHeader active={page} />
    <main data-screen-label={page}><Body onSubmit={() => { setToast('Feedback submitted'); setTimeout(() => setToast(null), 2600); }} /></main>
    <ConsultFooter hideContact={page === 'contact'} />
    {toast && <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 2000 }}><AT title={toast} onClose={() => setToast(null)} /></div>}
  </div>);
}
ReactDOM.createRoot(document.getElementById('root')).render(<ConsultApp />);
