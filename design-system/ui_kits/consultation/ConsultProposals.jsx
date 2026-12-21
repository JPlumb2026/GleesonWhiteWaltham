const { MediaSplit: PMS, StatCircle: PSC, Button: PBt, Icon: PIc } = window.GleesonHomesDesignSystem_ad0648;
const prWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
const PR_INCLUDE = [['house', 'Around 120 new homes'], ['key-round', '30% affordable housing, including shared ownership and affordable rent'], ['layout-grid', 'A mix of two, three and four-bedroom homes to suit first-time buyers and families'], ['trees', 'Public open space for new and existing residents'], ['puzzle', 'A Local Area for Play (LAP) and a Local Equipped Area for Play (LEAP)'], ['sprout', 'A Biodiversity Net Gain of at least 10%'], ['footprints', 'New walking and cycling routes linking to the village'], ['droplets', 'Sustainable Drainage Systems (SuDS) to manage surface water'], ['tree-deciduous', 'Existing trees and hedgerows retained wherever possible'], ['zap', 'Energy-efficient homes with air source heat pumps and EV charging']];
function ConsultInclude() {
  return (
    <section style={{ ...prWrap, padding: '80px 52px 88px' }}>
      <h2 style={{ fontSize: 28, fontWeight: 500, marginBottom: 36 }}>Our proposals include</h2>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', columnGap: 40, rowGap: 28 }}>{PR_INCLUDE.map(([i, t]) => <li key={i} style={{ display: 'flex', gap: 16, alignItems: 'center' }}><span style={{ width: 52, height: 52, borderRadius: '50%', border: '2px solid var(--gl-forest-700)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none' }}><PIc name={i} size={24} color="var(--gl-green-500)" /></span><span style={{ fontSize: 16, color: 'var(--gl-forest-900)', lineHeight: 1.45, textWrap: 'pretty' }}>{t}</span></li>)}</ul>
    </section>
  );
}
// Per project: window.CONSULT_MASTERPLAN = { url: 'masterplan.png', bounds: [[south, west], [north, east]] }
function ConsultMasterplanMap() {
  const ref = React.useRef(null), L_ = React.useRef({});
  const plan = window.CONSULT_MASTERPLAN;
  const [opacity, setOpacity] = React.useState(0.85), [showPlan, setShowPlan] = React.useState(true), [showBoundary, setShowBoundary] = React.useState(true);
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false });
    const esri = (s) => 'https://server.arcgisonline.com/ArcGIS/rest/services/' + s + '/MapServer/tile/{z}/{y}/{x}';
    const tiles = window.CONSULT_MAP_TILES || { road: { url: esri('World_Street_Map'), attribution: 'Tiles &copy; Esri' }, satellite: { url: esri('World_Imagery'), attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics' } };
    const mk = (t) => L.tileLayer(t.url, { maxZoom: 19, subdomains: t.subdomains || 'abc', attribution: t.attribution });
    if (tiles.url) mk(tiles).addTo(map);
    else { const road = mk(tiles.road).addTo(map); L.control.layers({ 'Map': road, 'Satellite': mk(tiles.satellite) }, null, { collapsed: false, position: 'topright' }).addTo(map); }
    const css = getComputedStyle(document.documentElement);
    const boundary = L.geoJSON(window.CONSULT_SITE_BOUNDARY || window.SAMPLE_BOUNDARY, { style: { color: css.getPropertyValue('--gl-red-600').trim() || '#c0392b', weight: 3, dashArray: '8 6', fillOpacity: 0 } }).addTo(map);
    const overlay = plan ? L.imageOverlay(plan.url, plan.bounds, { opacity: 0.85 }).addTo(map) : null;
    map.fitBounds(boundary.getBounds(), { padding: [48, 48] });
    L_.current = { map, boundary, overlay };
    return () => map.remove();
  }, []);
  React.useEffect(() => { const { overlay } = L_.current; if (overlay) overlay.setOpacity(opacity); }, [opacity]);
  React.useEffect(() => { const { map, overlay } = L_.current; if (map && overlay) showPlan ? overlay.addTo(map) : overlay.remove(); }, [showPlan]);
  React.useEffect(() => { const { map, boundary } = L_.current; if (map && boundary) showBoundary ? boundary.addTo(map) : boundary.remove(); }, [showBoundary]);
  const ctl = { display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, color: '#fff', whiteSpace: 'nowrap', cursor: 'pointer' };
  return (
    <section style={{ ...prWrap, paddingTop: 72 }}>
      <div style={{ background: 'var(--gl-forest-900)', padding: '18px 28px', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div><div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--gl-mint-500)' }}>Interactive plan</div><div style={{ fontSize: 22, fontWeight: 600, color: '#fff' }}>Emerging masterplan</div></div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 24 }}>
          <label style={{ ...ctl, opacity: plan ? 1 : .5 }}>Plan opacity<input type="range" min="0" max="1" step="0.05" value={opacity} disabled={!plan} onChange={(e) => setOpacity(+e.target.value)} style={{ width: 110, accentColor: 'var(--gl-mint-500)' }} /></label>
          <label style={{ ...ctl, opacity: plan ? 1 : .5 }}><input type="checkbox" checked={showPlan} disabled={!plan} onChange={(e) => setShowPlan(e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--gl-mint-500)' }} />Show plan</label>
          <label style={ctl}><input type="checkbox" checked={showBoundary} onChange={(e) => setShowBoundary(e.target.checked)} style={{ width: 18, height: 18, accentColor: 'var(--gl-mint-500)' }} />Show boundary</label>
        </div>
      </div>
      <div style={{ position: 'relative' }}>
        <div ref={ref} data-map-slot="masterplan" role="region" aria-label="Interactive masterplan" style={{ width: '100%', height: 'clamp(360px, 52vw, 600px)', background: 'var(--gl-mist-100)', zIndex: 0 }}></div>
        {!plan && <div style={{ position: 'absolute', left: 16, bottom: 28, zIndex: 500, background: '#fff', padding: '10px 14px', fontSize: 13, color: 'var(--gl-forest-900)', boxShadow: 'var(--shadow-md)' }}>Masterplan overlay added per project</div>}
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 10 }}>Indicative masterplan, subject to change following consultation.</p>
    </section>
  );
}
const P = (t) => <p style={{ margin: 0 }}>{t}</p>;
function ConsultThemes() {
  return (
    <div>
      <PMS image="../../assets/photos/drone-development.webp" imageAlt="Aerial view of a Gleeson development" title="Meeting local housing needs" accentTitle>{P('The new homes will range from two-bedroom homes for first-time buyers to four-bedroom homes for growing families, reflecting the needs identified by the council.')}{P('Affordable homes will be delivered through shared ownership and affordable rent, helping local people find a home they can afford and stay in the area.')}</PMS>
      <PMS image="../../assets/photos/development-street.png" imageSide="right" tone="mist" title="Transport and access">{P('Vehicle access is proposed from a single new junction on Station Road, with detailed designs to be agreed with the County Council as the Local Highway Authority.')}{P('New pedestrian and cycle routes will link the site to bus stops, the primary school and village shops, and existing public rights of way will be retained and integrated into the layout.')}</PMS>
      <PMS image="../../assets/photos/ecologist-meadow.webp" title="Landscape, trees and biodiversity">{P('The masterplan follows a landscape-led approach. Existing trees and hedgerows will be retained and strengthened wherever possible, with new green corridors running through the site.')}{P('New planting and habitat creation will deliver a Biodiversity Net Gain of at least 10%, and Sustainable Drainage Systems (SuDS) will manage surface water while creating space for wildlife.')}</PMS>
      <PMS image="../../assets/photos/kitchen-interior.png" imageSide="right" tone="mist" title="Sustainability and energy efficiency">{P('Every home will be built to the latest energy standards, helping new residents keep their bills down and reduce their carbon footprint.')}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 28, marginTop: 8 }}><PSC image="../../assets/icons/energy-savings.png" value="£618" label="Average yearly energy saving vs. a home rated EPC F or G." /><PSC image="../../assets/icons/energy-epc.png" value="96%" label="Of Gleeson homes hold an EPC rating of B or above." /><PSC image="../../assets/icons/energy-carbon.png" value="74%" label="Less carbon than a comparable older property." /></div>
        <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>Source: Home Builders Federation, "Watt a Save" report 2026.</p></PMS>
      <PMS image="../../assets/photos/site-manager.webp" imageAlt="A Gleeson site manager" title="Infrastructure and community benefits">{P('If requested by the council and other statutory consultees, Gleeson will make financial contributions towards local services such as education, healthcare and highways, secured through a legally binding Section 106 agreement.')}{P('New residents will also support nearby shops and services, and the development will create local jobs during construction.')}</PMS>
    </div>
  );
}
function ConsultSayCta() {
  return (
    <section style={{ background: 'var(--gl-forest-900)', padding: '80px 0' }}>
      <div style={{ ...prWrap, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 32 }}>
        <div style={{ maxWidth: 680 }}><h2 style={{ color: 'var(--gl-mint-500)', fontSize: 30, fontWeight: 600, marginBottom: 14 }}>Have your say</h2><p style={{ color: '#fff', fontSize: 17, fontWeight: 300, margin: 0, textWrap: 'pretty' }}>Your feedback at this stage helps us understand local priorities before we submit our planning application. Please share your views by 10 November 2026.</p></div>
        <PBt variant="brand" onClick={() => { location.href = 'have-your-say.html'; }}>Have your say</PBt>
      </div>
    </section>
  );
}
Object.assign(window, { ConsultInclude, ConsultMasterplanMap, ConsultThemes, ConsultSayCta });
