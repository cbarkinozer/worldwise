// Map controller: camera moves, flight animations, state overlays, pins and animated map scenes.
const MapCtl = (() => {
  let map, token = 0;
  let pins = [], movers = [], stateClick = null, spotMarkers = [], curPage = null;
  let birdOn = false, orbitRaf = null;
  const R = Math.PI / 180;

  // region colors, extra state-fill modes and history scenes come from the loaded country (data/<code>/)
  const regionColors = () => (window.CONF || {}).regionColors || {};

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const alive = t => t === token;
  const fc = features => ({ type: 'FeatureCollection', features });
  const line = coords => ({ type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: coords } });

  function greatCircle(a, b, n = 128) {
    const [l1, p1, l2, p2] = [a[0] * R, a[1] * R, b[0] * R, b[1] * R];
    const d = 2 * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin((l2 - l1) / 2) ** 2));
    if (d < 1e-9) return [a, b];
    const out = [];
    for (let i = 0; i <= n; i++) {
      const f = i / n, A = Math.sin((1 - f) * d) / Math.sin(d), B = Math.sin(f * d) / Math.sin(d);
      const x = A * Math.cos(p1) * Math.cos(l1) + B * Math.cos(p2) * Math.cos(l2);
      const y = A * Math.cos(p1) * Math.sin(l1) + B * Math.cos(p2) * Math.sin(l2);
      const z = A * Math.sin(p1) + B * Math.sin(p2);
      out.push([Math.atan2(y, x) / R, Math.atan2(z, Math.hypot(x, y)) / R]);
    }
    for (let i = 1; i < out.length; i++) {           // unwrap across the antimeridian
      while (out[i][0] - out[i - 1][0] > 180) out[i][0] -= 360;
      while (out[i][0] - out[i - 1][0] < -180) out[i][0] += 360;
    }
    return out;
  }

  // densify a multi-point path with great-circle segments
  function path(points, perSeg = 48) {
    let out = [];
    for (let i = 0; i < points.length - 1; i++) {
      const seg = greatCircle(points[i], points[i + 1], perSeg);
      out = out.concat(i ? seg.slice(1) : seg);
    }
    for (let i = 1; i < out.length; i++) {           // unwrap the joined path, not just each segment
      while (out[i][0] - out[i - 1][0] > 180) out[i][0] -= 360;
      while (out[i][0] - out[i - 1][0] < -180) out[i][0] += 360;
    }
    return out;
  }

  function init() {
    return new Promise(resolve => {
      map = new maplibregl.Map({
        container: 'map', style: APP_CONFIG.mapStyle, center: [10, 35], zoom: 1.6,
        attributionControl: { compact: true }, maxPitch: 75,
      });
      map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'bottom-right');
      // phones: start with the attribution collapsed to its (i) button so it doesn't cover the small map
      map.once('load', () => { if (innerWidth < 820) document.querySelector('.maplibregl-ctrl-attrib')?.classList.remove('maplibregl-compact-show'); });
      map.on('style.load', () => {
        try { map.setProjection({ type: 'globe' }); } catch (e) { console.warn('globe projection unavailable', e); }
        map.addSource('states', { type: 'geojson', data: window.GEO || fc([]) });
        map.addLayer({ id: 'states-fill', type: 'fill', source: 'states', paint: { 'fill-color': '#888', 'fill-opacity': 0, 'fill-opacity-transition': { duration: 600 } } });
        map.addLayer({ id: 'states-line', type: 'line', source: 'states', paint: { 'line-color': '#fff', 'line-width': 1, 'line-opacity': 0 } });
        map.on('click', 'states-fill', e => { if (stateClick && e.features[0]) stateClick(e.features[0].properties.name); });
        map.on('mouseenter', 'states-fill', () => { if (stateClick) map.getCanvas().style.cursor = 'pointer'; });
        map.on('mouseleave', 'states-fill', () => { map.getCanvas().style.cursor = ''; });
        map.addSource('trail', { type: 'geojson', data: fc([]) });
        map.addLayer({ id: 'trail', type: 'line', source: 'trail', paint: { 'line-color': '#b23a2e', 'line-width': 2, 'line-opacity': .45, 'line-dasharray': [2, 2] } });
        map.addSource('fire', { type: 'geojson', data: fc([]) });
        map.addLayer({ id: 'fire', type: 'fill', source: 'fire', paint: { 'fill-color': '#e2541b', 'fill-opacity': .55 } });
        map.addSource('anim', { type: 'geojson', data: fc([]) });
        map.addLayer({ id: 'anim', type: 'line', source: 'anim', layout: { 'line-cap': 'round', 'line-join': 'round' },
          paint: { 'line-color': ['coalesce', ['get', 'color'], '#b23a2e'], 'line-width': ['coalesce', ['get', 'width'], 4] } });
        // bird's-eye mode: satellite imagery + terrain, hidden until a spot's "Kuşbakışı gör" is pressed
        // with an ArcGIS Location Platform key: the licensed static tiles service (512 px); without one, the legacy keyless URL (dev only)
        const esri = (window.APP_CONFIG.esriKey || '').trim();
        map.addSource('sat', esri
          ? { type: 'raster', tileSize: 512, maxzoom: 18, attribution: 'Powered by Esri · Uydu: Esri, Maxar, Earthstar Geographics',
              tiles: [`https://static-map-tiles-api.arcgis.com/arcgis/rest/services/static-basemap-tiles-service/v1/arcgis/imagery/static/tile/{z}/{y}/{x}?token=${encodeURIComponent(esri)}`] }
          : { type: 'raster', tileSize: 256, maxzoom: 19, attribution: 'Uydu: Esri, Maxar, Earthstar Geographics',
              tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'] });
        const below = map.getStyle().layers.find(l => l.type === 'fill-extrusion' || l.type === 'symbol')?.id;
        map.addLayer({ id: 'sat', type: 'raster', source: 'sat', layout: { visibility: 'none' } }, below);
        map.addSource('dem', { type: 'raster-dem', tileSize: 256, maxzoom: 14, encoding: 'terrarium',
          tiles: ['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'] });
        ['mousedown', 'touchstart', 'wheel'].forEach(ev => map.on(ev, stopOrbit));
        map.on('zoom', tribeScale); tribeScale();
        document.getElementById('bird-exit').onclick = () => { birdOff(); if (curPage?.camera) flyTo(curPage.camera, 1800); };
        document.getElementById('bird-spin').onclick = () => orbitRaf ? stopOrbit() : orbit();
        resolve();
      });
    });
  }

  function cancel() {
    token++;
    birdOff();
    spotMarkers = [];
    hiddenLabels.forEach(id => map.getLayer(id) && map.setLayoutProperty(id, 'visibility', 'visible')); hiddenLabels = [];
    pins.forEach(m => m.remove()); pins = [];
    movers.forEach(m => m.remove()); movers = [];
    map.getSource('anim')?.setData(fc([]));
    map.getSource('fire')?.setData(fc([]));
    caption(null);
    hud(false);
    map.stop();
    return token;
  }

  function caption(text) {
    const el = document.getElementById('map-caption');
    el.hidden = !text; if (text) el.textContent = text;
  }

  function flyTo(cam, duration = 2200) {
    return new Promise(resolve => {
      map.once('moveend', resolve);
      setTimeout(resolve, duration + 600);  // moveend may not fire if the camera doesn't move
      map.flyTo({ center: cam.center, zoom: (cam.zoom ?? 4) - (innerWidth < 820 ? 0.8 : 0), pitch: cam.pitch ?? 0, bearing: cam.bearing ?? 0, duration, essential: true });
    });
  }

  function setStates(mode, opt = {}) {
    if (!map.getLayer('states-fill')) return;
    let color = '#888', op = 0, lineOp = 0;
    const RC = regionColors();
    if (mode === 'regions') {
      color = ['match', ['get', 'region'], ...Object.entries(RC).flat(), '#999'];
      op = opt.highlight ? ['case', ['==', ['get', 'region'], opt.highlight], .75, .18] : .55; lineOp = .9;
    } else if (mode === 'region') {
      color = RC[opt.region] || '#b23a2e';
      // fades out at street level so city maps and pins stay readable
      op = ['interpolate', ['linear'], ['zoom'], 8, ['case', ['==', ['get', 'region'], opt.region], .22, 0], 11, 0];
      lineOp = ['interpolate', ['linear'], ['zoom'], 8, .6, 11, 0];
    } else if (mode === 'game') {
      const hl = [...(opt.right ? [[opt.right, '#1baf7a']] : []), ...(opt.wrong ? [[opt.wrong, '#e34948']] : [])];
      color = hl.length ? ['match', ['get', 'name'], ...hl.flat(), '#9aa3ad'] : '#9aa3ad';
      op = hl.length ? ['match', ['get', 'name'], ...hl.flatMap(([n]) => [n, .8]), .25] : .25; lineOp = .9;
    } else if ((window.STATE_MODES || {})[mode]) {
      [color, op, lineOp] = window.STATE_MODES[mode](opt);
    }
    map.setPaintProperty('states-fill', 'fill-color', color);
    map.setPaintProperty('states-fill', 'fill-opacity', op);
    map.setPaintProperty('states-line', 'line-opacity', lineOp);
  }

  function setTrail(flights) {
    map.getSource('trail')?.setData(fc(flights.flatMap(f => (f.segments || [f]).map(s => line(legCoords(s))))));
  }

  function pin(ll, label, { cls = '', onClick, delay = 0 } = {}) {
    // MapLibre positions the marker element with `transform`, so animate an inner element instead
    const el = document.createElement('div');
    const inner = document.createElement('div');
    inner.className = `pin drop ${cls}`; inner.textContent = label; inner.style.animationDelay = `${delay}ms`;
    el.appendChild(inner);
    if (onClick) el.addEventListener('click', onClick);
    const m = new maplibregl.Marker({ element: el, anchor: 'bottom' }).setLngLat(ll).addTo(map);
    pins.push(m); return m;
  }

  function mover(html, ll, cls = 'mover') {
    const el = document.createElement('div'); el.className = cls; el.innerHTML = html;
    const m = new maplibregl.Marker({ element: el, rotationAlignment: 'viewport' }).setLngLat(ll).addTo(map);
    movers.push(m); return m;
  }

  // animate several polylines growing at once; lines = [{coords, color, width, icon}]
  function animateLines(lines, duration, t, onProgress) {
    return new Promise(resolve => {
      const icons = lines.map(l => l.icon ? mover(l.icon, l.coords[0]) : null);
      const start = performance.now();
      const frame = now => {
        if (!alive(t)) return resolve();
        const p = Math.min(1, (now - start) / duration), e = p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
        const feats = lines.map((l, i) => {
          const k = Math.max(2, Math.ceil(e * l.coords.length));
          const c = l.coords.slice(0, k);
          if (icons[i]) {
            icons[i].setLngLat(c[c.length - 1]);
            if (l.rotate && c.length > 1) {
              const a = map.project(c[c.length - 2]), b = map.project(c[c.length - 1]);
              icons[i].getElement().firstChild.style.transform = `rotate(${Math.atan2(b.y - a.y, b.x - a.x) / R + 90}deg)`;
            }
          }
          return { ...line(c), properties: { color: l.color, width: l.width } };
        });
        map.getSource('anim').setData(fc(feats));
        if (onProgress) onProgress(e);
        p < 1 ? requestAnimationFrame(frame) : resolve();
      };
      requestAnimationFrame(frame);
    });
  }

  const PLANE = '<svg width="34" height="34" viewBox="0 0 24 24" style="display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.4))"><path fill="#b23a2e" stroke="#fff" stroke-width=".8" d="M12 2c.8 0 1.3.9 1.3 2v5.2l7.7 4.6v2l-7.7-2.4v4.4l2.2 1.7V21L12 20l-3.5 1v-1.5l2.2-1.7v-4.4L3 15.8v-2l7.7-4.6V4c0-1.1.5-2 1.3-2z"/></svg>';

  const MODES = {
    plane: { icon: null, color: '#b23a2e' },
    train: { icon: '<div style="font-size:26px">🚆</div>', color: '#1f4e8c' },
    car:   { icon: '<div style="font-size:26px">🚗</div>', color: '#2c7a4b' },
    bus:   { icon: '<div style="font-size:26px">🚌</div>', color: '#a0662d' },
    ferry: { icon: '<div style="font-size:26px">⛴️</div>', color: '#1d6fa3' },
  };
  // Overhead vehicle silhouettes. The front faces up before route rotation.
  const vehicleIcon = mode => {
    if (mode === 'plane') return PLANE;
    const train = mode === 'train';
    const body = train
      ? '<rect x="6" y="4" width="12" height="32" rx="4" fill="#e9edf2" stroke="#172731"/><path d="M7 10v23m10-23v23" stroke="#bf4136" stroke-width="2"/><path d="M9 8h6l1 5H8zM9 22h6v8H9z" fill="#18455e"/><path d="M7 18h10" stroke="#172731"/>'
      : '<path d="M5 11v7m14-7v7M5 26v7m14-7v7" stroke="#18222a" stroke-width="3"/><rect x="5" y="5" width="14" height="33" rx="5" fill="#d9eae4" stroke="#153d32"/><path d="M7 10h10l-2 6H9zM9 27h6l2 5H7z" fill="#284b5d"/><path d="M8 35h2m4 0h2" stroke="#bb302e" stroke-width="2"/>';
    return `<svg width="25" height="43" viewBox="0 0 24 42" style="display:block;filter:drop-shadow(0 2px 2px #0008)" aria-hidden="true">${body}</svg>`;
  };
  const legCoords = f => {
    const mode = f.mode || 'plane';
    if (f.route && window.ROUTES && ROUTES[f.route]) return ROUTES[f.route];
    if (mode === 'plane') return greatCircle(f.from, f.to, 160);
    return path([f.from, ...(f.via || []), f.to], 12);
  };

  function haversine(a, b) {
    const dLat = (b[1] - a[1]) * R, dLng = (b[0] - a[0]) * R;
    const h = Math.sin(dLat / 2) ** 2 + Math.cos(a[1] * R) * Math.cos(b[1] * R) * Math.sin(dLng / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(h));
  }
  function hud(show, o = {}) {
    const el = document.getElementById('trip-hud');
    if (!show) { el.hidden = true; return; }
    const h = (o.hours || 0) * o.p, hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    const H = T('unit.h'), Mi = T('unit.min');
    const total = o.hours ? `${Math.floor(o.hours)} ${H}${o.hours % 1 ? ' ' + Math.round(o.hours % 1 * 60) + ' ' + Mi : ''}` : '';
    const mode = T('mode.' + o.mode);
    const distance = km => km < 1 ? `${Math.round(km * 1000)} m` : `${Math.round(km).toLocaleString(T('locale'))} km`;
    if (!o.hours) {
      el.innerHTML = `<span class="veh">${T('mode.icon.' + o.mode)}</span><div><div class="t">${distance(o.km * o.p)}</div><div class="s">${mode} · ${distance(o.km)}</div></div><div class="bar"><i style="width:${o.p * 100}%"></i></div>`;
      el.hidden = false;
      return;
    }
    el.innerHTML = `<span class="veh">${T('mode.icon.' + o.mode)}</span>
      <div><div class="t">⏱ ${hh} ${H} ${String(mm).padStart(2, '0')} ${Mi}</div><div class="s">${T('mode.' + o.mode)} · ${T('hud.total')} ~${total}</div></div>
      <div><div class="t">${Math.round(o.km * o.p).toLocaleString(T('locale'))} km</div><div class="s">/ ${Math.round(o.km).toLocaleString(T('locale'))} km</div></div>
      <div class="bar"><i style="width:${o.p * 100}%"></i></div>`;
    el.hidden = false;
  }

  // Move at distance-based speed over the supplied polyline. Interpolate
  // inside each edge so the marker follows bends without skipping vertices.
  function followRoute(coords, mode, duration, t, color, drawn) {
    const distances = [0];
    for (let i = 1; i < coords.length; i++) distances.push(distances[i - 1] + haversine(coords[i - 1], coords[i]));
    const length = distances.at(-1);
    const marker = mover(vehicleIcon(mode), coords[0]);
    let index = 1;
    const started = performance.now();
    return new Promise(resolve => {
      const frame = now => {
        if (!alive(t)) return resolve();
        const progress = Math.min((now - started) / duration, 1);
        const covered = length * progress;
        while (index < coords.length - 1 && distances[index] < covered) index++;
        const a = coords[index - 1], b = coords[index];
        const ratio = (covered - distances[index - 1]) / (distances[index] - distances[index - 1] || 1);
        const position = a.map((value, axis) => value + ratio * (b[axis] - value));
        marker.setLngLat(position);
        const start = map.project(a), end = map.project(b);
        marker.getElement().firstChild.style.transform = `rotate(${Math.atan2(end.y - start.y, end.x - start.x) / R + 90}deg)`;
        map.getSource('anim').setData(fc([...drawn, { ...line([...coords.slice(0, index), position]), properties: { color, width: 4 } }]));
        hud(true, { mode, km: length, p: progress });
        if (progress < 1) requestAnimationFrame(frame);
        else { marker.remove(); resolve(); }
      };
      requestAnimationFrame(frame);
    });
  }

  async function journey(f, cam, t) {
    const drawn = [];
    for (const s of f.segments) {
      const coords = legCoords(s);
      const color = MODES[s.mode]?.color || '#6e6875';
      if (s.mode === 'walk') {
        // Retain the short connector in the route without staging a walk.
        drawn.push({ ...line(coords), properties: { color, width: 2 } });
        continue;
      }
      const bounds = coords.reduce((box, point) => box.extend(point), new maplibregl.LngLatBounds(coords[0], coords[0]));
      caption(`${f.label} · ${T('mode.by.' + s.mode)}`);
      await new Promise(resolve => {
        map.once('moveend', resolve);
        setTimeout(resolve, 1300);
        map.fitBounds(bounds, { padding: innerWidth < 820 ? 35 : 75, duration: 900, maxZoom: 11, bearing: 0, pitch: 0 });
      });
      if (!alive(t)) return;
      const duration = 5900;
      Sound.travel(s.mode, duration);
      await followRoute(coords, s.mode, duration, t, color, drawn);
      if (!alive(t)) return;
      drawn.push({ ...line(coords), properties: { color, width: 4 } });
    }
    hud(false);
    caption(null);
    if (cam) await flyTo(cam, 1400);
  }

  async function flight(f, cam, t) {
    if (f.segments) return journey(f, cam, t);
    const mode = f.mode || 'plane', M = MODES[mode];
    const coords = legCoords(f);
    const b = coords.reduce((bb, c) => bb.extend(c), new maplibregl.LngLatBounds(coords[0], coords[0]));
    caption(`${f.label}${mode !== 'plane' ? ' · ' + T('mode.by.' + mode) : ''}${f.time ? ' · ' + f.time : ''}`);
    const pad = innerWidth < 820 ? 30 : 80;
    await new Promise(r => { map.once('moveend', r); setTimeout(r, 2100); map.fitBounds(b, { padding: pad, duration: 1500, maxZoom: f.maxZoom || (mode === 'plane' ? 6 : 7.5), pitch: mode === 'plane' ? 0 : 20, bearing: 0 }); });
    if (!alive(t)) return;
    const dur = f.duration || (mode === 'plane' ? 3200 : 4200);
    const km = coords.reduce((s, c, i) => i ? s + haversine(coords[i - 1], c) : 0, 0);
    Sound.travel(mode, dur);
    hud(true, { mode, M, p: 0, km, hours: f.hours });
    await animateLines([{ coords, color: M.color, width: 4, icon: M.icon || PLANE, rotate: mode === 'plane' }], dur, t,
      p => hud(true, { mode, M, p, km, hours: f.hours }));
    if (!alive(t)) { hud(false); return; }
    await sleep(900);
    hud(false);
    caption(null);
    if (f.tz && typeof App !== "undefined") App.toast(f.tz, 6000);
    if (cam) await flyTo(cam, 2200);
  }

  function battle(ll, label, delay = 0) {
    const m = pin(ll, label, { cls: 'battle', delay });
    return m;
  }
  async function battles(list, t, { lineColor = '#b23a2e', kind = 'musket' } = {}) {
    for (const b of list) {
      if (!alive(t)) return;
      if (b.cam) await flyTo(b.cam, 1300);
      if (!alive(t)) return;
      caption(`${b.y} · ${b.c}`);
      if (b.move) {
        if (!b.icon) Sound.fx.gallop((b.moveMs || 2200) / 1000);
        await animateLines([{ coords: path(b.move, 16), color: b.moveColor || lineColor, width: 4, icon: b.icon || '<div style="font-size:22px">⚔️</div>' }], b.moveMs || 2200, t);
      }
      if (!alive(t)) return;
      battle(b.ll, `💥 ${b.n}`);
      if (kind === 'cannon') { Sound.fx.boom(); Sound.fx.boom(0.5); Sound.fx.volley(8, 1.2); }
      else { Sound.fx.volley(7, 0.8); Sound.fx.boom(0.3); }
      await sleep(b.wait || 2000);
    }
  }

  // ---------- animated history scenes ----------


  // ---------- bird's-eye (satellite + terrain orbit on the main map) ----------
  function birdsEye(s) {
    birdOn = true;
    map.setLayoutProperty('sat', 'visibility', 'visible');
    try { map.setTerrain({ source: 'dem', exaggeration: 1.3 }); } catch (e) { console.warn('terrain unavailable', e); }
    const bar = document.getElementById('bird-bar');
    bar.querySelector('b').textContent = s.n; bar.hidden = false;
    const zoom = Math.max(11, Math.min(17.2, 17 - Math.log2((s.range || 600) / 400))) - (innerWidth < 820 ? 0.6 : 0);
    map.flyTo({ center: [s.lng, s.lat], zoom, pitch: Math.min(72, s.tilt || 65), bearing: s.heading || 0, duration: 3500, essential: true });
    const t = token;
    map.once('moveend', () => { if (birdOn && alive(t)) orbit(); });
  }
  function orbit() {
    stopOrbit();
    let last = performance.now();
    const step = now => { map.setBearing(map.getBearing() + (now - last) * 0.006); last = now; orbitRaf = requestAnimationFrame(step); };
    orbitRaf = requestAnimationFrame(step);
  }
  function stopOrbit() { if (orbitRaf) cancelAnimationFrame(orbitRaf); orbitRaf = null; }
  function birdOff() {
    if (!birdOn) return;
    birdOn = false; stopOrbit();
    map.setLayoutProperty('sat', 'visibility', 'none');
    try { map.setTerrain(null); } catch (e) { /* ignore */ }
    document.getElementById('bird-bar').hidden = true;
  }

  // ---------- spots: blue pins with a popup (Kuşbakışı gör / Işınlan / Uydu) ----------
  function spot(s, delay) {
    const m = pin([s.lng, s.lat], '📍 ' + s.n, { delay, cls: 'blue' });
    const el = document.createElement('div'); el.className = 'sp';
    el.innerHTML = `<b>${s.n}</b><div class="sp-btns"><button data-a="bird">🦅 ${T('spot.bird')}</button>${s.svPano ? `<button data-a="tele">✨ ${T('spot.tele')}</button>` : ''}<button data-a="sat">🛰 ${T('spot.sat')}</button></div>`;
    const popup = new maplibregl.Popup({ offset: 30, maxWidth: '280px', focusAfterOpen: false }).setDOMContent(el);
    el.querySelector('[data-a=bird]').onclick = () => { popup.remove(); birdsEye(s); };
    el.querySelector('[data-a=tele]')?.addEventListener('click', () => GoogleView.openStreetView(s));
    el.querySelector('[data-a=sat]').addEventListener('click', () => GoogleView.openSat(s));
    m.setPopup(popup);
    spotMarkers.push(m);
  }
  function openSpot(i) {
    const m = spotMarkers[i]; if (!m) return;
    spotMarkers.forEach(x => x.getPopup()?.isOpen() && x.togglePopup());
    const ll = m.getLngLat();
    map.flyTo({ center: ll, zoom: Math.max(map.getZoom(), 13.5), duration: 1500, essential: true });
    map.once('moveend', () => { if (!m.getPopup().isOpen()) m.togglePopup(); });
  }


  // simple historical flags (inline SVG) for colonial-era markers
  const FLAG_SVG = {
    es: '<rect width="30" height="20" fill="#fff"/><path d="M4 2 L26 18 M26 2 L4 18" stroke="#c8102e" stroke-width="3.2" stroke-linecap="round"/>',
    fr: '<rect width="30" height="20" fill="#1f3f9a"/><text x="15" y="15" font-size="12" text-anchor="middle" fill="#f2c200">⚜</text>',
    en: '<rect width="30" height="20" fill="#fff"/><rect x="13" width="4" height="20" fill="#ce1124"/><rect y="8" width="30" height="4" fill="#ce1124"/>',
    nl: '<rect width="30" height="7" fill="#f47a20"/><rect y="7" width="30" height="6" fill="#fff"/><rect y="13" width="30" height="7" fill="#21468b"/>',
    se: '<rect width="30" height="20" fill="#006aa7"/><rect x="9" width="4" height="20" fill="#fecc00"/><rect y="8" width="30" height="4" fill="#fecc00"/>',
    ru: '<rect width="30" height="7" fill="#fff"/><rect y="7" width="30" height="6" fill="#0039a6"/><rect y="13" width="30" height="7" fill="#d52b1e"/>',
  };
  const flagHtml = c => `<span class="flag"><svg viewBox="0 0 30 20" width="30" height="20">${FLAG_SVG[c.f] || ''}</svg></span><small class="flag-label">${c.l || ''}</small>`;

  // ---------- peoples map: colored name labels, text grows with zoom ----------
  let hiddenLabels = [];
  function tribes(list, colors) {
    // modern city names didn't exist yet and collide with the peoples' names, so hide them while this map is up
    hiddenLabels = map.getStyle().layers.filter(l => l.type === 'symbol' && l['source-layer'] === 'place' && map.getLayoutProperty(l.id, 'visibility') !== 'none').map(l => l.id);
    hiddenLabels.forEach(id => map.setLayoutProperty(id, 'visibility', 'none'));
    list.forEach(tr => {
      const el = document.createElement('div');
      el.className = 'tribe'; el.textContent = tr.n; el.style.color = colors[tr.a] || '#333';
      pins.push(new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(tr.ll).addTo(map));
    });
  }
  function tribeScale() {
    const fs = Math.max(9, Math.min(16, 10 + (map.getZoom() - 3.7) * 3));
    map.getContainer().style.setProperty('--tribe-fs', fs + 'px');
  }

  // ---------- critters: emoji animals/plants on the map; hover = wiggle + label, click = sound ----------
  function critter(c, delay) {
    const el = document.createElement('div'); el.className = 'critter-wrap';
    const inner = document.createElement('div'); inner.className = `critter a-${c.a || 'walk'}`;
    inner.style.animationDelay = `${-Math.random() * 6}s`;
    // i = photo badge (images.js key) for things with no fitting emoji, e.g. pistachio or cağ kebabı
    const face = c.i && window.IMAGES?.[c.i] ? `<img class="crit-img" src="${IMAGES[c.i].src}" alt="">` : c.e;
    inner.innerHTML = c.f ? flagHtml(c) : c.a === 'field' ? Array.from({ length: 9 }, () => `<span>${face}</span>`).join('') : `<span>${face}</span>`;
    const tip = document.createElement('div'); tip.className = 'critter-tip';
    tip.innerHTML = `<b>${c.n}</b>${c.d ? `<span>${c.d}</span>` : ''}${c.s ? `<i>🔊 ${T('critter.tap')}</i>` : ''}`;
    el.append(inner, tip);
    el.style.opacity = 0; setTimeout(() => el.style.opacity = '', delay);
    let cool = 0;
    // fields bend under a mouse or a dragging finger (touch pointers stay captured, so hit-test each move)
    const bend = sp => {
      if (sp.classList.contains('bend')) return;
      sp.classList.add('bend'); setTimeout(() => sp.classList.remove('bend'), 700);
      if (performance.now() > cool) { cool = performance.now() + 700; Sound.sample(c.s); }
    };
    if (c.a === 'field') inner.addEventListener('pointermove', e => {
      const sp = document.elementFromPoint(e.clientX, e.clientY);
      if (sp && sp.parentNode === inner) bend(sp);
    });
    el.addEventListener('click', e => {
      e.stopPropagation();
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop');
      el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 4000);
      Sound.sample(c.s);
    });
    const m = new maplibregl.Marker({ element: el, anchor: 'center' }).setLngLat(c.ll).addTo(map);
    pins.push(m);
  }

  async function apply(page, prevPage, forward) {
    const t = cancel();
    curPage = page;
    setStates(page.states?.mode || 'off', page.states || {});
    if (page.flight && forward && prevPage) await flight(page.flight, page.camera, t);
    else if (page.camera) await flyTo(page.camera, 2000);
    if (!alive(t)) return;
    const scenes = page.mapScene && window.SCENES ? window.SCENES(kit()) : {};
    if (scenes[page.mapScene]) await scenes[page.mapScene](t);
    if (!alive(t)) return;
    const pinList = page.pinsFrom === 'transit' ? Widgets.transitPins() : (page.pins || []);
    pinList.forEach((p, i) => pin(p.ll, p.n, { delay: i * 120, cls: p.cls || '' }));
    (page.spots || []).forEach((s, i) => spot(s, 200 + i * 120));
    (page.critters || []).forEach((c, i) => critter(c, 400 + i * 150));
    if (page.tribes) tribes(page.tribes, page.tribeAreas || {});
  }

    // helpers handed to a country's scene file (data/<code>/scenes.js)
  const kit = () => ({ map, fc, line, flyTo, caption, animateLines, pin, mover, battles, battle, setStates, alive, sleep, path, greatCircle, tribes });

  // new country loaded: swap the region layer data, clear the trail and markers
  function setCountry() {
    if (!map) return;
    cancel();
    map.getSource('states')?.setData(window.GEO || fc([]));
    setStates('off');
    setTrail([]);
  }

  return { init, apply, openSpot, birdOff, setStates, onStateClick: fn => { stateClick = fn; }, setTrail, flyTo, cancel, setCountry, regionColors, get map() { return map; } };
})();
