// Map controller: camera moves, flight animations, state overlays, pins and animated map scenes.
const MapCtl = (() => {
  let map, token = 0;
  let pins = [], movers = [], stateClick = null, spotMarkers = [], curPage = null;
  let birdOn = false, orbitRaf = null;
  const R = Math.PI / 180;

  const REGION_COLORS = {
    ny: '#e34948', newengland: '#2a78d6', midatlantic: '#eb6834', south: '#1baf7a', texas: '#eda100',
    midwest: '#e87ba4', rockies: '#008300', southwest: '#a0662d', west: '#6250d6',
  };
  const ACQ_COLORS = { 1776: '#2a78d6', 1783: '#5b9be6', 1803: '#eb6834', 1819: '#1baf7a', 1845: '#eda100', 1846: '#008300', 1848: '#e87ba4', 1867: '#6250d6', 1898: '#e34948' };
  const TZ = {
    Eastern: ['Maine','New Hampshire','Vermont','Massachusetts','Rhode Island','Connecticut','New York','New Jersey','Pennsylvania','Delaware','Maryland','District of Columbia','Virginia','West Virginia','North Carolina','South Carolina','Georgia','Florida','Ohio','Michigan','Indiana','Kentucky'],
    Central: ['Alabama','Mississippi','Louisiana','Tennessee','Arkansas','Missouri','Iowa','Minnesota','Wisconsin','Illinois','Texas','Oklahoma','Kansas','Nebraska','South Dakota','North Dakota'],
    Mountain: ['Montana','Idaho','Wyoming','Colorado','Utah','New Mexico','Arizona'],
    Pacific: ['California','Oregon','Washington','Nevada'], Alaska: ['Alaska'], Hawaii: ['Hawaii'],
  };
  const TZ_COLORS = { Eastern: '#2a78d6', Central: '#eb6834', Mountain: '#1baf7a', Pacific: '#6250d6', Alaska: '#e87ba4', Hawaii: '#eda100' };
  const CONFED = ['South Carolina','Mississippi','Florida','Alabama','Georgia','Louisiana','Texas','Virginia','Arkansas','North Carolina','Tennessee'];
  const BORDER = ['Missouri','Kentucky','Maryland','Delaware','West Virginia'];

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
        map.addSource('states', { type: 'geojson', data: window.US_STATES });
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
        map.addSource('sat', { type: 'raster', tileSize: 256, maxzoom: 19, attribution: 'Uydu: Esri, Maxar, Earthstar Geographics',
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
    const byName = (lists, colors, fallback = 'rgba(0,0,0,0)') => {
      const expr = ['match', ['get', 'name']];
      for (const [k, names] of Object.entries(lists)) expr.push(names, colors[k]);
      expr.push(fallback); return expr;
    };
    if (mode === 'regions') {
      color = ['match', ['get', 'region'], ...Object.entries(REGION_COLORS).flat(), '#999'];
      op = opt.highlight ? ['case', ['==', ['get', 'region'], opt.highlight], .75, .18] : .55; lineOp = .9;
    } else if (mode === 'region') {
      color = REGION_COLORS[opt.region] || '#b23a2e';
      // fades out at street level so city maps and pins stay readable
      op = ['interpolate', ['linear'], ['zoom'], 8, ['case', ['==', ['get', 'region'], opt.region], .22, 0], 11, 0];
      lineOp = ['interpolate', ['linear'], ['zoom'], 8, .6, 11, 0];
    } else if (mode === 'colonies') {
      color = '#2a78d6'; op = ['case', ['get', 'colony'], .65, 0]; lineOp = .8;
    } else if (mode === 'growth') {
      color = ['match', ['get', 'acq'], ...Object.entries(ACQ_COLORS).flatMap(([k, v]) => [+k, v]), '#999'];
      op = ['case', ['<=', ['get', 'acq'], opt.year], .65, 0]; lineOp = .8;
    } else if (mode === 'civilwar') {
      color = byName({ c: CONFED, b: BORDER }, { c: '#a0662d', b: '#eda100' }, '#2a78d6');
      op = ['case', ['==', ['get', 'name'], 'Alaska'], 0, ['==', ['get', 'name'], 'Hawaii'], 0, .6]; lineOp = .8;
    } else if (mode === 'game') {
      const hl = [...(opt.right ? [[opt.right, '#1baf7a']] : []), ...(opt.wrong ? [[opt.wrong, '#e34948']] : [])];
      color = hl.length ? ['match', ['get', 'name'], ...hl.flat(), '#9aa3ad'] : '#9aa3ad';
      op = hl.length ? ['match', ['get', 'name'], ...hl.flatMap(([n]) => [n, .8]), .25] : .25; lineOp = .9;
    } else if (mode === 'timezones') {
      color = byName(TZ, TZ_COLORS); op = .6; lineOp = .8;
    }
    map.setPaintProperty('states-fill', 'fill-color', color);
    map.setPaintProperty('states-fill', 'fill-opacity', op);
    map.setPaintProperty('states-line', 'line-opacity', lineOp);
  }

  function setTrail(flights) {
    map.getSource('trail')?.setData(fc(flights.map(f => line(legCoords(f)))));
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
    plane: { icon: null, label: 'Uçakla', color: '#b23a2e' },
    train: { icon: '<div style="font-size:26px">🚆</div>', label: 'Trenle', color: '#1f4e8c' },
    car:   { icon: '<div style="font-size:26px">🚗</div>', label: 'Arabayla', color: '#2c7a4b' },
    bus:   { icon: '<div style="font-size:26px">🚌</div>', label: 'Otobüsle', color: '#a0662d' },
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
  const VEHICLE = { plane: '✈️ Uçak', train: '🚆 Tren', car: '🚗 Araba', bus: '🚌 Otobüs' };
  function hud(show, o = {}) {
    const el = document.getElementById('trip-hud');
    if (!show) { el.hidden = true; return; }
    const h = (o.hours || 0) * o.p, hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    const total = o.hours ? `${Math.floor(o.hours)} sa${o.hours % 1 ? ' ' + Math.round(o.hours % 1 * 60) + ' dk' : ''}` : '';
    el.innerHTML = `<span class="veh">${VEHICLE[o.mode].split(' ')[0]}</span>
      <div><div class="t">⏱ ${hh} sa ${String(mm).padStart(2, '0')} dk</div><div class="s">${VEHICLE[o.mode].split(' ')[1]} · toplam ~${total}</div></div>
      <div><div class="t">${Math.round(o.km * o.p).toLocaleString('tr-TR')} km</div><div class="s">/ ${Math.round(o.km).toLocaleString('tr-TR')} km</div></div>
      <div class="bar"><i style="width:${o.p * 100}%"></i></div>`;
    el.hidden = false;
  }

  async function flight(f, cam, t) {
    const mode = f.mode || 'plane', M = MODES[mode];
    const coords = legCoords(f);
    const b = coords.reduce((bb, c) => bb.extend(c), new maplibregl.LngLatBounds(coords[0], coords[0]));
    caption(`${f.label}${mode !== 'plane' ? ' · ' + M.label : ''}${f.time ? ' · ' + f.time : ''}`);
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
  const scenes = {
    async bering(t) {
      await flyTo({ center: [-125, 35], zoom: 1.45 }, 1800);
      if (!alive(t)) return;
      caption('~20.000 yıl önce: Asya\'dan Amerika\'ya');
      const P = [[-260, 58], [-210, 66], [-168, 65.5], [-150, 64], [-128, 56]];
      const routes = [
        { coords: path([...P, [-118, 45], [-104, 35], [-90, 18], [-78, 5], [-70, -15], [-68, -40]]), color: '#a0662d', width: 3, icon: '👣' },
        { coords: path([...P, [-110, 52], [-95, 42], [-80, 38]]), color: '#a0662d', width: 3, icon: '👣' },
        { coords: path([[-150, 64], [-135, 59], [-125, 50], [-122, 40]]), color: '#d8a24a', width: 3 },
      ];
      pin([-169, 66], 'Bering Kara Köprüsü', { delay: 200 });
      await animateLines(routes, 6000, t);
    },
    async europeans(t) {
      await flyTo({ center: [-45, 32], zoom: 2.2 }, 1800);
      if (!alive(t)) return;
      caption('1492: Kolomb Atlantik\'i geçiyor');
      await animateLines([{ coords: path([[-6.9, 37.2], [-16, 28], [-74.5, 24.1]]), color: '#2a78d6', width: 3, icon: '⛵' }], 4000, t);
      if (!alive(t)) return;
      caption(null);
      await flyTo({ center: [-88, 37.5], zoom: 3.6 }, 2000);
    },
    async colonies(t) {
      setStates('colonies');
      await flyTo({ center: [-76, 38.5], zoom: 4.3 }, 1800);
      caption('Atlantik kıyısında 13 koloni');
    },
    async growth(t) {
      await flyTo({ center: [-98, 40], zoom: 2.9 }, 1500);
      const years = [[1776, 'Bağımsızlık: 13 koloni'], [1783, 'Paris Antlaşması'], [1803, 'Louisiana Satın Alımı'], [1819, 'Florida'], [1845, 'Teksas katılıyor'], [1846, 'Oregon'], [1848, 'Meksika Savaşı sonrası'], [1867, 'Alaska satın alındı'], [1898, 'Hawaii']];
      const badge = mover('<div class="year-badge">1776</div>', [-98, 51], '');
      for (const [y, txt] of years) {
        if (!alive(t)) return;
        setStates('growth', { year: y });
        badge.getElement().firstChild.textContent = y;
        caption(txt);
        if (y === 1867) await flyTo({ center: [-125, 50], zoom: 2.2 }, 1200);
        if (y === 1898) await flyTo({ center: [-130, 35], zoom: 2.2 }, 1200);
        await sleep(1800);
      }
      caption('Kıyıdan kıyıya bir ülke');
    },
    async civilwar(t) {
      setStates('civilwar');
      await flyTo({ center: [-90, 37], zoom: 3.6 }, 1800);
      caption('Mavi: Birlik (Kuzey) · Kahverengi: Konfederasyon (Güney) · Sarı: sınır eyaletleri');
    },
    async railroad(t) {
      await flyTo({ center: [-108, 40.5], zoom: 4.2 }, 1800);
      if (!alive(t)) return;
      caption('1869: İki tren hattı Utah\'ta buluşuyor');
      Sound.fx.whistle(); Sound.fx.chug(6);
      pin([-112.55, 41.62], 'Promontory Summit', { delay: 0 });
      await animateLines([
        { coords: path([[-95.94, 41.26], [-100.77, 41.13], [-104.82, 41.14], [-110.96, 41.27], [-112.55, 41.62]], 24), color: '#1f4e8c', width: 5, icon: '🚂' },
        { coords: path([[-121.49, 38.58], [-120.2, 39.33], [-117.73, 40.97], [-115.76, 40.83], [-112.55, 41.62]], 24), color: '#b23a2e', width: 5, icon: '🚂' },
      ], 6000, t);
      if (alive(t)) { caption('Altın çivi çakıldı: okyanustan okyanusa demiryolu'); Sound.fx.bell(660); }
    },
    async chicagofire(t) {
      await flyTo({ center: [-87.636, 41.893], zoom: 12.3, pitch: 40 }, 2200);
      if (!alive(t)) return;
      const origin = [-87.6418, 41.8692];
      pin(origin, '🔥 O\'Leary ahırı', { delay: 0 });
      caption('8 Ekim 1871: Yangın kuzeye yayılıyor');
      Sound.fx.crackle(7);
      const poly = [[-87.6418, 41.8692], [-87.630, 41.868], [-87.618, 41.876], [-87.612, 41.892], [-87.620, 41.912], [-87.628, 41.925], [-87.648, 41.925], [-87.652, 41.905], [-87.645, 41.888], [-87.648, 41.872]];
      const start = performance.now(), dur = 7000;
      await new Promise(resolve => {
        const frame = now => {
          if (!alive(t)) return resolve();
          const p = Math.min(1, (now - start) / dur);
          const ring = poly.map(([x, y]) => [origin[0] + (x - origin[0]) * p, origin[1] + (y - origin[1]) * p]);
          map.getSource('fire').setData(fc([{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[...ring, ring[0]]] } }]));
          p < 1 ? requestAnimationFrame(frame) : resolve();
        };
        requestAnimationFrame(frame);
      });
      if (alive(t)) caption('~9 km² yandı, ~100.000 kişi evsiz kaldı');
    },
    async revwar(t) {
      setStates('colonies');
      await flyTo({ center: [-74.5, 40.5], zoom: 5.2 }, 1600);
      await battles([
        { y: 'Nisan 1775', c: 'İlk kurşunlar: Lexington ve Concord', n: 'Lexington & Concord', ll: [-71.35, 42.46], cam: { center: [-72.5, 41.8], zoom: 6.2 } },
        { y: 'Haziran 1775', c: 'Bunker Hill: İngilizler kazanır ama ağır kayıp verir', n: 'Bunker Hill', ll: [-71.06, 42.376] },
        { y: 'Aralık 1776', c: 'Washington gece buzlu Delaware Nehri\'ni geçip Trenton\'ı basar', n: 'Trenton', ll: [-74.76, 40.22], cam: { center: [-74.6, 40.6], zoom: 7 }, move: [[-74.95, 40.32], [-74.86, 40.27], [-74.76, 40.22]], icon: '<div style="font-size:22px">🛶</div>', moveColor: '#1f4e8c' },
        { y: 'Ekim 1777', c: 'Saratoga: Dönüm noktası. Fransa Amerikalıların yanında savaşa girer', n: 'Saratoga', ll: [-73.64, 43.0], cam: { center: [-74.5, 41.8], zoom: 5.8 } },
        { y: '1777-78 kışı', c: 'Valley Forge: Açlık ve soğukla geçen kış, ordu disiplin kazanır', n: 'Valley Forge', ll: [-75.44, 40.10] },
        { y: 'Ekim 1781', c: 'Yorktown: Fransız donanması denizi kapatır, İngilizler teslim olur', n: 'Yorktown', ll: [-76.51, 37.24], cam: { center: [-76.2, 37.5], zoom: 6.6 }, move: [[-74.6, 36.4], [-75.6, 36.9], [-76.3, 37.15]], icon: '<div style="font-size:22px">⛵</div>', moveColor: '#2a78d6' },
      ], t);
      if (alive(t)) caption('1783: Paris Antlaşması. Bağımsızlık tanındı');
    },
    async civilbattles(t) {
      setStates('civilwar');
      await flyTo({ center: [-82, 36.5], zoom: 4.6 }, 1600);
      await battles([
        { y: 'Nisan 1861', c: 'Fort Sumter: Güney ateş açar, savaş başlar', n: 'Fort Sumter', ll: [-79.874, 32.752] },
        { y: 'Temmuz 1861', c: 'Bull Run: İlk büyük muharebe, kısa sürecek sanılan savaş uzar', n: 'Bull Run', ll: [-77.52, 38.81], cam: { center: [-77.8, 38.8], zoom: 6.5 } },
        { y: 'Eylül 1862', c: 'Antietam: ABD tarihinin tek günde en kanlı muharebesi', n: 'Antietam', ll: [-77.74, 39.47] },
        { y: 'Temmuz 1863', c: 'Gettysburg: General Lee kuzeye saldırır ve durdurulur. Savaşın dönüm noktası', n: 'Gettysburg', ll: [-77.23, 39.81], move: [[-78.4, 38.2], [-77.9, 38.9], [-77.6, 39.5], [-77.23, 39.81]], moveColor: '#a0662d', wait: 2600 },
        { y: 'Temmuz 1863', c: 'Vicksburg: Mississippi Nehri Kuzey\'in eline geçer, Güney ikiye bölünür', n: 'Vicksburg', ll: [-90.88, 32.35], cam: { center: [-86, 34.5], zoom: 4.9 } },
        { y: 'Kasım-Aralık 1864', c: 'Sherman\'ın Denize Yürüyüşü: Atlanta\'dan Savannah\'ya yakıp yıkarak', n: 'Savannah', ll: [-81.09, 32.08], move: [[-84.39, 33.75], [-83.23, 33.08], [-82.4, 32.6], [-81.09, 32.08]], moveColor: '#1f4e8c', moveMs: 3000 },
        { y: 'Nisan 1865', c: 'Appomattox: General Lee teslim olur. Savaş biter', n: 'Appomattox', ll: [-78.80, 37.38], cam: { center: [-80, 36], zoom: 5.4 }, wait: 1500 },
      ], t, { lineColor: '#1f4e8c', kind: 'cannon' });
      if (alive(t)) caption('600.000\'den fazla asker öldü. Kölelik kaldırıldı');
    },
    async regions(t) { setStates('regions'); await flyTo({ center: [-98, 39], zoom: 3.1 }, 1800); },
    async timezones(t) { setStates('timezones'); await flyTo({ center: [-105, 42], zoom: 2.7 }, 1800); },
    async pch(t) {
      await flyTo({ center: [-120.5, 35.5], zoom: 6.2, pitch: 30 }, 1800);
      if (!alive(t)) return;
      caption('Pasifik Kıyı Yolu (Highway 1)');
      await animateLines([{ coords: [[-117.16, 32.72], [-117.25, 32.85], [-117.38, 33.2], [-117.93, 33.62], [-118.4, 33.86], [-118.5, 34.02], [-119.2, 34.2], [-119.7, 34.42], [-120.47, 34.5], [-120.6, 34.9], [-120.64, 35.28], [-120.86, 35.37], [-121.1, 35.6], [-121.4, 35.9], [-121.9, 36.3], [-121.9, 36.6], [-122.0, 36.97], [-122.3, 37.2], [-122.5, 37.5], [-122.48, 37.8]], color: '#1f4e8c', width: 4, icon: '🚗' }], 6500, t);
    },
  };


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
    const keyed = GoogleView.hasKey();
    el.innerHTML = `<b>${s.n}</b><div class="sp-btns"><button data-a="bird">🦅 Kuşbakışı gör</button>${s.svPano ? '<button data-a="tele">✨ Işınlan</button>' : ''}${keyed ? '' : '<button data-a="sat">🛰 Uydu</button>'}</div>`;
    const popup = new maplibregl.Popup({ offset: 30, maxWidth: '280px', focusAfterOpen: false }).setDOMContent(el);
    el.querySelector('[data-a=bird]').onclick = () => { popup.remove(); keyed ? GoogleView.open3D(s) : birdsEye(s); };
    el.querySelector('[data-a=tele]')?.addEventListener('click', () => GoogleView.openStreetView(s));
    el.querySelector('[data-a=sat]')?.addEventListener('click', () => GoogleView.open3D(s));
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
    inner.innerHTML = c.f ? flagHtml(c) : c.a === 'field' ? Array.from({ length: 9 }, () => `<span>${c.e}</span>`).join('') : `<span>${c.e}</span>`;
    const tip = document.createElement('div'); tip.className = 'critter-tip';
    tip.innerHTML = `<b>${c.n}</b>${c.d ? `<span>${c.d}</span>` : ''}${c.s ? '<i>🔊 dokun</i>' : ''}`;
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
    if (page.mapScene && scenes[page.mapScene]) await scenes[page.mapScene](t);
    if (!alive(t)) return;
    const pinList = page.pinsFrom === 'transit' ? Widgets.TRANSIT_PINS : (page.pins || []);
    pinList.forEach((p, i) => pin(p.ll, p.n, { delay: i * 120, cls: p.cls || '' }));
    (page.spots || []).forEach((s, i) => spot(s, 200 + i * 120));
    (page.critters || []).forEach((c, i) => critter(c, 400 + i * 150));
    if (page.tribes) tribes(page.tribes, page.tribeAreas || {});
  }

  return { init, apply, openSpot, birdOff, setStates, onStateClick: fn => { stateClick = fn; }, setTrail, flyTo, cancel, get map() { return map; }, REGION_COLORS, ACQ_COLORS, TZ_COLORS };
})();
