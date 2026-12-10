// Page engine: hash router, page rendering, progress + passport stamps (localStorage), table of contents.
const App = (() => {
  const PAGES = window.PAGES;
  const $ = s => document.querySelector(s);
  const STAMPS = PAGES.filter(p => p.stamp).map(p => p.stamp);
  const state = { seen: new Set(), stamps: new Set(), last: null };
  let cur = -1, mapReady = null;

  try {
    const s = JSON.parse(localStorage.getItem('kka-state') || '{}');
    (s.seen || []).forEach(x => state.seen.add(x));
    (s.stamps || []).forEach(x => state.stamps.add(x));
    state.last = s.last || null;
  } catch (e) { /* storage unavailable: progress just isn't remembered */ }
  const save = () => {
    try { localStorage.setItem('kka-state', JSON.stringify({ seen: [...state.seen], stamps: [...state.stamps], last: state.last })); } catch (e) { /* ignore */ }
  };

  const MODE_ICON = { plane: '✈️', train: '🚆', car: '🚗', bus: '🚌' };
  const MODE_NAME = { plane: 'Uçak', train: 'Tren', car: 'Araba', bus: 'Otobüs' };

  function imgTag(key, cls = '') {
    if (key && key.startsWith('ai_')) {  // optional AI-generated image: shown only if img/ai/<key>.jpg exists
      return `<figure class="${cls}" style="margin:0"><img src="img/ai/${key}.jpg" alt="" loading="lazy" onerror="this.closest('figure').remove()"><div class="credit">Yapay zekâ ile üretilmiş temsilî görsel</div></figure>`;
    }
    const m = (window.IMAGES || {})[key];
    if (!m) return '';
    const artist = m.artist.length > 60 ? m.artist.slice(0, 60) + '…' : m.artist;
    return `<figure class="${cls}" style="margin:0"><img src="${m.src}" alt="${m.article}" loading="lazy"><div class="credit">Foto: <a href="${m.page}" target="_blank" rel="noopener">${artist}</a> · ${m.license}</div></figure>`;
  }

  function toast(msg, ms = 2600) {
    const t = $('#toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, ms);
  }

  // music: page.music (null = silence) overrides the section default
  const PART_MUSIC = {
    'Kalkış': 'america', 'Bölüm 1 · Temeller': 'ragtime', 'Bölüm 2 · Tarih': null,
    'Durak 1 · New York': 'rhapsody', 'Durak 2 · New England': 'yankee', 'Durak 3 · Orta Atlantik': 'fife',
    'Durak 4 · Güney': 'livery', 'Durak 5 · Teksas': 'yellowrose', 'Durak 6 · Orta Batı': 'tigerrag',
    'Durak 7 · Kayalık Dağlar': 'homerange', 'Durak 8 · Güneybatı': 'redriver', 'Durak 9 · Batı Kıyısı': 'california',
    'Bölüm 4 · Günlük Hayat': 'ragtime', 'Bölüm 5 · Kültür ve Bayramlar': 'broadway', 'Final': 'america',
  };
  // section music plays only on the section's first page; explicit page.music wins
  const musicFor = p => {
    if ('music' in p) return p.music || null;
    const i = PAGES.indexOf(p);
    return i === 0 || PAGES[i - 1].part !== p.part ? PART_MUSIC[p.part] || null : null;
  };

  function award(stamp) {
    const s = typeof stamp === 'string' ? STAMPS.find(x => x.id === stamp) : stamp;
    if (!s || state.stamps.has(s.id)) return;
    state.stamps.add(s.id); save(); updateChrome(); Sound.fx.stamp();
    toast(`${s.e} Pasaportuna yeni damga: ${s.label}!`);
  }

  function render(p) {
    const el = $('#page');
    let h = '';
    if (p.type === 'cover') {
      h = `<div class="cover"><div class="big-emoji">🗽✈️🌉</div><div class="kicker">Görsel bir öğrenme yolculuğu</div><h1>${p.title}</h1><p class="lead">${p.lead}</p>
        ${(p.body || []).map(x => `<p>${x}</p>`).join('')}
        <button class="start" id="start-btn">${state.last && state.last !== p.id ? 'Kaldığın yerden devam et →' : 'Yolculuğa başla →'}</button>
        ${state.last && state.last !== p.id ? '<p><button class="chip" id="restart-btn">Baştan başla</button></p>' : ''}</div>`;
    } else {
      h += `<div class="kicker">${p.kicker || p.part}</div><h1 class="page-title">${p.title}</h1>`;
      if (p.lead) h += `<p class="lead">${p.lead}</p>`;
      if (p.image) h += imgTag(p.image, 'hero');
      if (p.aiImage) h += imgTag(p.aiImage, 'hero');
      if (p.flight && p.flight.why) h += `<div class="trip"><b>${MODE_ICON[p.flight.mode || 'plane']} Nasıl gittik? ${MODE_NAME[p.flight.mode || 'plane']}${p.flight.time ? ' · ' + p.flight.time : ''}</b><span>${p.flight.why}</span></div>`;
      if (p.scene) h += `<div data-scene="${p.scene}"></div>`;
      if (p.facts) h += `<div class="facts">${p.facts.map(([v, l]) => `<div class="fact"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>`;
      if (p.body) h += `<div class="body">${p.body.map(x => `<p>${x}</p>`).join('')}</div>`;
      (p.widgets || []).forEach((w, i) => { if (w.before !== false) h += `<div data-w="${i}"></div>`; });
      if (p.cards) h += `<div class="cards">${p.cards.map(c => {
        const m = c.img && (window.IMAGES || {})[c.img];
        return `<div class="card ${m ? '' : 'noimg'}">${m ? `<img src="${m.src}" alt="${c.t}" loading="lazy" title="Foto: ${m.artist.replace(/"/g, '')} · ${m.license}">` : ''}<div class="c-body"><h4>${c.t}</h4><p>${c.d}</p></div></div>`;
      }).join('')}</div>`;
      if (p.spots) h += `<div class="spots">${p.spots.map((s, i) => `<div class="spot"><b>📍 ${s.n}</b><button class="b3d" data-s="${i}">🛰 3D gör</button><button class="bsv" data-sv="${i}">🚶 İçeri gir</button></div>`).join('')}</div>`;
      if (p.culture) h += `<div class="culture"><div class="c-tag">Kültür kutusu</div><h4>${p.culture.t}</h4>${p.culture.d.map(x => `<p>${x}</p>`).join('')}${p.culture.img ? imgTag(p.culture.img) : ''}</div>`;
      if (p.tip) h += `<div class="trtip"><b>Türk gözüyle:</b> ${p.tip}</div>`;
      if (p.quiz) h += '<div data-quiz></div>';
      if (p.outro) h += `<p class="muted" style="margin-top:16px">${p.outro}</p>`;
    }
    el.innerHTML = h;
    el.classList.remove('reveal'); void el.offsetWidth; el.classList.add('reveal');
    [...el.children].forEach((c, i) => c.style.animationDelay = `${Math.min(i, 10) * 70}ms`);

    el.querySelectorAll('[data-scene]').forEach(n => Scenes.mount(n, n.dataset.scene));
    el.querySelectorAll('[data-w]').forEach(n => Widgets.mount(n, p.widgets[+n.dataset.w]));
    const qz = el.querySelector('[data-quiz]');
    if (qz) Widgets.mount(qz, { type: 'quiz', items: p.quiz, stamp: p.stamp });
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => GoogleView.open3D(p.spots[+b.dataset.s]));
    el.querySelectorAll('[data-sv]').forEach(b => b.onclick = () => GoogleView.openStreetView(p.spots[+b.dataset.sv]));
    const sb = el.querySelector('#start-btn');
    if (sb) sb.onclick = () => go(state.last && state.last !== p.id ? PAGES.findIndex(x => x.id === state.last) : 1);
    const rb = el.querySelector('#restart-btn');
    if (rb) rb.onclick = () => go(1);
  }

  function updateChrome() {
    const p = PAGES[cur];
    $('#part-label').textContent = p.part || '';
    $('#progress-bar').style.width = `${cur / (PAGES.length - 1) * 100}%`;
    $('#page-num').textContent = `${cur + 1} / ${PAGES.length}`;
    $('#prev-btn').disabled = cur === 0;
    $('#next-btn').disabled = cur === PAGES.length - 1;
    const nf = PAGES[cur + 1]?.flight;
    $('#next-btn').textContent = nf ? `Sonraki durak ${MODE_ICON[nf.mode || 'plane']}` : 'İleri →';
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
    if (!fromHash) history.replaceState(null, '', `#/${p.id}`);
    state.seen.add(p.id); if (i > 0) state.last = p.id; save();
    Sound.cut();
    Sound.music(musicFor(p));
    MapCtl.onStateClick(null);  // cleared before render so a page's widget can register its own handler
    render(p);
    updateChrome();
    $('#panel').scrollTop = 0;
    mapReady.then(() => {
      if (cur !== i) return;
      MapCtl.setTrail(trailUpTo(forward ? i - 1 : i));
      return MapCtl.apply(p, prev, forward).then(() => { if (cur === i) MapCtl.setTrail(trailUpTo(i)); });
    });
    if (!$('#toc').hidden) buildToc();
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

  function fromHash() {
    const id = location.hash.replace(/^#\/?/, '');
    const i = PAGES.findIndex(p => p.id === id);
    return i >= 0 ? i : 0;
  }

  function start() {
    $('#prev-btn').onclick = () => go(cur - 1);
    $('#next-btn').onclick = () => go(cur + 1);
    const setBtn = (id, on) => $(id).classList.toggle('off', !on);
    setBtn('#music-btn', Sound.musicOn); setBtn('#sfx-btn', Sound.sfxOn);
    $('#music-btn').onclick = () => setBtn('#music-btn', Sound.toggleMusic());
    $('#sfx-btn').onclick = () => setBtn('#sfx-btn', Sound.toggleSfx());
    $('#toc-btn').onclick = () => { buildToc(); $('#toc').hidden = false; };
    $('#toc-close').onclick = () => $('#toc').hidden = true;
    $('#passport-btn').onclick = () => go(PAGES.findIndex(p => p.id === 'pasaport'));
    document.addEventListener('keydown', e => {
      if (/INPUT|TEXTAREA/.test(document.activeElement.tagName) || !$('#modal').hidden) return;
      if (e.key === 'ArrowRight') go(cur + 1);
      if (e.key === 'ArrowLeft') go(cur - 1);
    });
    window.addEventListener('hashchange', () => go(fromHash(), true));
    mapReady = MapCtl.init();  // page renders immediately; map work waits for the style
    go(fromHash(), true);
  }

  return { start, award, imgTag, state, STAMPS, go, toast };
})();
App.start();
