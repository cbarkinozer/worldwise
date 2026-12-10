// Google views in a modal. With an API key: photorealistic 3D fly-around + embedded Street View.
// Without a key: keyless satellite embed + links to Google Earth 3D / Street View in a new tab.
const GoogleView = (() => {
  const key = () => (window.APP_CONFIG.googleMapsKey || '').trim();
  let loader = null;

  function loadMaps() {
    if (loader) return loader;
    loader = new Promise((resolve, reject) => {
      // Google's documented dynamic bootstrap loader, condensed
      window.__gmInit = () => resolve();
      const s = document.createElement('script');
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(key())}&v=beta&loading=async&callback=__gmInit`;
      s.async = true; s.onerror = () => reject(new Error('Google Maps yüklenemedi'));
      document.head.appendChild(s);
    });
    return loader;
  }

  const earthUrl = s => `https://earth.google.com/web/@${s.lat},${s.lng},${s.alt || 30}a,${s.range || 900}d,35y,${s.heading || 0}h,${s.tilt || 65}t,0r`;
  const svUrl = s => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${s.svLat || s.lat},${s.svLng || s.lng}&heading=${s.svHeading ?? s.heading ?? 0}${s.svPano ? `&pano=${s.svPano}` : ''}`;
  const mapsUrl = s => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.q || s.n)}`;

  function show(title, bodyHtml, footHtml) {
    document.getElementById('modal-title').textContent = title;
    document.getElementById('modal-body').innerHTML = bodyHtml;
    document.getElementById('modal-foot').innerHTML = footHtml;
    document.getElementById('modal').hidden = false;
    // a history entry for the open modal, so the phone back button closes it instead of changing page
    if (!history.state?.modal) history.pushState({ modal: 1 }, '', location.href);
  }
  function hide() {
    document.getElementById('modal').hidden = true;
    document.getElementById('modal-body').innerHTML = '';
  }
  function close() {
    if (document.getElementById('modal').hidden) return;
    hide();
    if (history.state?.modal) history.back();
  }
  window.addEventListener('popstate', () => { if (!history.state?.modal && !document.getElementById('modal').hidden) hide(); });

  const links = s => `<a href="${earthUrl(s)}" target="_blank" rel="noopener">Google Earth'te 3D aç ↗</a>
    <a href="${svUrl(s)}" target="_blank" rel="noopener">Street View'da aç ↗</a>
    <a href="${mapsUrl(s)}" target="_blank" rel="noopener">Google Haritalar ↗</a>`;

  async function open3D(s) {
    if (!key()) {
      show(s.n, `<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${s.lat},${s.lng}&t=k&z=${s.z || 17}&ie=UTF8&output=embed"></iframe>`,
        `<span>Uydu görünümü (yukarıdan).</span> ${links(s)}`);
      return;
    }
    show(s.n, '<div style="color:#fff;padding:20px">3D yükleniyor…</div>', `<span>Fareyle sürükle, tekerlekle yakınlaş.</span> ${links(s)}`);
    try {
      await loadMaps();
      const { Map3DElement } = await google.maps.importLibrary('maps3d');
      const camera = { center: { lat: s.lat, lng: s.lng, altitude: s.alt || 0 }, range: s.range || 900, tilt: s.tilt || 65, heading: s.heading || 0 };
      const m = new Map3DElement({ ...camera, mode: 'HYBRID' });
      const body = document.getElementById('modal-body'); body.innerHTML = ''; body.appendChild(m);
      setTimeout(() => {
        try { m.flyCameraAround({ camera, durationMillis: 40000, repeatCount: 1, rounds: 1 }); } catch (e) { console.warn(e); }
      }, 2500);
    } catch (e) {
      console.error(e);
      document.getElementById('modal-body').innerHTML = `<iframe src="https://maps.google.com/maps?q=${s.lat},${s.lng}&t=k&z=17&output=embed"></iframe>`;
    }
  }

  // "Işınlan": inline Street View. Keyless uses the classic svembed endpoint (snaps to the nearest panorama).
  function openStreetView(s) {
    if (!key()) {
      const lat = s.svLat || s.lat, lng = s.svLng || s.lng, hd = s.svHeading ?? s.heading ?? 0;
      // svPano = a checked Google street panorama (tools/sv): open exactly that one, facing the landmark.
      // Without it the embed snaps to the nearest panorama, which is often someone's indoor photo sphere.
      const src = s.svPano
        ? `https://www.google.com/maps/embed?pb=!4v1!6m8!1m7!1s${s.svPano}!2m2!1d${lat}!2d${lng}!3f${hd}!4f0!5f0.7820865974627469`
        : `https://maps.google.com/maps?q=&layer=c&cbll=${lat},${lng}&cbp=11,${hd},0,0,0&output=svembed`;
      show(s.n + ' · Işınlandın!', `<iframe loading="lazy" allowfullscreen allow="accelerometer; gyroscope; fullscreen" src="${src}"></iframe>`,
        `<span>Sürükleyerek etrafına bak, oklara tıklayarak yürü.</span> ${links(s)}`);
      return;
    }
    const src = `https://www.google.com/maps/embed/v1/streetview?key=${encodeURIComponent(key())}&location=${s.svLat || s.lat},${s.svLng || s.lng}&heading=${s.svHeading ?? s.heading ?? 0}&pitch=${s.svPitch || 5}&fov=90`;
    show(s.n + ' · Işınlandın!', `<iframe loading="lazy" allowfullscreen src="${src}"></iframe>`, links(s));
  }

  document.addEventListener('click', e => {
    if (e.target.id === 'modal-close' || e.target.id === 'modal') close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  return { open3D, openStreetView, close, hasKey: () => !!key() };
})();
