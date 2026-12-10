// Interactive widgets mounted inside pages: charts, clocks, calculators, quizzes, flip cards, calendar, passport.
const Widgets = (() => {
  const S = ['var(--s1)', 'var(--s2)', 'var(--s3)', 'var(--s4)', 'var(--s5)', 'var(--s6)', 'var(--s7)', 'var(--s8)'];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MONTHS = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
  const c2f = c => Math.round(c * 9 / 5 + 32);

  // ---------- data ----------
  const PIES = {
    ethnic: {
      title: 'Etnik köken (2020 Nüfus Sayımı)', source: 'Kaynak: ABD Nüfus Sayımı Bürosu, 2020',
      rows: [['Beyaz (Hispanik olmayan)', 57.8], ['Hispanik / Latin', 18.7], ['Siyah / Afrikalı Amerikalı', 12.1], ['Asyalı', 5.9], ['Çok ırklı', 4.1], ['Diğer (Yerli Amerikalı, Pasifik Adalı vb.)', 1.4]],
    },
    religion: {
      title: 'Din (2023-24)', source: 'Kaynak: Pew Research Center, Religious Landscape Study 2023-24 (yuvarlanmış)',
      rows: [['Protestan', 40], ['Katolik', 19], ['Diğer Hristiyan (Mormon, Ortodoks…)', 3], ['Dini bağı yok (ateist, agnostik, “hiçbiri”)', 29], ['Diğer dinler (Yahudi 2, Müslüman 1, Budist 1, Hindu 1…)', 7], ['Yanıt yok', 2]],
    },
  };

  // approximate monthly average high / low, °C (1991-2020 normals, rounded)
  const CLIMATE = {
    'İstanbul': { hi: [9, 9, 12, 16, 21, 26, 28, 29, 25, 20, 15, 11], lo: [3, 3, 5, 8, 13, 18, 21, 21, 18, 14, 9, 5] },
    'New York': { hi: [4, 6, 10, 17, 22, 27, 29, 29, 25, 18, 12, 7], lo: [-3, -2, 1, 7, 12, 18, 21, 20, 16, 10, 5, 0] },
    'Boston': { hi: [2, 4, 7, 14, 19, 25, 28, 27, 23, 16, 11, 5], lo: [-6, -5, -2, 4, 9, 15, 18, 18, 14, 8, 3, -3] },
    'Miami': { hi: [24, 25, 26, 28, 30, 31, 32, 32, 31, 29, 27, 25], lo: [16, 17, 19, 21, 23, 25, 25, 26, 25, 23, 20, 18] },
    'New Orleans': { hi: [17, 19, 22, 26, 29, 32, 33, 33, 31, 27, 22, 18], lo: [7, 9, 12, 16, 20, 23, 24, 24, 22, 17, 12, 9] },
    'Houston': { hi: [17, 19, 23, 27, 31, 33, 35, 35, 32, 28, 22, 18], lo: [7, 9, 12, 16, 20, 23, 24, 24, 21, 16, 11, 8] },
    'Chicago': { hi: [0, 2, 9, 15, 21, 27, 29, 28, 24, 17, 9, 2], lo: [-8, -6, -2, 4, 10, 16, 19, 18, 14, 7, 1, -5] },
    'Denver': { hi: [7, 8, 12, 16, 21, 28, 31, 30, 26, 18, 11, 6], lo: [-7, -6, -3, 1, 6, 11, 15, 14, 9, 2, -3, -7] },
    'Las Vegas': { hi: [14, 17, 21, 26, 32, 38, 40, 39, 35, 27, 19, 13], lo: [4, 6, 9, 13, 19, 24, 28, 27, 22, 15, 8, 3] },
    'Los Angeles': { hi: [20, 20, 21, 22, 23, 25, 28, 29, 28, 26, 23, 20], lo: [9, 10, 11, 12, 14, 16, 18, 18, 17, 15, 11, 9] },
    'San Francisco': { hi: [14, 16, 17, 18, 19, 21, 21, 22, 23, 21, 17, 14], lo: [7, 8, 9, 9, 11, 12, 13, 14, 13, 12, 9, 7] },
    'Seattle': { hi: [8, 9, 12, 15, 18, 21, 25, 25, 21, 15, 10, 7], lo: [3, 2, 4, 6, 9, 11, 13, 14, 11, 8, 4, 2] },
  };

  const HOLIDAYS = [
    { fed: 1, m: 'Ocak', d: '1 Ocak', n: 'Yılbaşı', img: 'times_square', t: '31 Aralık gecesi Times Square\'de dev bir top geri sayımla iner. Ertesi gün resmî tatildir; çoğu kişi evde futbol (Amerikan futbolu) maçları izler. Yeni yıl kararları (“New Year\'s resolutions”) çok popülerdir.' },
    { fed: 1, m: 'Ocak', d: 'Ocak, 3. Pazartesi', n: 'Martin Luther King Jr. Günü', img: 'mlk', t: 'Sivil haklar lideri Dr. King anılır. Pek çok kişi bu günü gönüllü hizmetle geçirir (“a day on, not a day off”).' },
    { m: 'Şubat', d: 'Şubat başı, bir Pazar', n: 'Super Bowl Pazarı', img: 'super_bowl', t: 'Resmî tatil değil ama yılın en çok izlenen yayını. Arkadaşlar toplanır, tavuk kanadı ve cips yenir; reklamlar maç kadar konuşulur.' },
    { m: 'Şubat', d: '14 Şubat', n: 'Sevgililer Günü', img: null, t: 'Sadece çiftler değil, ilkokul çocukları da sınıftaki herkese küçük kartlar ve şeker dağıtır.' },
    { fed: 1, m: 'Şubat', d: 'Şubat, 3. Pazartesi', n: 'Başkanlar Günü', img: 'washington', t: 'George Washington ve Abraham Lincoln anılır. Mağazalarda büyük indirimler olur — özellikle araba ve beyaz eşya.' },
    { m: 'Mart', d: '17 Mart', n: 'St. Patrick\'s Day', img: 'st_patricks', t: 'İrlanda kökenli bir bayram ama herkes kutlar: yeşil giyilir (giymeyene şakayla çimdik atılır!). Chicago nehri yeşile boyanır, barlar dolup taşar.' },
    { m: 'Nisan', d: 'Mart / Nisan', n: 'Paskalya', img: 'easter_egg', t: 'Çocuklar boyalı yumurta avına çıkar, “Easter Bunny” (Paskalya tavşanı) çikolata getirir. Beyaz Saray bahçesinde yumurta yuvarlama yarışı yapılır.' },
    { fed: 1, m: 'Mayıs', d: 'Mayıs, son Pazartesi', n: 'Anma Günü (Memorial Day)', img: 'memorial_day', t: 'Hayatını kaybetmiş askerler anılır. Aynı zamanda yazın gayri resmî başlangıcıdır: ilk barbekü, ilk plaj günü.' },
    { fed: 1, m: 'Haziran', d: '19 Haziran', n: 'Juneteenth', img: null, t: '1865\'te Teksas\'taki son kölelere özgürlüklerinin duyurulmasını anar. 2021\'de federal tatil oldu.' },
    { fed: 1, m: 'Temmuz', d: '4 Temmuz', n: 'Bağımsızlık Günü', img: 'july4', t: 'Yılın en “Amerikan” günü: bayraklar, geçit törenleri, barbekü ve gece havai fişekler. New York\'ta hot dog yeme yarışması bile yapılır.' },
    { m: 'Eylül', fed: 1, d: 'Eylül, 1. Pazartesi', n: 'İşçi Bayramı (Labor Day)', img: null, t: 'ABD\'de işçi bayramı 1 Mayıs değil, Eylül\'dedir. Yazın gayri resmî sonu sayılır; okullar genelde bu sıralarda açılır.' },
    { m: 'Ekim', d: '31 Ekim', n: 'Cadılar Bayramı (Halloween)', img: 'jack_o_lantern', t: 'Çocuklar kostüm giyip kapı kapı “Trick or treat!” der, şeker toplar. Evler örümcek ağları ve oyulmuş balkabaklarıyla süslenir. Kapına gelen çocuklar için şeker hazır tut!' },
    { fed: 1, m: 'Ekim', d: 'Ekim, 2. Pazartesi', n: 'Kolomb Günü / Yerli Halklar Günü', img: null, t: 'Federal tatil, ama giderek tartışmalı: Birçok eyalet ve şehir bu günü “Indigenous Peoples\' Day” (Yerli Halklar Günü) olarak kutluyor. Bankalar ve postaneler kapalı, okulların çoğu açık.' },
    { fed: 1, m: 'Kasım', d: '11 Kasım', n: 'Gaziler Günü', img: null, t: 'Hayattaki ve ölmüş tüm gaziler onurlandırılır. Birçok restoran gazilere ücretsiz yemek verir.' },
    { fed: 1, m: 'Kasım', d: 'Kasım, 4. Perşembe', n: 'Şükran Günü', img: 'thanksgiving_dinner', t: 'Yılın en büyük aile buluşması: hindi, patates püresi, kızılcık sosu, balkabağı turtası. Sofrada herkes neye şükrettiğini söyler. Ayrıntısı birazdan!' },
    { m: 'Kasım', d: 'Şükran Günü\'nden sonraki Cuma', n: 'Black Friday', img: 'black_friday', t: 'Noel alışverişi sezonunu açan dev indirim günü. Bazı mağazalar sabaha karşı açılır, kapıda kuyruk olur. Pazartesisi de online indirimler: “Cyber Monday”.' },
    { fed: 1, m: 'Aralık', d: '25 Aralık', n: 'Noel (Christmas)', img: 'rockefeller_tree', t: 'Evler ışıklarla süslenir, ağacın altına hediyeler konur, Noel Baba bacadan iner (!). Herkes Hristiyan olmadığı için “Happy Holidays” demek de yaygındır.' },
  ];

  // ---------- donut ----------
  function donut(el, { data }) {
    const d = PIES[data], total = d.rows.reduce((s, r) => s + r[1], 0);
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
    let city = 'New York', unit = 'C';
    const render = () => {
      const c = CLIMATE[city], ist = CLIMATE['İstanbul'], f = v => unit === 'C' ? v : c2f(v);
      const lo = unit === 'C' ? -10 : 10, hi = unit === 'C' ? 42 : 110;
      const W = 320, H = 170, L = 28, B = 20, y = v => H - B - (f(v) - lo) / (hi - lo) * (H - B - 8), bw = (W - L) / 12;
      const ticks = (unit === 'C' ? [-10, 0, 10, 20, 30, 40] : [20, 40, 60, 80, 100]);
      const yT = t => H - B - (t - lo) / (hi - lo) * (H - B - 8);
      let s = ticks.map(t => `<line x1="${L}" x2="${W}" y1="${yT(t)}" y2="${yT(t)}" stroke="#eee"/><text x="${L - 4}" y="${yT(t) + 3}" font-size="9" text-anchor="end" fill="var(--ink-3)">${t}°</text>`).join('');
      c.hi.forEach((h, i) => {
        const x = L + i * bw + bw * .2;
        s += `<g class="cm"><rect x="${L + i * bw}" y="0" width="${bw}" height="${H - B}" fill="transparent"/>
          <rect x="${x}" y="${y(h)}" width="${bw * .6}" height="${Math.max(2, y(c.lo[i]) - y(h))}" rx="4" fill="var(--s1)"/>
          <text x="${x + bw * .3}" y="${H - 6}" font-size="9" text-anchor="middle" fill="var(--ink-3)">${MONTHS[i]}</text>
          <title>${MONTHS[i]}: en yüksek ${f(h)}°${unit}, en düşük ${f(c.lo[i])}°${unit} · İstanbul ${f(ist.hi[i])}°/${f(ist.lo[i])}°</title></g>`;
      });
      if (city !== 'İstanbul') {
        const pts = ist.hi.map((h, i) => `${L + i * bw + bw / 2},${y(h)}`).join(' ');
        s += `<polyline points="${pts}" fill="none" stroke="var(--s8)" stroke-width="2" stroke-dasharray="4 3"/>`;
      }
      el.innerHTML = `<h4>İklim: aylık ortalama sıcaklık</h4>
        <div class="chips">${Object.keys(CLIMATE).filter(k => k !== 'İstanbul').map(k => `<button class="chip ${k === city ? 'on' : ''}" data-c="${k}">${k}</button>`).join('')}</div>
        <div class="chips"><button class="chip ${unit === 'C' ? 'on' : ''}" data-u="C">°C</button><button class="chip ${unit === 'F' ? 'on' : ''}" data-u="F">°F</button></div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%">${s}</svg>
        <div class="muted"><span style="color:var(--s1)">■</span> ${city}: çubuk = en düşük → en yüksek · <span style="color:var(--s8)">- -</span> İstanbul en yüksek · Ayın üstüne gel: değerler. Yaklaşık değerler (NOAA 1991-2020 normalleri).</div>`;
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
    const Z = [['İstanbul', 'Europe/Istanbul', 1], ['Doğu (New York)', 'America/New_York'], ['Merkez (Chicago)', 'America/Chicago'], ['Dağ (Denver)', 'America/Denver'], ['Pasifik (Los Angeles)', 'America/Los_Angeles'], ['Alaska', 'America/Anchorage'], ['Hawaii', 'Pacific/Honolulu']];
    el.innerHTML = `<h4>Şu an saat kaç?</h4><div class="clocks">${Z.map(([n, z, tr]) => `<div class="clock ${tr ? 'tr' : ''}"><div class="t" data-z="${z}"></div><div class="z">${n}</div><div class="z" data-d="${z}"></div></div>`).join('')}</div>
      <div class="muted">ABD, Mart–Kasım arası saatleri 1 saat ileri alır (yaz saati). Türkiye ile fark bu yüzden yıl içinde değişir.</div>`;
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
    el.innerHTML = `<h4>Bir bölgeye dokun</h4><div class="chips">${items.map((r, i) => `<button class="chip" data-i="${i}" style="border-color:${MapCtl.REGION_COLORS[r.id]}">${r.name}</button>`).join('')}</div><div id="rg-t" class="muted">Haritada bölgeler renklendi. Bir bölge seç.</div>`;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const r = items[+b.dataset.i];
      el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b));
      el.querySelector('#rg-t').innerHTML = `<p style="margin:6px 0 0;font-size:14px;color:var(--ink)"><b>${r.name}:</b> ${r.text}</p>`;
      MapCtl.setStates('regions', { highlight: r.id });
      MapCtl.flyTo(r.camera, 1500);
    });
  }

  // ---------- key states explorer ----------
  const STATES = [
    ['California', 'Kaliforniya', 'Golden State (Altın Eyalet)', 'Sacramento', 'Los Angeles', '~39 mn', 'En kalabalık eyalet. Tek başına bir ülke olsa dünyanın en büyük 5 ekonomisinden biri olurdu. Hollywood, Silikon Vadisi, şarap bağları.', [-119.5, 37.2], 5],
    ['Texas', 'Teksas', 'Lone Star State (Yalnız Yıldız)', 'Austin', 'Houston', '~31 mn', "Yüzölçümünde Alaska'dan sonra ikinci. Petrol, uzay, sığır çiftlikleri ve kendine has bir gurur.", [-99.3, 31.3], 4.8],
    ['Florida', 'Florida', 'Sunshine State (Güneş Eyaleti)', 'Tallahassee', 'Jacksonville', '~23 mn', 'Emeklilerin ve turistlerin eyaleti. Disney World, plajlar, timsahlar ve kasırgalar.', [-82.5, 28.2], 5.4],
    ['New York', 'New York', 'Empire State (İmparatorluk Eyaleti)', 'Albany', 'New York City', '~20 mn', 'Başkent New York City değil, küçük Albany! Eyaletin kuzeyi ormanlar, göller ve Niagara.', [-75.5, 42.9], 5.6],
    ['Pennsylvania', 'Pennsylvania', 'Keystone State (Kilit Taşı)', 'Harrisburg', 'Philadelphia', '~13 mn', 'Bağımsızlığın ilan edildiği eyalet. Amish köyleri ve Gettysburg savaş alanı burada.', [-77.6, 40.9], 6],
    ['Illinois', 'Illinois', 'Prairie State (Çayır Eyaleti)', 'Springfield', 'Chicago', '~12,7 mn', "Lincoln'ın eyaleti. Kuzeyde dev Chicago, güneyde uçsuz bucaksız mısır tarlaları.", [-89.2, 40], 5.6],
    ['Georgia', 'Georgia', 'Peach State (Şeftali Eyaleti)', 'Atlanta', 'Atlanta', '~11 mn', "Coca-Cola ve CNN'in doğduğu yer. Martin Luther King Jr. Atlanta'da doğdu. Dünyanın en yoğun havalimanlarından biri.", [-83.4, 32.7], 6],
    ['Michigan', 'Michigan', 'Great Lakes State (Büyük Göller Eyaleti)', 'Lansing', 'Detroit', '~10 mn', "Dört Büyük Göl'e kıyısı var. Otomobil endüstrisinin anavatanı.", [-85, 44.3], 5.4],
    ['Massachusetts', 'Massachusetts', 'Bay State (Körfez Eyaleti)', 'Boston', 'Boston', '~7 mn', 'Mayflower, Boston Çay Partisi, Harvard ve MIT. Küçük ama tarihin ve eğitimin merkezi.', [-71.8, 42.25], 7],
    ['Washington', 'Washington', 'Evergreen State (Hep Yeşil)', 'Olympia', 'Seattle', '~8 mn', 'Başkent Washington, DC ile karıştırma! Kuzeybatıda: Amazon, Microsoft, Starbucks ve yağmur.', [-120.5, 47.4], 5.6],
    ['Colorado', 'Colorado', 'Centennial State (Yüzüncü Yıl Eyaleti)', 'Denver', 'Denver', '~6 mn', "Kayalık Dağlar'ın kalbi. Kayak, dağcılık ve ABD'nin en sporcu şehirlerinden biri Denver.", [-105.5, 39], 5.8],
    ['Arizona', 'Arizona', 'Grand Canyon State (Büyük Kanyon Eyaleti)', 'Phoenix', 'Phoenix', '~7,6 mn', 'Çöller, kaktüsler ve Büyük Kanyon. Yaz saati uygulamayan nadir eyaletlerden.', [-111.7, 34.3], 5.8],
    ['Nevada', 'Nevada', 'Silver State (Gümüş Eyaleti)', 'Carson City', 'Las Vegas', '~3,3 mn', 'Kumarın yasal olduğu çöl eyaleti. Topraklarının çoğu federal devlete ait.', [-116.8, 39.3], 5.5],
    ['Louisiana', 'Louisiana', 'Pelican State (Pelikan Eyaleti)', 'Baton Rouge', 'New Orleans', '~4,6 mn', 'Fransız mirası o kadar güçlü ki ilçelere “county” değil “parish” denir. Caz ve Cajun mutfağı.', [-91.9, 31], 6],
    ['Tennessee', 'Tennessee', 'Volunteer State (Gönüllüler Eyaleti)', 'Nashville', 'Nashville', '~7,2 mn', "Müziğin eyaleti: Nashville'de country, Memphis'te blues ve Elvis.", [-86.3, 35.8], 6],
    ['Utah', 'Utah', 'Beehive State (Arı Kovanı Eyaleti)', 'Salt Lake City', 'Salt Lake City', '~3,5 mn', 'Mormonların kurduğu eyalet. Beş milli parkı ve ülkenin en genç nüfusu var.', [-111.7, 39.4], 5.8],
    ['Ohio', 'Ohio', 'Buckeye State', 'Columbus', 'Columbus', '~11,9 mn', 'Seçimlerde sık sık kaderi belirleyen “salıncak eyalet”. Wright kardeşler ve Neil Armstrong buralı.', [-82.8, 40.3], 6],
    ['Alaska', 'Alaska', 'The Last Frontier (Son Sınır)', 'Juneau', 'Anchorage', '~0,7 mn', "En büyük eyalet: Teksas'ın iki katından fazla. Başkent Juneau'ya karayolu bile yok, uçak ya da gemiyle gidilir!", [-152, 63.5], 3.4],
    ['Hawaii', 'Hawaii', 'Aloha State', 'Honolulu', 'Honolulu', '~1,4 mn', "Pasifik'in ortasında volkanik adalar. 1959'da 50. eyalet oldu. Barack Obama burada doğdu.", [-157.5, 20.6], 6.2],
  ];
  function statecards(el) {
    el.innerHTML = `<h4>Bir eyalete dokun</h4><div class="chips">${STATES.map((s, i) => `<button class="chip" data-i="${i}">${s[1]}</button>`).join('')}</div><div class="st-card muted">Haritada vurgulanacak.</div>`;
    const show = i => {
      const [name, tr, nick, cap, big, pop, txt, center, zoom] = STATES[i];
      el.querySelectorAll('[data-i]').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      const card = el.querySelector('.st-card');
      card.className = 'st-card';
      card.innerHTML = `<h3 style="margin:8px 0 2px">${tr}</h3><div class="muted">${nick}</div>
        <div class="facts" style="margin:8px 0"><div class="fact"><div class="v" style="font-size:16px">${cap}</div><div class="l">başkent</div></div><div class="fact"><div class="v" style="font-size:16px">${big}</div><div class="l">en büyük şehir</div></div><div class="fact"><div class="v" style="font-size:16px">${pop}</div><div class="l">nüfus</div></div></div>
        <p style="margin:0;font-size:14px">${txt}</p>`;
      MapCtl.setStates('game', { right: name });
      MapCtl.flyTo({ center, zoom }, 1400);
    };
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => show(+b.dataset.i));
    MapCtl.onStateClick(name => { const i = STATES.findIndex(s => s[0] === name); if (i >= 0) show(i); });
  }

  // ---------- time difference converter ----------
  const TZS = [['İstanbul', 'Europe/Istanbul'], ['New York (Doğu)', 'America/New_York'], ['Chicago (Merkez)', 'America/Chicago'], ['Denver (Dağ)', 'America/Denver'],
    ['Phoenix (Arizona)', 'America/Phoenix'], ['Los Angeles (Pasifik)', 'America/Los_Angeles'], ['Anchorage (Alaska)', 'America/Anchorage'], ['Honolulu (Hawaii)', 'Pacific/Honolulu']];
  const tzOffset = (zone, d = new Date()) => (new Date(d.toLocaleString('en-US', { timeZone: zone })) - new Date(d.toLocaleString('en-US', { timeZone: 'UTC' }))) / 60000;
  function tzconvert(el) {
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
  const SIZES = {
    'Kadın giyim': { from: 'TR/AB', to: 'ABD', rows: [[34, '2 (XS)'], [36, '4 (S)'], [38, '6 (S/M)'], [40, '8 (M)'], [42, '10 (L)'], [44, '12 (L)'], [46, '14 (XL)'], [48, '16 (XL)']] },
    'Erkek ceket/takım': { from: 'TR/AB', to: 'ABD (göğüs, inç)', rows: [[46, '36'], [48, '38'], [50, '40'], [52, '42'], [54, '44'], [56, '46']] },
    'Erkek pantolon': { from: 'TR/AB', to: 'ABD (bel, inç)', rows: [[44, '29'], [46, '30-31'], [48, '32'], [50, '34'], [52, '36'], [54, '38'], [56, '40']] },
    'Gömlek yakası': { from: 'cm', to: 'inç', rows: [[37, '14.5'], [38, '15'], [39, '15.5'], [41, '16'], [42, '16.5'], [43, '17'], [44, '17.5']] },
    'Kadın ayakkabı': { from: 'TR/AB', to: 'ABD', rows: [[36, '5.5'], [37, '6.5'], [38, '7'], [39, '8'], [40, '8.5'], [41, '9.5'], [42, '10']] },
    'Erkek ayakkabı': { from: 'TR/AB', to: 'ABD', rows: [[40, '7'], [41, '8'], [42, '8.5'], [43, '9.5'], [44, '10'], [45, '11'], [46, '12'], [47, '12.5']] },
  };
  function sizes(el) {
    let tab = 'Kadın giyim';
    const render = () => {
      const t = SIZES[tab];
      el.innerHTML = `<h4>Beden ve numara çevirici</h4><div class="chips">${Object.keys(SIZES).map(k => `<button class="chip ${k === tab ? 'on' : ''}" data-k="${k}">${k}</button>`).join('')}</div>
        <div style="overflow-x:auto"><table class="sz"><tr><th>${t.from}</th>${t.rows.map(r => `<td>${r[0]}</td>`).join('')}</tr><tr><th>${t.to}</th>${t.rows.map(r => `<td><b>${r[1]}</b></td>`).join('')}</tr></table></div>
        <div class="muted" style="margin-top:6px">Yaklaşık değerler, markaya göre yarım numara/bir beden oynar. ABD kesimleri genelde bol: Türkiye'de L giyiyorsan ABD'de M olabilir.</div>`;
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { tab = b.dataset.k; render(); });
    };
    render();
  }

  // ---------- city transit guide ----------
  const TRANSIT = [
    ['New York', 3, 'Metro 7/24 çalışır, araba bir yük.', [-73.98, 40.75]], ['Chicago', 3, '“L” trenleri ve otobüsler; havalimanından şehre trenle.', [-87.63, 41.88]],
    ['Washington, DC', 3, 'Temiz ve kolay Metro; anıtlar arası yürünür.', [-77.03, 38.9]], ['Boston', 3, '“T”: 1897\'de açılan ABD\'nin ilk metrosu. Şehir yürünebilir.', [-71.06, 42.36]],
    ['San Francisco', 3, 'BART, Muni otobüs/tramvayları ve teleferik tramvay.', [-122.42, 37.77]], ['Philadelphia', 2, 'SEPTA metro ve tramvayları; merkez yürünebilir.', [-75.16, 39.95]],
    ['Seattle', 2, 'Link hafif raylısı havalimanından merkeze gider.', [-122.33, 47.61]], ['New Orleans', 2, 'Tarihî tramvaylar; Fransız Mahallesi yürünür.', [-90.07, 29.95]],
    ['Miami', 2, 'Metrorail ve merkezde ücretsiz Metromover; plajlar için otobüs.', [-80.19, 25.77]], ['Denver', 2, 'Havalimanı treni ve hafif raylı; dağlar için araba şart.', [-104.99, 39.74]],
    ['Salt Lake City', 2, 'TRAX hafif raylı merkezi bağlar; parklar için araba.', [-111.89, 40.76]], ['San Diego', 2, 'Kırmızı “Trolley” tramvayı Meksika sınırına bile gider.', [-117.16, 32.72]],
    ['Las Vegas', 2, 'Strip\'te yürü ya da monoray; Strip dışı için araç.', [-115.17, 36.11]], ['Los Angeles', 1, 'Metro büyüyor ama şehir çok yayvan: araba ya da Uber.', [-118.24, 34.05]],
    ['Houston', 1, 'Toplu taşıma sınırlı, mesafeler devasa. Araba şart.', [-95.37, 29.76]], ['Dallas', 1, 'DART hafif raylısı var ama çoğu yer arabayla.', [-96.8, 32.78]],
    ['Atlanta', 1, 'MARTA havalimanı için iyi; geri kalanı arabayla.', [-84.39, 33.75]], ['Orlando', 1, 'Tema parkları arası servisler var; gerisi araba.', [-81.38, 28.54]],
    ['Phoenix', 1, 'Çöle yayılmış bir şehir, araba şart.', [-112.07, 33.45]],
  ];
  const T_LABEL = { 3: '🟢 Arabasız rahat', 2: '🟡 İdare eder', 1: '🔴 Araba şart' };
  function transit(el) {
    el.innerHTML = `<h4>Şehirde nasıl gezilir?</h4><div class="chips">${[3, 2, 1].map(r => `<span class="chip">${T_LABEL[r]}</span>`).join('')}</div>
      <div class="chips">${TRANSIT.map((c, i) => `<button class="chip" data-i="${i}">${c[0]}</button>`).join('')}</div><div class="tr-card muted">Bir şehre dokun.</div>`;
    el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
      const [n, r, txt, ll] = TRANSIT[+b.dataset.i];
      el.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', x === b));
      el.querySelector('.tr-card').className = 'tr-card';
      el.querySelector('.tr-card').innerHTML = `<p style="margin:6px 0 0;font-size:14px"><b>${n}</b> · ${T_LABEL[r]}<br>${txt}</p>`;
      MapCtl.flyTo({ center: ll, zoom: 9.5, pitch: 30 }, 1400);
    });
  }
  const TRANSIT_PINS = TRANSIT.map(([n, r, , ll]) => ({ n: `${T_LABEL[r].split(' ')[0]} ${n}`, ll }));

  // ---------- find-the-state game (click on the map) ----------
  function stategame(el, { stamp }) {
    const POOL = [['California', 'Kaliforniya'], ['Texas', 'Teksas'], ['Florida', 'Florida'], ['New York', 'New York'], ['Illinois', 'Illinois (Chicago)'],
      ['Colorado', 'Colorado'], ['Nevada', 'Nevada (Las Vegas)'], ['Washington', 'Washington eyaleti (Seattle)'], ['Massachusetts', 'Massachusetts (Boston)'],
      ['Louisiana', 'Louisiana (New Orleans)'], ['Utah', 'Utah'], ['Arizona', 'Arizona'], ['Pennsylvania', 'Pennsylvania'], ['Wyoming', 'Wyoming (Yellowstone)']];
    const rounds = POOL.slice().sort(() => Math.random() - .5).slice(0, 6);
    let i = 0, score = 0, locked = false;
    const ask = () => {
      if (i >= rounds.length) {
        el.innerHTML = `<h4>🎯 Eyaleti bul</h4><p><b>${score}/${rounds.length}</b> doğru! ${score >= 4 ? 'Harita senden sorulur.' : 'Yolculuk boyunca hepsini tek tek gezeceğiz.'}</p><button class="chip" id="sg-again">Tekrar oyna</button>`;
        el.querySelector('#sg-again').onclick = () => stategame(el, { stamp });
        MapCtl.onStateClick(null); MapCtl.setStates('game', {});
        return;
      }
      locked = false;
      MapCtl.setStates('game', {});
      el.innerHTML = `<h4>🎯 Eyaleti bul (${i + 1}/${rounds.length})</h4><p>Haritada şu eyalete tıkla: <b style="font-size:18px">${rounds[i][1]}</b></p><div class="muted">Puan: ${score}</div>`;
      MapCtl.onStateClick(name => {
        if (locked) return; locked = true;
        const right = rounds[i][0], ok = name === right;
        if (ok) score++;
        MapCtl.setStates('game', { right, wrong: ok ? null : name });
        el.querySelector('.muted').innerHTML = ok ? '✓ Doğru!' : `✗ Bu ${name}. Doğrusu yeşil olan.`;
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
    el.className = 'flips';
    el.innerHTML = items.map(f => `<div class="flip" tabindex="0"><div class="flip-in">
      <div class="flip-f"><span class="tag">🇹🇷 ${f.frontTag || 'Türkiye\'de'}</span><h5>${f.title}</h5>${f.tr}<div class="muted" style="margin-top:6px">Çevirmek için dokun ↻</div></div>
      <div class="flip-b"><span class="tag">🇺🇸 ${f.backTag || 'ABD\'de'}</span><h5>${f.title}</h5>${f.us}</div></div></div>`).join('');
    el.querySelectorAll('.flip').forEach(f => {
      f.onclick = () => f.classList.toggle('on');
      f.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f.classList.toggle('on'); } };
    });
  }

  // ---------- quiz ----------
  function quiz(el, { items, stamp }) {
    let answered = 0, right = 0;
    el.className = 'widget quiz';
    el.innerHTML = `<h4>🧭 Mini quiz${stamp ? ' — damganı kazan' : ''}</h4>` + items.map((q, i) => `<div class="q" data-q="${i}"><p>${i + 1}. ${q.q}</p>
      ${q.o.map((o, k) => `<button class="opt" data-k="${k}">${o}</button>`).join('')}<div class="ex"></div></div>`).join('') + '<div class="qres"></div>';
    el.querySelectorAll('.q').forEach(qe => {
      const q = items[+qe.dataset.q];
      qe.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const k = +b.dataset.k;
        qe.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.k === q.a) x.classList.add('right'); });
        if (k !== q.a) { b.classList.add('wrong'); Sound.fx.buzz(); } else { right++; Sound.fx.ding(); }
        qe.querySelector('.ex').textContent = (k === q.a ? '✓ Doğru! ' : '✗ ') + (q.ex || '');
        if (++answered === items.length) {
          el.querySelector('.qres').innerHTML = `<p><b>${right}/${items.length}</b> doğru.</p>`;
          if (stamp) App.award(stamp);
        }
      });
    });
  }

  // ---------- calendar ----------
  function calendar(el) {
    el.innerHTML = `<h4>ABD\'nin önemli günleri</h4><div class="muted" style="margin-bottom:8px">🏛 = federal resmî tatil (11 gün): bankalar, postaneler, devlet daireleri kapalı. Mağazalar çoğunlukla açık ve indirimde.</div><div class="calendar">${HOLIDAYS.map((h, i) => `<button class="cal-day" data-i="${i}"><span class="m">${h.fed ? '🏛 ' : ''}${h.m}</span><span class="n">${h.n}</span></button>`).join('')}</div><div class="cal-detail"></div>`;
    const show = i => {
      const h = HOLIDAYS[i];
      el.querySelectorAll('.cal-day').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      el.querySelector('.cal-detail').innerHTML = `${h.img ? App.imgTag(h.img) : ''}<h3 style="margin:0">${h.n}</h3><div class="muted">${h.d}${h.fed ? ' · 🏛 federal resmî tatil' : ' · resmî tatil değil'}</div><p style="margin:.4em 0 0">${h.t}</p>`;
    };
    el.querySelectorAll('.cal-day').forEach(b => b.onclick = () => show(+b.dataset.i));
    show(HOLIDAYS.findIndex(h => h.n === 'Şükran Günü'));
  }

  function passport(el) {
    const got = App.state.stamps;
    el.innerHTML = `<div class="passport">${App.STAMPS.map(s => `<div class="stamp ${got.has(s.id) ? 'got' : ''}"><div><span class="e">${s.e}</span>${s.label}</div></div>`).join('')}</div>
      <p class="muted" style="margin-top:10px">${got.size} / ${App.STAMPS.length} damga. Eksikler için bölüm sonlarındaki quizleri çöz.</p>`;
  }

  function credits(el) {
    const tracks = [...Object.values(window.AUDIO || {}), ...Object.values(window.MEDIA || {})];
    const imgs = Object.entries(window.IMAGES || {});
    el.innerHTML = `<p class="muted">Tüm fotoğraflar Wikimedia Commons\'tan, özgür lisanslarla kullanılmıştır.</p><ol class="credits-list">${imgs.map(([k, m]) =>
      `<li><a href="${m.page}" target="_blank" rel="noopener">${esc(m.file)}</a> — ${esc(m.artist)} · ${m.licenseUrl ? `<a href="${m.licenseUrl}" target="_blank" rel="noopener">${esc(m.license)}</a>` : esc(m.license)}</li>`).join('')}</ol>
      <h4 style="margin-top:16px">Müzik, videolar ve hayvan sesleri</h4><p class="muted">Kamu malı ve özgür lisanslı kayıtlar (ABD askerî bandoları, 1926 öncesi kayıtlar, milli park ses arşivleri), Wikimedia Commons'tan doğrudan akış. Diğer ses efektleri tarayıcıda sentezlenir. Şehir yürüyüşü videoları YouTube'dan gömülüdür.</p>
      <ol class="credits-list">${tracks.map(m => `<li><a href="${m.page}" target="_blank" rel="noopener">${esc(m.title)}</a> — ${esc(m.artist)} · ${esc(m.license)}</li>`).join('')}</ol>`;
  }

  // league seasons on a 12-month strip; current month highlighted
  function sports(el) {
    const MON = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
    const L = [
      ['🏈 NFL', [9, 10, 11, 12, 1, 2], 'Amerikan futbolu: eylül-ocak normal sezon, şubatta Super Bowl'],
      ['🎓 Üni. futbolu', [8, 9, 10, 11, 12, 1], 'Cumartesileri; yılbaşında “bowl” maçları'],
      ['🏀 NBA', [10, 11, 12, 1, 2, 3, 4, 5, 6], 'Basketbol: nisan-haziran arası playoff'],
      ['🏒 NHL', [10, 11, 12, 1, 2, 3, 4, 5, 6], 'Buz hokeyi: şampiyonluk kupası Stanley Cup'],
      ['⚾ MLB', [3, 4, 5, 6, 7, 8, 9, 10], 'Beyzbol: ekimde World Series'],
      ['⚽ MLS', [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], "Futbol: Avrupa'nın aksine yaz boyunca oynanır"],
    ];
    const now = new Date().getMonth() + 1;
    el.innerHTML = `<h4>Hangi ay hangi spor?</h4><div class="season-wrap"><table class="season"><thead><tr><th></th>${MON.map((m, i) => `<th class="${i + 1 === now ? 'now' : ''}">${m}</th>`).join('')}</tr></thead><tbody>${
      L.map(([n, ms, d]) => `<tr><th title="${d}">${n}</th>${MON.map((m, i) => `<td class="${ms.includes(i + 1) ? 'on' : ''} ${i + 1 === now ? 'now' : ''}" title="${ms.includes(i + 1) ? n + ': ' + m : ''}"></td>`).join('')}</tr>`).join('')
    }</tbody></table></div><p class="muted">Bu ay vurgulu sütun. Satır adının üzerine gelince ayrıntı çıkar. Sonbahar, Amerikan sporunun zirvesidir: Ekimde dört lig aynı anda oynar.</p>`;
  }

  const registry = { tzconvert, sizes, transit, statecards, stategame, donut, climate, fahrenheit, converter, clocks, tip, regions, legend, flips, quiz, calendar, passport, credits, sports };
  function mount(el, w) {
    el.classList.add('widget');
    try { registry[w.type](el, w); } catch (e) { console.error('widget failed', w.type, e); el.textContent = 'Bu bileşen yüklenemedi.'; }
  }
  return { mount, HOLIDAYS, TRANSIT_PINS };
})();
