// Interactive widgets mounted inside pages: charts, clocks, calculators, quizzes, flip cards, calendar, passport.
const Widgets = (() => {
  const D = () => window.WDATA || {};  // per-country widget data (data/<country>/widgets.js)
  const S = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)', 'var(--s7)', 'var(--s8)'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MONTHS = () => T('months').split(',');
  const c2f = c => Math.round(c * 9 / 5 + 32);




  // ---------- donut ----------
  function donut(el, { data }) {
    const d = D().pies[data], total = d.rows.reduce((s, r) => s + r[1], 0);
    let a0 = -Math.PI / 2, paths = '';
    d.rows.forEach(([name, v], i) => {
      const a1 = a0 + v / total * Math.PI * 2, large = a1 - a0 > Math.PI ? 1 : 0;
      const p = (r, a) => `${70 + r * Math.cos(a)},${70 + r * Math.sin(a)}`;
      paths += `<path data-i="${i}" fill="${S[i]}" d="M${p(66, a0)} A66,66 0 ${large} 1 ${p(66, a1)} L${p(38, a1)} A38,38 0 ${large} 0 ${p(38, a0)}Z"><title>${esc(name)}: %${v}</title></path>`;
      a0 = a1;
    });
    el.innerHTML = `<h4>${d.title}</h4><div class="donut-wrap">
      <svg class="donut" viewBox="0 0 140 140" role="img" aria-label="${esc(d.title)}">${paths}
        <text x="70" y="68" text-anchor="middle" font-size="11" fill="var(--ink-2)" id="dn-l"></text>
        <text x="70" y="84" text-anchor="middle" font-size="16" font-weight="700" fill="var(--ink)" id="dn-v"></text></svg>
      <ul class="legend">${d.rows.map(([n, v], i) => `<li data-i="${i}"><i style="background:${S[i]}"></i>${esc(n)}<span class="pct">%${v}</span></li>`).join('')}</ul>
      </div><div class="muted">${d.source}</div>`;
    const svg = el.querySelector('svg');
    const hl = i => {
      svg.classList.toggle('hovering', i != null);
      el.querySelectorAll('[data-i]').forEach(n => n.classList.toggle('hl', n.dataset.i == i));
      el.querySelector('#dn-l').textContent = i != null ? d.rows[i][0].split(' (')[0].slice(0, 22) : '';
      el.querySelector('#dn-v').textContent = i != null ? `%${d.rows[i][1]}` : '';
    };
    el.querySelectorAll('[data-i]').forEach(n => {
      n.addEventListener('mouseenter', () => hl(n.dataset.i));
      n.addEventListener('click', () => hl(n.dataset.i));
      n.addEventListener('mouseleave', () => hl(null));
    });
  }

  // ---------- climate ----------
  function climate(el) {
    const CLIMATE = D().climate, REF = D().climateRef || 'İstanbul';
    let city = D().climateDefault || Object.keys(CLIMATE).find(k => k !== REF), unit = 'C';
    const render = () => {
      const c = CLIMATE[city], ist = CLIMATE[REF], f = v => unit === 'C' ? v : c2f(v);
      const lo = unit === 'C' ? -10 : 10, hi = unit === 'C' ? 42 : 110;
      const W = 320, H = 170, L = 28, B = 20, y = v => H - B - (f(v) - lo) / (hi - lo) * (H - B - 8), bw = (W - L) / 12;
      const ticks = (unit === 'C' ? [-10, 0, 10, 20, 30, 40] : [20, 40, 60, 80, 100]);
      const yT = t => H - B - (t - lo) / (hi - lo) * (H - B - 8);
      let s = ticks.map(t => `<line x1="${L}" x2="${W}" y1="${yT(t)}" y2="${yT(t)}" stroke="#eee"/><text x="${L - 4}" y="${yT(t) + 3}" font-size="9" text-anchor="end" fill="var(--ink-3)">${t}°</text>`).join('');
      c.hi.forEach((h, i) => {
        const x = L + i * bw + bw * .2;
        s += `<g class="cm"><rect x="${L + i * bw}" y="0" width="${bw}" height="${H - B}" fill="transparent"/>
          <rect x="${x}" y="${y(h)}" width="${bw * .6}" height="${Math.max(2, y(c.lo[i]) - y(h))}" rx="4" fill="var(--s1)"/>
          <text x="${x + bw * .3}" y="${H - 6}" font-size="9" text-anchor="middle" fill="var(--ink-3)">${MONTHS()[i]}</text>
          <title>${MONTHS()[i]}: ${T('climate.hi')} ${f(h)}°${unit}, ${T('climate.lo')} ${f(c.lo[i])}°${unit} · ${REF} ${f(ist.hi[i])}°/${f(ist.lo[i])}°</title></g>`;
      });
      if (city !== REF) {
        const pts = ist.hi.map((h, i) => `${L + i * bw + bw / 2},${y(h)}`).join(' ');
        s += `<polyline points="${pts}" fill="none" stroke="var(--s8)" stroke-width="2" stroke-dasharray="4 3"/>`;
      }
      el.innerHTML = `<h4>${T('climate.title')}</h4>
        <div class="chips">${Object.keys(CLIMATE).filter(k => k !== REF).map(k => `<button class="chip ${k === city ? 'on' : ''}" data-c="${k}">${k}</button>`).join('')}</div>
        <div class="chips"><button class="chip ${unit === 'C' ? 'on' : ''}" data-u="C">°C</button><button class="chip ${unit === 'F' ? 'on' : ''}" data-u="F">°F</button></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%">${s}</svg>
        <div class="muted"><span style="color:var(--s1)">■</span> ${T('climate.note', { city, ref: REF, src: D().climateSource || '' })}</div>`;
      el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { city = b.dataset.c; render(); });
      el.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { unit = b.dataset.u; render(); });
    };
    render();
  }

  // ---------- fahrenheit game ----------
  function fahrenheit(el) {
    const rounds = [
      { f: 95, opts: ['Kaban ve atkı', 'Şort ve tişört', 'Kazak'], a: 1, c: 35 },
      { f: 32, opts: ['Su donar, mont giy', 'Plaj havası', 'İnce ceket yeter'], a: 0, c: 0 },
      { f: 68, opts: ['Kar yağıyor', 'Çok sıcak', 'Hafif, ince ceket'], a: 2, c: 20 },
      { f: 104, opts: ['Ateşin var! (vücut ısısı)', 'Normal vücut ısısı', 'Biraz üşüdün'], a: 0, c: 40 },
    ];
    let i = 0, score = 0;
    const render = () => {
      if (i >= rounds.length) {
        el.innerHTML = `<h4>Fahrenheit oyunu</h4><p><b>${score}/${rounds.length}</b> doğru! Kısa yol: <b>°C ≈ (°F − 30) ÷ 2</b>. Tam formül: (°F − 32) × 5/9.</p><button class="chip" id="fr">Tekrar</button>`;
        el.querySelector('#fr').onclick = () => { i = 0; score = 0; render(); };
        return;
      }
      const r = rounds[i];
      el.innerHTML = `<h4>Fahrenheit oyunu (${i + 1}/${rounds.length})</h4><p>Hava durumu: <b style="font-size:22px">${r.f}°F</b>. Bu ne demek?</p>
        <div class="quiz">${r.opts.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}</div><div class="ex"></div>`;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k; if (k === r.a) score++;
        el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === r.a) x.classList.add('right'); });
        if (k !== r.a) b.classList.add('wrong');
        el.querySelector('.ex').innerHTML = `${r.f}°F = <b>${r.c}°C</b>. <button class="chip" id="fn">Sonraki →</button>`;
        el.querySelector('#fn').onclick = () => { i++; render(); };
      });
    };
    render();
  }

  // ---------- units converter ----------
  function converter(el) {
    const U = [
      ['km', 'mil', v => v / 1.609, v => v * 1.609], ['kg', 'pound (lb)', v => v * 2.2046, v => v / 2.2046],
      ['litre', 'galon', v => v / 3.785, v => v * 3.785], ['°C', '°F', v => v * 9 / 5 + 32, v => (v - 32) * 5 / 9],
      ['cm', 'inç', v => v / 2.54, v => v * 2.54], ['metre', 'feet (ayak)', v => v * 3.281, v => v / 3.281],
      ['km/s', 'mph (mil/saat)', v => v / 1.609, v => v * 1.609], ['ml', 'fl oz (sıvı ons)', v => v / 29.57, v => v * 29.57],
      ['gram', 'oz (ons)', v => v / 28.35, v => v * 28.35], ['m²', 'sq ft (ayak kare)', v => v * 10.764, v => v / 10.764],
    ];
    const init = [100, 70, 40, 25, 180, 1, 120, 330, 100, 80];
    el.innerHTML = '<h4>Birim çevirici</h4>' + U.map(([a, b], i) =>
      `<div class="conv"><label><span>${a}</span><input type="number" data-i="${i}" data-s="a" value="${init[i]}"></label><span>⇄</span><label><span>${b}</span><input type="number" data-i="${i}" data-s="b"></label></div>`).join('') +
      '<div class="muted">Boy genelde “5 feet 9 inches” (5′9″) diye söylenir ≈ 175 cm.</div>';
    const upd = (inp) => {
      const i = +inp.dataset.i, v = parseFloat(inp.value), other = el.querySelector(`[data-i="${i}"][data-s="${inp.dataset.s === 'a' ? 'b' : 'a'}"]`);
      if (isNaN(v)) return;
      other.value = Math.round((inp.dataset.s === 'a' ? U[i][2](v) : U[i][3](v)) * 10) / 10;
    };
    el.querySelectorAll('input').forEach(inp => { inp.oninput = () => upd(inp); if (inp.dataset.s === 'a') upd(inp); });
  }

  // ---------- clocks ----------
  let clockTimer = null;
  function clocks(el) {
    const Z = D().clocks;
    el.innerHTML = `<h4>Şu an saat kaç?</h4><div class="clocks">${Z.map(([n, z, tr]) => `<div class="clock ${tr ? 'tr' : ''}"><div class="t" data-z="${z}"></div><div class="z">${n}</div><div class="z" data-d="${z}"></div></div>`).join('')}</div>
      <div class="muted">${D().clocksNote || ''}</div>`;
    const tick = () => {
      if (!el.isConnected) { clearInterval(clockTimer); return; }
      const now = new Date();
      const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Istanbul' }));
      el.querySelectorAll('[data-z]').forEach(n => n.textContent = now.toLocaleTimeString('tr-TR', { timeZone: n.dataset.z, hour: '2-digit', minute: '2-digit' }));
      el.querySelectorAll('[data-d]').forEach(n => {
        if (n.dataset.d === 'Europe/Istanbul') return;
        const t = new Date(now.toLocaleString('en-US', { timeZone: n.dataset.d }));
        n.textContent = `İstanbul'dan ${Math.round((ist - t) / 36e5)} saat geride`;
      });
    };
    clearInterval(clockTimer); tick(); clockTimer = setInterval(tick, 10000);
  }

  // ---------- tip calculator ----------
  function tip(el) {
    el.innerHTML = `<h4>Bahşiş hesaplayıcı</h4>
      <div class="row"><label style="flex:1">Hesap (vergi dahil, $)<input type="number" id="tb" value="60"></label></div>
      <div class="chips">${[15, 18, 20, 22, 25].map(p => `<button class="chip ${p === 20 ? 'on' : ''}" data-p="${p}">%${p}</button>`).join('')}</div>
      <div class="out" id="to"></div>
      <div class="muted">%15 = idare eder · %18-20 = normal, iyi hizmet · %22+ = harika hizmet. Bahşiş garsonun maaşının büyük kısmıdır.</div>`;
    let p = 20;
    const calc = () => {
      const b = parseFloat(el.querySelector('#tb').value) || 0, t = b * p / 100;
      el.querySelector('#to').innerHTML = `Bahşiş: <b>$${t.toFixed(2)}</b> · Toplam: <b>$${(b + t).toFixed(2)}</b>`;
    };
    el.querySelector('#tb').oninput = calc;
    el.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { p = +c.dataset.p; el.querySelectorAll('[data-p]').forEach(x => x.classList.toggle('on', x === c)); calc(); });
    calc();
  }

  // ---------- region explorer ----------
  function regions(el, { items }) {
    el.innerHTML = `<h4>${T('regions.title')}</h4><div class="chips">${items.map((r, i) => `<button class="chip" data-i="${i}" style="border-color:${MapCtl.regionColors()[r.id]}">${r.name}</button>`).join('')}</div><div id="rg-t" class="muted">${T('regions.hint')}</div>`;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const r = items[+b.dataset.i];
      el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b));
      el.querySelector('#rg-t').innerHTML = `<p style="margin:6px 0 0;font-size:14px;color:var(--ink)"><b>${r.name}:</b> ${r.text}</p>`;
      MapCtl.setStates('regions', { highlight: r.id });
      MapCtl.flyTo(r.camera, 1500);
    });
  }

  // ---------- key states explorer ----------
  function statecards(el) {
    const STATES = D().states, SL = D().stateLabels || T('states.labels').split(',');
    el.innerHTML = `<h4>${D().statesTitle || T('states.title')}</h4><div class="chips">${STATES.map((s, i) => `<button class="chip" data-i="${i}">${s[1]}</button>`).join('')}</div><div class="st-card muted">${T('states.hint')}</div>`;
    const show = i => {
      const [name, tr, nick, cap, big, pop, txt, center, zoom] = STATES[i];
      el.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      const card = el.querySelector('.st-card');
      card.className = 'st-card';
      card.innerHTML = `<h3 style="margin:8px 0 2px">${tr}</h3><div class="muted">${nick}</div>
        <div class="facts" style="margin:8px 0"><div class="fact"><div class="v" style="font-size:16px">${cap}</div><div class="l">${SL[0]}</div></div><div class="fact"><div class="v" style="font-size:16px">${big}</div><div class="l">${SL[1]}</div></div><div class="fact"><div class="v" style="font-size:16px">${pop}</div><div class="l">${SL[2]}</div></div></div>
        <p style="margin:0;font-size:14px">${txt}</p>`;
      MapCtl.setStates('game', { right: name });
      MapCtl.flyTo({ center, zoom }, 1400);
    };
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => show(+b.dataset.i));
    MapCtl.onStateClick(name => { const i = STATES.findIndex(s => s[0] === name); if (i >= 0) show(i); });
  }

  // ---------- time difference converter ----------
  const tzOffset = (zone, d = new Date()) => (new Date(d.toLocaleString('en-US', { timeZone: zone })) - new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }))) / 60000;
  function tzconvert(el) {
    const TZS = D().tzs;
    el.innerHTML = `<h4>Saat farkı hesapla</h4>
      <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
        <input type="time" id="tz-t" value="09:00" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px;font:inherit">
        <select id="tz-z" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px;font:inherit">${TZS.map(([n, z], i) => `<option value="${z}" ${i === 1 ? 'selected' : ''}>${n}</option>`).join('')}</select>
        <span class="muted">iken…</span></div>
      <div class="clocks" id="tz-out"></div>
      <div class="muted" style="margin-top:6px">Bugünkü tarihe göre hesaplanır (yaz saati dahil). Arizona yaz saati uygulamaz, Hawaii de.</div>`;
    const calc = () => {
      const [h, m] = el.querySelector('#tz-t').value.split(':').map(Number);
      const from = el.querySelector('#tz-z').value, base = h * 60 + m - tzOffset(from);
      el.querySelector('#tz-out').innerHTML = TZS.filter(([, z]) => z !== from).map(([n, z]) => {
        let t = base + tzOffset(z), day = '';
        if (t < 0) { t += 1440; day = ' (önceki gün)'; } else if (t >= 1440) { t -= 1440; day = ' (ertesi gün)'; }
        return `<div class="clock ${z === 'Europe/Istanbul' ? 'tr' : ''}"><div class="t">${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}</div><div class="z">${n}${day}</div></div>`;
      }).join('');
    };
    el.querySelector('#tz-t').oninput = calc; el.querySelector('#tz-z').onchange = calc; calc();
  }

  // ---------- clothing & shoe sizes ----------
  function sizes(el) {
    const SIZES = D().sizes;
    let tab = Object.keys(SIZES)[0];
    const render = () => {
      const t = SIZES[tab];
      el.innerHTML = `<h4>Beden ve numara çevirici</h4><div class="chips">${Object.keys(SIZES).map(k => `<button class="chip ${k === tab ? 'on' : ''}" data-k="${k}">${k}</button>`).join('')}</div>
        <div style="overflow-x:auto"><table class="sz"><tr><th>${t.from}</th>${t.rows.map(r => `<td>${r[0]}</td>`).join('')}</tr><tr><th>${t.to}</th>${t.rows.map(r => `<td><b>${r[1]}</b></td>`).join('')}</tr></table></div>
        <div class="muted" style="margin-top:6px">${D().sizesNote || "Yaklaşık değerler, markaya göre yarım numara/bir beden oynar. ABD kesimleri genelde bol: Türkiye'de L giyiyorsan ABD'de M olabilir."}</div>`;
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { tab = b.dataset.k; render(); });
    };
    render();
  }

  // ---------- city transit guide ----------
  const T_LABEL = () => D().transitLabels || { 3: '🟢 Arabasız rahat', 2: '🟡 İdare eder', 1: '🔴 Araba şart' };
  function transit(el) {
    const TRANSIT = D().transit;
    el.innerHTML = `<h4>${T('transit.title')}</h4><div class="chips">${[3, 2, 1].map(r => `<span class="chip">${T_LABEL()[r]}</span>`).join('')}</div>
      <div class="chips">${TRANSIT.map((c, i) => `<button class="chip" data-i="${i}">${c[0]}</button>`).join('')}</div><div class="tr-card muted">${T('transit.hint')}</div>`;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const [n, r, txt, ll] = TRANSIT[+b.dataset.i];
      el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b));
      el.querySelector('.tr-card').className = 'tr-card';
      el.querySelector('.tr-card').innerHTML = `<p style="margin:6px 0 0;font-size:14px"><b>${n}</b> · ${T_LABEL()[r]}<br>${txt}</p>`;
      MapCtl.flyTo({ center: ll, zoom: 9.5, pitch: 30 }, 1400);
    });
  }
  const transitPins = () => (D().transit || []).map(([n, r, , ll]) => ({ n: `${T_LABEL()[r].split(' ')[0]} ${n}`, ll }));

  // ---------- find-the-state game (click on the map) ----------
  function stategame(el, { stamp }) {
    const POOL = D().statePool;
    const rounds = POOL.slice().sort(() => Math.random() - .5).slice(0, 6);
    let i = 0, score = 0, locked = false;
    const ask = () => {
      if (i >= rounds.length) {
        el.innerHTML = `<h4>🎯 ${D().gameTitle || T('game.title')}</h4><p>${T('game.score', { score, n: rounds.length })} ${score >= 4 ? T('game.good') : T('game.ok')}</p><button class="chip" id="sg-again">${T('game.again')}</button>`;
        el.querySelector('#sg-again').onclick = () => stategame(el, { stamp });
        MapCtl.onStateClick(null); MapCtl.setStates('game', {});
        return;
      }
      locked = false;
      MapCtl.setStates('game', {});
      el.innerHTML = `<h4>🎯 ${D().gameTitle || T('game.title')} (${i + 1}/${rounds.length})</h4><p>${D().gamePrompt || T('game.prompt')} <b style="font-size:18px">${rounds[i][1]}</b></p><div class="muted">${T('game.points')}: ${score}</div>`;
      MapCtl.onStateClick(name => {
        if (locked) return; locked = true;
        const right = rounds[i][0], ok = name === right;
        if (ok) score++;
        MapCtl.setStates('game', { right, wrong: ok ? null : name });
        el.querySelector('.muted').innerHTML = ok ? T('game.right') : T('game.wrong', { name });
        setTimeout(() => { i++; ask(); }, 1400);
      });
    };
    ask();
  }

  function legend(el, { items }) {
    el.innerHTML = `<ul class="legend">${items.map(([c, n]) => `<li><i style="background:${c}"></i>${n}</li>`).join('')}</ul>`;
  }

  // ---------- flip cards ----------
  function flips(el, { items }) {
    const FL = D().flips || {};
    el.className = 'flips';
    el.innerHTML = items.map(f => `<div class="flip" tabindex="0"><div class="flip-in">
      <div class="flip-f"><span class="tag">${FL.frontFlag || ''} ${f.frontTag || FL.front}</span><h5>${f.title}</h5>${f.a ?? f.tr}<div class="muted" style="margin-top:6px">${T('flip.hint')}</div></div>
      <div class="flip-b"><span class="tag">${FL.backFlag || ''} ${f.backTag || FL.back}</span><h5>${f.title}</h5>${f.b ?? f.us}</div></div></div>`).join('');
    el.querySelectorAll('.flip').forEach(f => {
      f.onclick = () => f.classList.toggle('on');
      f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } };
    });
  }

  // ---------- quiz ----------
  function quiz(el, { items, stamp }) {
    let answered = 0, right = 0;
    el.className = 'widget quiz';
    el.innerHTML = `<h4>🧭 ${T('quiz.title')}${stamp ? ' — ' + T('quiz.stamp') : ''}</h4>` + items.map((q, i) => `<div class="q" data-q="${i}"><p>${i + 1}. ${q.q}</p>
      ${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}<div class="ex"></div></div>`).join('') + '<div class="qres"></div>';
    el.querySelectorAll('.q').forEach(qe => {
      const q = items[+qe.dataset.q];
      qe.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        qe.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); });
        if (k !== q.a) { b.classList.add('wrong'); Sound.fx.buzz(); } else { right++; Sound.fx.ding(); }
        qe.querySelector('.ex').textContent = (k === q.a ? T('quiz.right') + ' ' : '✗ ') + (q.ex || '');
        if (++answered === items.length) {
          el.querySelector('.qres').innerHTML = `<p>${T('quiz.score', { right, n: items.length })}</p>`;
          if (stamp) App.award(stamp);
        }
      });
    });
  }

  // ---------- calendar ----------
  function calendar(el) {
    const HOLIDAYS = D().holidays, CAL = D().calendar;
    el.innerHTML = `<h4>${CAL.title}</h4><div class="muted" style="margin-bottom:8px">${CAL.note}</div><div class="calendar">${HOLIDAYS.map((h, i) => `<button class="cal-day" data-i="${i}"><span class="m">${h.fed ? '🏛 ' : ''}${h.m}</span><span class="n">${h.n}</span></button>`).join('')}</div><div class="cal-detail"></div>`;
    const show = i => {
      const h = HOLIDAYS[i];
      el.querySelectorAll('.cal-day').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      el.querySelector('.cal-detail').innerHTML = `${h.img ? App.imgTag(h.img) : ''}<h3 style="margin:0">${h.n}</h3><div class="muted">${h.d}${h.fed ? ' · 🏛 ' + CAL.on : ' · ' + CAL.off}</div><p style="margin:.4em 0 0">${h.t}</p>`;
    };
    el.querySelectorAll('.cal-day').forEach(b => b.onclick = () => show(+b.dataset.i));
    show(Math.max(0, HOLIDAYS.findIndex(h => h.n === CAL.first)));
  }

  function passport(el) {
    const got = App.state.stamps;
    el.innerHTML = `<div class="passport">${App.STAMPS.map(s => `<div class="stamp ${got.has(s.id) ? 'got' : ''}"><div><span class="e">${s.e}</span>${s.label}</div></div>`).join('')}</div>
      <p class="muted" style="margin-top:10px">${T('passport.count', { got: got.size, n: App.STAMPS.length })}</p>`;
  }

  function credits(el) {
    const tracks = [...Object.values(window.AUDIO || {}), ...Object.values(window.MEDIA || {})];
    const imgs = Object.entries(window.IMAGES || {});
    el.innerHTML = `<p class="muted">${T('credits.photos')}</p><ol class="credits-list">${imgs.map(([k, m]) =>
      `<li><a href="${m.page}" target="_blank" rel="noopener">${esc(m.file)}</a> — ${esc(m.artist)} · ${m.licenseUrl ? `<a href="${m.licenseUrl}" target="_blank" rel="noopener">${esc(m.license)}</a>` : esc(m.license)}</li>`).join('')}</ol>
      <h4 style="margin-top:16px">${T('credits.audioTitle')}</h4><p class="muted">${D().creditsAudio || ''}</p>
      <ol class="credits-list">${tracks.map(m => `<li><a href="${m.page}" target="_blank" rel="noopener">${esc(m.title)}</a> — ${esc(m.artist)} · ${m.licenseUrl ? `<a href="${m.licenseUrl}" target="_blank" rel="noopener">${esc(m.license)}</a>` : esc(m.license)}</li>`).join('')}</ol>`;
  }

  // league seasons on a 12-month strip; current month highlighted
  function sports(el) {
    const MON = MONTHS(), L = D().leagues;
    const now = new Date().getMonth() + 1;
    el.innerHTML = `<h4>${T('sports.title')}</h4><div class="season-wrap"><table class="season"><thead><tr><th></th>${MON.map((m, i) => `<th class="${i + 1 === now ? 'now' : ''}">${m}</th>`).join('')}</tr></thead><tbody>${
      L.map(([n, ms, d]) => `<tr><th title="${d}">${n}</th>${MON.map((m, i) => `<td class="${ms.includes(i + 1) ? 'on' : ''} ${i + 1 === now ? 'now' : ''}" title="${ms.includes(i + 1) ? n + ': ' + m : ''}"></td>`).join('')}</tr>`).join('')
    }</tbody></table></div><p class="muted">${T('sports.note')} ${D().seasonNote || ''}</p>`;
  }

  // ---------- number plate quiz: which province has this code? ----------
  function plates(el) {
    const P = D().plates, rounds = P.slice().sort(() => Math.random() - .5).slice(0, 6);
    let i = 0, score = 0;
    const letters = () => 'ABCDEFGHJKLMNPRSTUVYZ'.split('').sort(() => Math.random() - .5).slice(0, 2 + (Math.random() < .5)).join('');
    const ask = () => {
      if (i >= rounds.length) {
        el.innerHTML = `<h4>🚗 ${T('plates.title')}</h4><p>${T('game.score', { score, n: rounds.length })} ${score >= 4 ? T('game.good') : ''}</p><button class="chip" id="pl-again">${T('game.again')}</button>`;
        el.querySelector('#pl-again').onclick = () => plates(el);
        return;
      }
      const [code, name] = rounds[i];
      const opts = [name, ...P.filter(x => x[1] !== name).sort(() => Math.random() - .5).slice(0, 3).map(x => x[1])].sort(() => Math.random() - .5);
      el.innerHTML = `<h4>🚗 ${T('plates.title')} (${i + 1}/${rounds.length})</h4><p>${T('plates.prompt')}</p>
        <div class="plate"><span class="pl-eu">TR</span><b>${code} ${letters()} ${100 + Math.floor(Math.random() * 900)}</b></div>
        <div class="quiz">${opts.map(o => `<button class="opt" data-o="${o}">${o}</button>`).join('')}</div><div class="ex"></div>`;
      el.querySelectorAll('.opt').forEach(btn => btn.onclick = () => {
        const ok = btn.dataset.o === name; if (ok) { score++; Sound.fx.ding(); } else Sound.fx.buzz();
        el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x.dataset.o === name) x.classList.add('right'); });
        if (!ok) btn.classList.add('wrong');
        el.querySelector('.ex').innerHTML = `${code} = <b>${name}</b> <button class="chip" id="pl-next">${T('plates.next')}</button>`;
        el.querySelector('#pl-next').onclick = () => { i++; ask(); };
      });
    };
    ask();
  }

  const registry = { plates, tzconvert, sizes, transit, statecards, stategame, donut, climate, fahrenheit, converter, clocks, tip, regions, legend, flips, quiz, calendar, passport, credits, sports };
  function mount(el, w) {
    el.classList.add('widget');
    try { registry[w.type](el, w); } catch (e) { console.error('widget failed', w.type, e); el.textContent = T('widget.fail'); }
  }
  return { mount, transitPins };
})();
