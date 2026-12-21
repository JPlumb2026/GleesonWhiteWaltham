const { Button: PB, Icon: PI, Input: PIn } = window.GleesonHomesDesignSystem_ad0648;
const pWrap = { maxWidth: 1240, margin: '0 auto', padding: '0 52px' };
// Per project: set window.CONSULT_SITE_BOUNDARY to a GeoJSON Feature/Polygon (lng,lat order). Sample boundary below.
const SAMPLE_BOUNDARY = { type: 'Polygon', coordinates: [[[-0.1135, 52.9058], [-0.1078, 52.9064], [-0.1062, 52.9031], [-0.1094, 52.9016], [-0.1141, 52.9027], [-0.1135, 52.9058]]] };
function ConsultSiteMap() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (!window.L || !ref.current) return;
    const map = L.map(ref.current, { scrollWheelZoom: false });
    const esri = (s) => 'https://server.arcgisonline.com/ArcGIS/rest/services/' + s + '/MapServer/tile/{z}/{y}/{x}';
    const tiles = window.CONSULT_MAP_TILES || { road: { url: esri('World_Street_Map'), attribution: 'Tiles &copy; Esri' }, satellite: { url: esri('World_Imagery'), attribution: 'Tiles &copy; Esri, Maxar, Earthstar Geographics' } };
    const mk = (t) => L.tileLayer(t.url, { maxZoom: 19, subdomains: t.subdomains || 'abc', attribution: t.attribution });
    if (tiles.url) mk(tiles).addTo(map);
    else { const road = mk(tiles.road).addTo(map); L.control.layers({ 'Map': road, 'Satellite': mk(tiles.satellite) }, null, { collapsed: false, position: 'topright' }).addTo(map); }
    const css = getComputedStyle(document.documentElement);
    const green = css.getPropertyValue('--gl-green-500').trim() || '#00a651';
    const forest = css.getPropertyValue('--gl-forest-900').trim() || '#003b30';
    const layer = L.geoJSON(window.CONSULT_SITE_BOUNDARY || SAMPLE_BOUNDARY, { style: { color: forest, weight: 3, fillColor: green, fillOpacity: 0.25 } }).addTo(map);
    layer.bindTooltip('Site boundary', { sticky: true });
    map.fitBounds(layer.getBounds(), { padding: [40, 40] });
    return () => map.remove();
  }, []);
  return (
    <figure style={{ margin: 0 }}>
      <div ref={ref} data-map-slot="site-boundary" role="region" aria-label="Map showing the site boundary" style={{ width: '100%', aspectRatio: '4/3', background: 'var(--gl-mist-100)', zIndex: 0 }}></div>
      <figcaption style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 10 }}>The site boundary is shown in green. Drag to move, use + and − to zoom, and switch between map and satellite views at top right.</figcaption>
    </figure>
  );
}
function ConsultSite() {
  return (
    <section style={{ padding: '88px 0 96px' }}>
      <div style={{ ...pWrap, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(340px,1fr))', gap: 56, alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 20 }}>
          <h2 style={{ fontSize: 28, fontWeight: 500 }}>About the site</h2>
          <p style={{ fontSize: 17, fontWeight: 300, color: 'var(--gl-forest-900)', textWrap: 'pretty' }}>The site is on the north-west edge of Sutterton, on land currently used for agricultural grazing. It is bounded by Station Road to the south, existing homes to the east and open farmland to the north and west, with mature hedgerows along most boundaries.</p>
        </div>
        <ConsultSiteMap />
      </div>
    </section>
  );
}
function ConsultContact() {
  const c = [['mail', 'Email', 'sutterton@consultation.example'], ['phone', 'Freephone', '0800 000 0000', 'Monday to Friday, 9am – 5pm'], ['send', 'Freepost', 'Freepost DEVCOMMS', 'No stamp needed']];
  return (
    <section style={{ padding: '88px 0 96px' }}>
      <div style={pWrap}>
        <div style={{ display: 'grid', gridTemplateColumns: window.innerWidth < 1000 ? '1fr' : 'repeat(3,minmax(0,1fr))', gap: 2, background: 'var(--gl-mist-100)' }}>{c.map(([i, l, v, n]) => <div key={l} style={{ background: '#fff', borderTop: '3px solid var(--gl-green-500)', padding: '24px 28px', display: 'flex', gap: 16 }}><span style={{ width: 40, height: 40, background: 'var(--gl-mint-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 'none', color: 'var(--gl-forest-900)' }}><PI name={i} size={20} /></span><div><div style={{ fontWeight: 700, color: 'var(--gl-forest-900)' }}>{l}</div><div style={{ fontSize: 17, color: 'var(--gl-forest-900)', marginTop: 2 }}>{v}</div>{n && <div style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 2 }}>{n}</div>}</div></div>)}</div>
      </div>
    </section>
  );
}
Object.assign(window, { SAMPLE_BOUNDARY, ConsultSiteMap, ConsultSite, ConsultContact });
