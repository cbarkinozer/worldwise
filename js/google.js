// Google views in a modal (satellite and Street View). With an API key both come from the Maps Embed API (free,
// official); without one, keyless embeds for local development only, not for a public or ad-supported release.
const GoogleView = (() => {
  const key = () => (window.APP_CONFIG.googleMapsKey || '').trim();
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

  const links = s => `<a href="${earthUrl(s)}" target="_blank" rel="noopener">${T('gv.earth')} ↗</a>
    <a href="${svUrl(s)}" target="_blank" rel="noopener">${T('gv.sv')} ↗</a>
    <a href="${mapsUrl(s)}" target="_blank" rel="noopener">${T('gv.maps')} ↗</a>`;

  function openSat(s) {
    const lat = s.lat, lng = s.lng, z = s.z || 17;
    const src = key()
      ? `https://www.google.com/maps/embed/v1/view?key=${encodeURIComponent(key())}&center=${lat},${lng}&zoom=${z}&maptype=satellite`
      : `https://maps.google.com/maps?q=${lat},${lng}&t=k&z=${z}&ie=UTF8&output=embed`;
    show(s.n, `<iframe loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${src}"></iframe>`, `<span>${T('gv.sat')}</span> ${links(s)}`);
  }

  // "Işınlan": inline Street View. The keyless branch uses the classic svembed endpoint (dev only, see top).
  function openStreetView(s) {
    if (!key()) {
      const lat = s.svLat || s.lat, lng = s.svLng || s.lng, hd = s.svHeading ?? s.heading ?? 0;
      // svPano = a checked Google street panorama (tools/sv): open exactly that one, facing the landmark.
      // Without it the embed snaps to the nearest panorama, which is often someone's indoor photo sphere.
      const src = s.svPano
        ? `https://www.google.com/maps/embed?pb=!4v1!6m8!1m7!1s${s.svPano}!2m2!1d${lat}!2d${lng}!3f${hd}!4f0!5f0.7820865974627469`
        : `https://maps.google.com/maps?q=&layer=c&cbll=${lat},${lng}&cbp=11,${hd},0,0,0&output=svembed`;
      show(s.n + ' · ' + T('gv.tele'), `<iframe loading="lazy" allowfullscreen allow="accelerometer; gyroscope; fullscreen" src="${src}"></iframe>`,
        `<span>${T('gv.walk')}</span> ${links(s)}`);
      return;
    }
    // svPano = the checked street panorama (tools/sv); location is Google's fallback if that id ever disappears
    const src = `https://www.google.com/maps/embed/v1/streetview?key=${encodeURIComponent(key())}${s.svPano ? `&pano=${s.svPano}` : ''}&location=${s.svLat || s.lat},${s.svLng || s.lng}&heading=${s.svHeading ?? s.heading ?? 0}&pitch=${s.svPitch || 0}&fov=90`;
    show(s.n + ' · ' + T('gv.tele'), `<iframe loading="lazy" allowfullscreen referrerpolicy="no-referrer-when-downgrade" src="${src}"></iframe>`,
      `<span>${T('gv.walk')}</span> ${links(s)}`);
  }

  document.addEventListener('click', e => {
    if (e.target.id === 'modal-close' || e.target.id === 'modal') close();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  return { openSat, openStreetView, close };
})();
