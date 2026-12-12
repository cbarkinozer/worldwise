// Page engine: country tabs + lazy loader, hash router (#/<country>/<page>), page rendering,
// progress + passport stamps per country (localStorage), table of contents.
const Loader = (() => {
  // globals a country's data files define; snapshotted per country so switching back needs no download
  const KEYS = ['CONF', 'WDATA', 'SCENES', 'STATE_MODES', 'GEO', 'ROUTES', 'IMAGES', 'AUDIO', 'MEDIA', 'PAGES', 'PAGE_TEXT'];
  const cache = {};
  const script = src => new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = `${src}?v=${window.WW_V || ''}`; s.async = false;  // parallel download, in-order execution
    s.onload = () => { s.remove(); res(); }; s.onerror = () => { s.remove(); rej(new Error(src)); };
    document.head.appendChild(s);
  });
  // overlay translated text (data/<code>/text-<lang>.js: { pageId: { title, body, cards: [{t, d}], ... } })
  function overlay(dst, src) {
    for (const [k, v] of Object.entries(src)) {
      if (Array.isArray(v) && Array.isArray(dst[k])) v.forEach((x, i) => { x && typeof x === 'object' && dst[k][i] && typeof dst[k][i] === 'object' && !Array.isArray(x) ? overlay(dst[k][i], x) : x != null && (dst[k][i] = x); });
      else if (v && typeof v === 'object' && !Array.isArray(v) && dst[k] && typeof dst[k] === 'object') overlay(dst[k], v);
      else dst[k] = v;
    }
  }
  async function load(meta, lang) {
    const key = `${meta.code}:${lang}`;
    if (!cache[key]) {
      KEYS.forEach(k => { window[k] = undefined; });
      const files = meta.files.map(f => `data/${meta.code}/${f}.js`);
      if (lang !== meta.langs[0]) files.push(`data/${meta.code}/text-${lang}.js`);
      await Promise.all(files.map(script));
      if (window.PAGE_TEXT) window.PAGES.forEach(p => window.PAGE_TEXT[p.id] && overlay(p, window.PAGE_TEXT[p.id]));
      cache[key] = Object.fromEntries(KEYS.map(k => [k, window[k]]));
    }
    KEYS.forEach(k => { window[k] = cache[key][k]; });
    ['IMAGES', 'AUDIO', 'MEDIA', 'ROUTES', 'WDATA'].forEach(k => { window[k] = window[k] || {}; });
  }
  return { load };
})();

const App = (() => {
  const $ = s => document.querySelector(s);
  const COUNTRIES = window.COUNTRIES;
  let C = null, PAGES = [], STAMPS = [], cur = -1, mapReady = null, switching = 0;
  const state = { seen: new Set(), stamps: new Set(), last: null };
  const conf = () => window.CONF || {};
  const storeKey = () => conf().storageKey || `ww-${C.code}-state`;

  function loadState() {
    state.seen.clear(); state.stamps.clear(); state.last = null;
    try {
      const s = JSON.parse(localStorage.getItem(storeKey()) || '{}');
      (s.seen || []).forEach(x => state.seen.add(x));
      (s.stamps || []).forEach(x => state.stamps.add(x));
      state.last = s.last || null;
    } catch (e) { /* storage unavailable: progress just isn't remembered */ }
  }
  const save = () => {
    try { localStorage.setItem(storeKey(), JSON.stringify({ seen: [...state.seen], stamps: [...state.stamps], last: state.last })); } catch (e) { /* ignore */ }
  };

  const modeIcon = m => T('mode.icon.' + (m || 'plane'));
  const modeName = m => T('mode.' + (m || 'plane'));
  const tripModes = f => f.segments ? [...new Set(f.segments.map(s => s.mode))] : [f.mode || 'plane'];
  const tripIcons = f => tripModes(f).filter(m => m !== 'walk').map(modeIcon).join(' ');
  const flagSvg = c => `<svg class="flag-svg" viewBox="0 0 30 20" aria-hidden="true">${c.svg}</svg>`;

  function credit(m, n = 60) { return m.artist.length > n ? m.artist.slice(0, n) + '…' : m.artist; }
  function imgTag(key, cls = '') {
    if (key && key.startsWith('ai_')) {  // optional AI-generated image: shown only if img/ai/<key>.jpg exists
      return `<figure class="${cls}" style="margin:0"><img src="img/ai/${key}.jpg" alt="" loading="lazy" onerror="this.closest('figure').remove()"><div class="credit">${T('img.ai')}</div></figure>`;
    }
    const m = (window.IMAGES || {})[key];
    if (!m) return '';
    return `<figure class="${cls}" style="margin:0"><img src="${m.src}" alt="${m.article}" loading="lazy"><div class="credit">${T('img.photo')}: <a href="${m.page}" target="_blank" rel="noopener">${credit(m)}</a> · ${m.license}</div></figure>`;
  }

  // looping muted clip from Wikimedia Commons; phones that can't play WebM (some iPhones) get nothing instead of a black box
  const canWebm = !!document.createElement('video').canPlayType('video/webm');
  function videoTag(v, posterKey) {
    const m = (window.MEDIA || {})[v.k];
    if (!m || !canWebm) return '';
    const poster = posterKey && (window.IMAGES || {})[posterKey];
    return `<figure class="vid"><video src="${m.src}" ${poster ? `poster="${poster.src}"` : ''} autoplay muted loop playsinline preload="${innerWidth < 820 ? 'metadata' : 'auto'}" onerror="this.closest('figure').remove()"></video><figcaption>${v.c}</figcaption><div class="credit">${T('video')}: <a href="${m.page}" target="_blank" rel="noopener">${credit(m, 50)}</a> · ${m.license} · Wikimedia Commons</div></figure>`;
  }

  // "Şehir künyesi": key numbers + tabs (people, faith, sport, food). US cities add a census origins bar (c.eth).
  function cityFile(c) {
    const CF = conf().city || {};
    const tabs = CF.tabs || ['👥', '🕌', '🏟️', '🍽️'];
    const pic = tab => {
      const [k, cap] = (c.imgs || {})[tab] || [];
      const m = k && (window.IMAGES || {})[k];
      if (!m) return '';
      return `<figure class="cf-pic"><img src="${m.src}" alt="${cap}" loading="lazy"><figcaption><b>${cap}</b><span>${T('img.photo')}: <a href="${m.page}" target="_blank" rel="noopener">${credit(m, 40)}</a> · ${m.license}</span></figcaption></figure>`;
    };
    let people = c.people ? `<p>${c.people}</p>` : '';
    if (c.eth && CF.eth) {
      const ETH = CF.eth, eth = [...c.eth]; eth.push(Math.max(0, 100 - eth.reduce((a, b) => a + b, 0)));
      people = `<div class="eth-bar">${eth.map((v, i) => v ? `<i style="flex:${v};background:${ETH[i][1]}" title="${ETH[i][0]}: %${v}"></i>` : '').join('')}</div>
        <ul class="legend eth-legend">${eth.map((v, i) => `<li><i style="background:${ETH[i][1]}"></i>${ETH[i][0]}<span class="pct">%${v}</span></li>`).join('')}</ul>
        ${c.ethNote ? `<p>${c.ethNote}</p>` : ''}<p class="muted">${CF.ethSource || ''}</p>`;
    }
    const facts = c.facts || [[c.pop, T('city.pop')], [c.metro, T('city.metro')], [c.state, CF.stateLabel], [c.tz, CF.tzLabel]];
    return `<div class="cityfile"><div class="cf-head">${T('city.title')}: ${c.name}</div>
      <div class="cf-facts">${facts.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join('')}</div>
      <div class="city-tabs"><button class="on" data-pane="eth">${tabs[0]}</button><button data-pane="rel">${tabs[1]}</button><button data-pane="spor">${tabs[2]}</button><button data-pane="food">${tabs[3]}</button></div>
      <div class="city-pane" data-pane="eth">${pic('eth')}${people}</div>
      <div class="city-pane" data-pane="rel" hidden>${pic('rel')}<p>${c.rel}</p></div>
      <div class="city-pane" data-pane="spor" hidden>${pic('spor')}<ul class="teams">${c.sports.map(s => `<li>${s}</li>`).join('')}</ul></div>
      <div class="city-pane" data-pane="food" hidden>${pic('food')}<p>${c.food}</p></div></div>`;
  }

  function toast(msg, ms = 2600) {
    const t = $('#toast'); t.innerHTML = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, ms);
  }

  // section music plays only on the section's first page; explicit page.music wins (null = silence)
  const musicFor = p => {
    if ('music' in p) return p.music || null;
    const i = PAGES.indexOf(p);
    return i === 0 || PAGES[i - 1].part !== p.part ? (conf().partMusic || {})[p.part] || null : null;
  };

  function award(stamp) {
    const s = typeof stamp === 'string' ? STAMPS.find(x => x.id === stamp) : stamp;
    if (!s || state.stamps.has(s.id)) return;
    state.stamps.add(s.id); save(); updateChrome(); Sound.fx.stamp();
    toast(T('stamp.new', { e: s.e, label: s.label }));
  }

  function render(p) {
    const el = $('#page');
    let h = '';
    if (p.type === 'cover') {
      const resume = state.last && state.last !== p.id;
      h = `<div class="cover"><div class="big-emoji">${conf().coverEmoji || ''}</div><div class="kicker">${p.kicker || T('cover.kicker')}</div><h1>${p.title}</h1><p class="lead">${p.lead}</p>
        ${(p.body || []).map(x => `<p>${x}</p>`).join('')}
        <button class="start" id="start-btn">${resume ? T('cover.resume') : T('cover.start')}</button>
        ${resume ? `<p><button class="chip" id="restart-btn">${T('cover.restart')}</button></p>` : ''}</div>`;
    } else {
      h += `<div class="kicker">${p.kicker || p.part}</div><h1 class="page-title">${p.title}</h1>`;
      if (p.lead) h += `<p class="lead">${p.lead}</p>`;
      if (p.image) h += imgTag(p.image, 'hero');
      if (p.aiImage) h += imgTag(p.aiImage, 'hero');
      if (p.flight && p.flight.why) h += `<div class="trip"><b>${modeIcon(p.flight.mode)} ${T('trip.how')} ${modeName(p.flight.mode)}${p.flight.time ? ' · ' + p.flight.time : ''}</b><span>${p.flight.why}</span></div>`;
      if (p.flight && conf().journeyControls) {
        if (p.flight.segments) h += `<div class="trip"><b>${p.flight.label}</b><span>${p.flight.segments.map(s => s.mode === 'walk' ? 'Aktarma' : modeName(s.mode)).join(' → ')}</span></div>`;
        h += `<button class="chip" id="replay-trip">${tripIcons(p.flight)} Rotayı oynat${p.flight.segments ? '' : ' · ' + p.flight.label}</button>`;
      }
      if (p.video) h += videoTag(p.video, p.image || (p.cards || []).find(c => c.img)?.img);
      if (p.scene) h += `<div data-scene="${p.scene}"></div>`;
      if (p.facts) h += `<div class="facts">${p.facts.map(([v, l]) => `<div class="fact"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>`;
      if (p.body) h += `<div class="body">${p.body.map(x => `<p>${x}</p>`).join('')}</div>`;
      (p.widgets || []).forEach((w, i) => { if (w.before !== false) h += `<div data-w="${i}"></div>`; });
      if (p.cards) h += `<div class="cards">${p.cards.map(c => {
        const m = c.img && (window.IMAGES || {})[c.img];
        return `<div class="card ${m ? '' : 'noimg'}">${m ? `<img src="${m.src}" alt="${c.t}" loading="lazy" title="${T('img.photo')}: ${m.artist.replace(/"/g, '')} · ${m.license}">` : ''}<div class="c-body"><h4>${c.t}</h4><p>${c.d}</p></div></div>`;
      }).join('')}</div>`;
      if (p.spots) h += `<div class="spots-box"><div class="sb-head">${T('spots.title')}</div><p class="muted">${T('spots.hint')}</p><div class="chips">${p.spots.map((s, i) => `<span class="spot-pair"><button class="chip spot-chip" data-spot="${i}">📍 ${s.n}</button>${conf().journeyControls && s.svPano ? `<button class="chip tele" data-teleport="${i}" aria-label="${s.n} · ${T('spot.tele')}">✨ ${T('spot.tele')}</button>` : ''}</span>`).join('')}</div></div>`;
      if (p.critters) h += `<p class="critter-hint">${T('critters.hint', { e: [...new Set(p.critters.map(c => c.e).filter(Boolean))].slice(0, 6).join(' ') })}</p>`;
      if (p.city) h += cityFile(p.city);
      if (p.culture) h += `<div class="culture"><div class="c-tag">${p.culture.tag || T('culture.tag')}</div><h4>${p.culture.t}</h4>${p.culture.d.map(x => `<p>${x}</p>`).join('')}${p.culture.img ? imgTag(p.culture.img) : ''}</div>`;
      if (p.tip) h += `<div class="trtip"><b>${conf().tipLabel || T('tip.label')}</b> ${p.tip}</div>`;
      if (p.safety) h += `<div class="night"><b>${T('safety.label')}</b> ${p.safety}</div>`;
      if (p.night) h += `<div class="night"><b>${T('night.label')}</b> ${p.night}</div>`;
      if (p.quiz) h += '<div data-quiz></div>';
      if (p.outro) h += `<p class="muted" style="margin-top:16px">${p.outro}</p>`;
      if (p.yt) h += `<div class="yt"><div class="yt-head">${T('yt.title')} <span>${p.yt.t}</span></div><button class="yt-thumb" data-yt="${p.yt.id}" aria-label="${T('yt.play')}"><img src="https://i.ytimg.com/vi/${p.yt.id}/hqdefault.jpg" alt="" loading="lazy"><i>▶</i></button><div class="credit">${T('yt.credit')}</div></div>`;
      const nx = PAGES[PAGES.indexOf(p) + 1];
      if (nx) h += `<button class="next-card" id="next-card"><span>${T('next.card')} ${nx.flight ? tripIcons(nx.flight) : '→'}</span><b>${nx.tocTitle || nx.title}</b></button>`;
    }
    el.innerHTML = h;
    el.classList.remove('reveal'); void el.offsetWidth; el.classList.add('reveal');
    [...el.children].forEach((c, i) => c.style.animationDelay = `${Math.min(i, 10) * 70}ms`);

    el.querySelectorAll('[data-scene]').forEach(n => Scenes.mount(n, n.dataset.scene));
    el.querySelectorAll('[data-w]').forEach(n => Widgets.mount(n, p.widgets[+n.dataset.w]));
    const qz = el.querySelector('[data-quiz]');
    if (qz) Widgets.mount(qz, { type: 'quiz', items: p.quiz, stamp: p.stamp });
    el.querySelectorAll('[data-spot]').forEach(b => b.onclick = () => MapCtl.openSpot(+b.dataset.spot));
    el.querySelectorAll('[data-teleport]').forEach(b => b.onclick = () => GoogleView.openStreetView(p.spots[+b.dataset.teleport]));
    const replay = el.querySelector('#replay-trip');
    if (replay) replay.onclick = async () => {
      const country = C.code, index = cur;
      replay.disabled = true;
      try {
        await mapReady;
        if (country !== C.code || index !== cur) return;
        MapCtl.setTrail(trailUpTo(index - 1));
        await MapCtl.apply(p, p, true);
        if (country === C.code && index === cur) MapCtl.setTrail(trailUpTo(index));
      } finally {
        replay.disabled = false;
      }
    };
    el.querySelectorAll('[data-yt]').forEach(b => b.onclick = () => {
      Sound.hush();
      b.outerHTML = `<div class="yt-frame"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen title="YouTube"></iframe></div>`;
    });
    el.querySelectorAll('.city-tabs button').forEach(b => b.onclick = () => {
      const box = b.closest('.cityfile');
      box.querySelectorAll('.city-tabs button').forEach(x => x.classList.toggle('on', x === b));
      box.querySelectorAll('.city-pane').forEach(x => x.hidden = x.dataset.pane !== b.dataset.pane);
    });
    const nc = el.querySelector('#next-card');
    if (nc) nc.onclick = () => go(cur + 1);
    const sb = el.querySelector('#start-btn');
    if (sb) sb.onclick = () => go(state.last && state.last !== p.id ? Math.max(1, PAGES.findIndex(x => x.id === state.last)) : 1);
    const rb = el.querySelector('#restart-btn');
    if (rb) rb.onclick = () => go(1);
  }

  function updateChrome() {
    const p = PAGES[cur];
    if (!p) return;
    $('#part-label').textContent = p.part || '';
    $('#progress-bar').style.width = `${cur / (PAGES.length - 1) * 100}%`;
    $('#page-num').textContent = `${cur + 1} / ${PAGES.length}`;
    $('#prev-btn').disabled = cur === 0;
    $('#next-btn').disabled = cur === PAGES.length - 1;
    const nx = PAGES[cur + 1], pv = PAGES[cur - 1];
    $('#next-btn').innerHTML = nx ? `<small>${nx.flight ? T('next.stop') + ' ' + tripIcons(nx.flight) : T('next.fwd')}</small><span>${nx.tocTitle || nx.title}</span>` : `<span>${T('end')}</span>`;
    $('#prev-btn').innerHTML = pv ? `<small>${T('prev.back')}</small><span>${pv.tocTitle || pv.title}</span>` : '<span>←</span>';
    $('#stamp-count').textContent = state.stamps.size;
  }

  function trailUpTo(i) {
    const segs = [];
    for (let k = 0; k <= i; k++) if (PAGES[k].flight && PAGES[k].trail !== false) segs.push(PAGES[k].flight);
    return segs;
  }

  function go(i, fromHash = false) {
    if (i < 0 || i >= PAGES.length || i === cur) return;
    const prev = PAGES[cur], forward = i === cur + 1;
    cur = i;
    const p = PAGES[i];
    // pushState so the phone's back button (Android) steps back a page instead of leaving the site
    if (!fromHash) history.pushState(null, '', `#/${C.code}/${p.id}`);
    state.seen.add(p.id); if (i > 0) state.last = p.id; save();
    window.va?.('pageview', { route: `/${C.code}/${p.id}`, path: `/${C.code}/${p.id}` });  // hash routes are invisible to auto-tracking
    Sound.cut();
    Sound.music(musicFor(p));
    MapCtl.onStateClick(null);  // cleared before render so a page's widget can register its own handler
    render(p);
    updateChrome();
    $('#panel').scrollTop = 0;
    const code = C.code;
    mapReady.then(() => {
      if (cur !== i || C.code !== code) return;
      MapCtl.setTrail(trailUpTo(forward ? i - 1 : i));
      return MapCtl.apply(p, prev, forward).then(() => { if (cur === i && C.code === code) MapCtl.setTrail(trailUpTo(i)); });
    });
    if (!$('#toc').hidden) buildToc();
    clearTimeout(go._pf); go._pf = setTimeout(() => prefetch(PAGES[i + 1]), 2500);
  }

  // while the reader looks at this page, quietly warm the browser cache with the next page's music and photos
  const prefetched = new Set();
  function prefetch(p) {
    if (!p) return;
    const urls = [];
    const m = p.music && ((window.MEDIA || {})[p.music] || (window.AUDIO || {})[p.music]);
    if (m) urls.push(m.src);
    [p.image, ...(p.cards || []).map(c => c.img)].forEach(k => { const im = k && (window.IMAGES || {})[k]; if (im) urls.push(im.src); });
    urls.filter(u => !/^https?:/.test(u) && !prefetched.has(u)).forEach(u => {
      prefetched.add(u);
      const l = document.createElement('link'); l.rel = 'prefetch'; l.href = u; document.head.appendChild(l);
    });
  }

  function buildToc() {
    let h = '', part = null;
    PAGES.forEach((p, i) => {
      if (p.part !== part) { part = p.part; h += `<h5>${part}</h5>`; }
      h += `<button data-i="${i}" class="${i === cur ? 'cur' : ''} ${state.seen.has(p.id) ? 'seen' : ''}">${p.tocTitle || p.title}</button>`;
    });
    $('#toc-list').innerHTML = h;
    $('#toc-list').querySelectorAll('button').forEach(b => b.onclick = () => { $('#toc').hidden = true; go(+b.dataset.i); });
  }

  // ---------- countries ----------
  const cname = c => c.name[I18N.lang] || c.name.tr;
  function renderTabs() {
    const ready = COUNTRIES.filter(c => !c.soon), soon = COUNTRIES.filter(c => c.soon);
    $('#country-tabs').innerHTML = ready.map(c => `<button class="ctab ${C && c.code === C.code ? 'on' : ''}" data-c="${c.code}" title="${cname(c)}" aria-label="${cname(c)}">${flagSvg(c)}<span>${cname(c)}</span></button>`).join('')
      + `<button class="ctab more" id="country-more" title="${T('countries.menu')}" aria-label="${T('countries.menu')}">🌍</button>`;
    $('#country-menu').innerHTML = `<div class="cm-head">${T('countries.menu')}</div>` + [...ready, ...soon].map(c =>
      `<button data-c="${c.code}" class="${c.soon ? 'soon' : ''} ${C && c.code === C.code ? 'on' : ''}">${flagSvg(c)}<span>${cname(c)}</span>${c.soon ? `<small>${T('countries.soon')}</small>` : ''}</button>`).join('');
    document.querySelectorAll('#country-tabs [data-c], #country-menu [data-c]').forEach(b => b.onclick = () => {
      $('#country-menu').hidden = true;
      const c = COUNTRIES.find(x => x.code === b.dataset.c);
      if (c.soon) return toast(T('countries.soonToast', { flag: flagSvg(c), name: cname(c) }));
      if (C && c.code === C.code) return;
      const last = (() => { try { return JSON.parse(localStorage.getItem(c.code === 'us' ? 'kka-state' : `ww-${c.code}-state`) || '{}').last; } catch (e) { return null; } })();
      setCountry(c.code, last || null);
    });
    $('#country-more').onclick = e => { e.stopPropagation(); $('#country-menu').hidden = !$('#country-menu').hidden; };
  }

  async function setCountry(code, pageId, fromHash = false) {
    const meta = COUNTRIES.find(c => c.code === code && !c.soon) || COUNTRIES[0];
    const lang = meta.langs.includes(I18N.pref()) ? I18N.pref() : meta.langs[0];
    if (C && C.code === meta.code && I18N.lang === lang) return go(indexOf(pageId), fromHash);
    const my = ++switching;
    document.body.classList.add('loading');
    Sound.music(null);
    try { await Loader.load(meta, lang); }
    catch (e) { console.error(e); document.body.classList.remove('loading'); toast(T('load.fail'), 6000); return; }
    if (my !== switching) return;  // another tab was clicked meanwhile
    document.body.classList.remove('loading');
    C = meta; PAGES = window.PAGES; STAMPS = PAGES.filter(p => p.stamp).map(p => p.stamp); cur = -1;
    I18N.set(lang);
    try { localStorage.setItem('ww-country', meta.code); } catch (e) { /* ignore */ }
    loadState();
    document.title = conf().title || 'worldwise';
    document.querySelector('meta[name=description]')?.setAttribute('content', conf().description || '');
    renderTabs();
    $('#toc').hidden = true;
    mapReady.then(() => MapCtl.setCountry());
    const i = indexOf(pageId);
    if (!fromHash || PAGES[i].id !== pageId) history.replaceState(null, '', `#/${C.code}/${PAGES[i].id}`);
    go(i, true);
  }
  const indexOf = id => Math.max(0, PAGES.findIndex(p => p.id === id));

  // #/<country>/<page>; old single-country links (#/<page>) belong to the US guide
  function parseHash() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts.length && COUNTRIES.some(c => c.code === parts[0] && !c.soon)) return [parts[0], parts[1] || null];
    if (parts.length) return ['us', parts[0]];
    let last = null; try { last = localStorage.getItem('ww-country'); } catch (e) { /* ignore */ }
    return [last || 'us', null];
  }

  function start() {
    I18N.set(I18N.pref());
    $('#prev-btn').onclick = () => go(cur - 1);
    $('#next-btn').onclick = () => go(cur + 1);
    const setBtn = (id, on) => $(id).classList.toggle('off', !on);
    setBtn('#music-btn', Sound.musicOn); setBtn('#sfx-btn', Sound.sfxOn);
    $('#music-btn').onclick = () => setBtn('#music-btn', Sound.toggleMusic());
    $('#sfx-btn').onclick = () => setBtn('#sfx-btn', Sound.toggleSfx());
    $('#toc-btn').onclick = () => { buildToc(); $('#toc').hidden = false; };
    $('#toc-close').onclick = () => $('#toc').hidden = true;
    $('#passport-btn').onclick = () => go(indexOf(conf().passportPage || 'pasaport'));
    document.addEventListener('click', e => { if (!e.target.closest('#country-menu')) $('#country-menu').hidden = true; });
    document.addEventListener('keydown', e => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || !$('#modal').hidden) return;
      if (e.key === 'ArrowRight') go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    });
    window.addEventListener('hashchange', () => { const [c, id] = parseHash(); setCountry(c, id, true); });
    mapReady = MapCtl.init();  // page renders as soon as its data arrives; map work waits for the style
    const [c, id] = parseHash();
    setCountry(c, id, true);
  }

  return { start, award, imgTag, state, go, toast, get STAMPS() { return STAMPS; }, get country() { return C; } };
})();
App.start();
