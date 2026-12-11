// İngiltere'ye özel harita animasyonları: bölgeler, rota, tarih sahneleri. Tarih çizgileri şematiktir.
(() => {
  window.STATE_MODES = {};
  window.SCENES = K => {
    const { flyTo, caption, animateLines, pin, battles, setStates, alive, sleep, path } = K;
    const ICON = e => `<div style="font-size:22px">${e}</div>`;
    const S = (...a) => window.Sound && Sound.fx && Sound.fx[a[0]] && Sound.fx[a[0]](...a.slice(1));
    return {
      async regions(t) { setStates('regions'); await flyTo({ center: [-1.9, 52.9], zoom: 5.4 }, 1800); },

      async 'england-route'(t) {
        await flyTo({ center: [-2.3, 53], zoom: 5.2, pitch: 0 }, 1400);
        if (!alive(t)) return;
        caption('Heathrow\'dan Göller Bölgesi\'ne: tren, araba, otobüs ve Thames teknesi');
        const color = { train: '#1f4e8c', car: '#2c7a4b', bus: '#a0662d', ferry: '#1d6fa3', walk: '#6e6875' };
        const lines = Object.values(window.LEGS || {}).flatMap(l => l.segments).filter(s => s.route)
          .map(s => ({ coords: window.ROUTES[s.route], color: color[s.mode] || '#b23a2e', width: 3 }));
        await animateLines(lines, 6000, t);
        if (alive(t)) caption(null);
      },

      async romans(t) {
        await flyTo({ center: [-1.8, 53], zoom: 5.4 }, 1600);
        if (!alive(t)) return;
        caption('MS 43: İmparator Claudius\'un lejyonları Kent kıyısına çıkıyor');
        await animateLines([{ coords: path([[1.33, 51.29], [1.07, 51.28], [.51, 51.39], [-.09, 51.51]], 10), color: '#a0662d', width: 4, icon: ICON('🦅') }], 2600, t);
        if (!alive(t)) return;
        pin([-.09, 51.51], '🏛️ Londinium');
        caption('Roma yolları her yöne: Watling Street, Ermine Street, Fosse Way');
        await animateLines([
          { coords: path([[-.09, 51.51], [-.34, 51.75], [-1.1, 52.3], [-2.08, 52.7], [-2.75, 52.7]], 10), color: '#a0662d', width: 3 },
          { coords: path([[-.09, 51.51], [-.08, 52.2], [-.55, 53.23], [-1.08, 53.96]], 10), color: '#a0662d', width: 3 },
          { coords: path([[-3.53, 50.72], [-2.36, 51.38], [-1.55, 52.28], [-.55, 53.23]], 10), color: '#a0662d', width: 3 },
        ], 3600, t);
        if (!alive(t)) return;
        pin([.9, 51.89], '🔥 Camulodunum (Colchester)'); pin([-1.08, 53.96], '🏛️ Eboracum (York)'); pin([-2.36, 51.38], '♨️ Aquae Sulis (Bath)');
        caption('MS 60-61: Kraliçe Boudica isyan edip Colchester ve Londinium\'u yakıyor');
        S('boom'); await sleep(2600);
        if (!alive(t)) return;
        await flyTo({ center: [-2.2, 54.9], zoom: 7 }, 1600);
        caption('MS 122: Hadrian Duvarı, Tyne\'dan Solway\'e 117 km');
        await animateLines([{ coords: path([[-1.53, 54.99], [-1.9, 55.0], [-2.33, 55.01], [-2.6, 55.0], [-2.93, 54.9], [-3.27, 54.95]], 10), color: '#7a5230', width: 5 }], 3000, t);
        if (alive(t)) caption('410 civarı: Roma ordusu adadan çekiliyor');
      },

      async vikings(t) {
        await flyTo({ center: [-.5, 54], zoom: 5.2 }, 1600);
        if (!alive(t)) return;
        caption('793: Norveç\'ten gelen Vikingler Lindisfarne Manastırı\'nı yağmalıyor');
        await animateLines([{ coords: path([[5.3, 60.4], [1.5, 57.5], [-1.8, 55.67]], 10), color: '#1d6fa3', width: 4, icon: ICON('⛵') }], 2600, t);
        if (!alive(t)) return;
        pin([-1.8, 55.67], '🔥 Lindisfarne'); S('boom');
        await sleep(1200);
        caption('866: Danimarkalılar York\'u alıyor, adı Jórvík oluyor');
        await animateLines([{ coords: path([[8, 56], [3, 54.5], [-.1, 53.7], [-1.08, 53.96]], 10), color: '#1d6fa3', width: 4, icon: ICON('⛵') }], 2400, t);
        if (!alive(t)) return;
        pin([-1.08, 53.96], '🪓 Jórvík');
        caption('878: Kral Alfred, Edington\'da Guthrum\'u yeniyor; ada ikiye bölünüyor');
        await animateLines([{ coords: path([[-.1, 51.5], [-.8, 51.9], [-1.8, 52.6], [-2.4, 53.3], [-2.9, 53.4]], 8), color: '#b23a2e', width: 5 }], 2400, t);
        if (alive(t)) caption('Kuzeydoğu “Danelaw” (Danimarka hukuku), güneybatı Wessex. 927\'de Æthelstan ilk İngiltere kralı oluyor');
      },

      async 'norman-1066'(t) {
        await battles([
          { y: '25 Eylül 1066', c: 'Norveç Kralı Harald Hardrada York yakınlarına çıkıyor; Kral Harold kuzeye koşuyor', n: 'Stamford Bridge', ll: [-.91, 53.99],
            cam: { center: [-1, 53.2], zoom: 5.8 }, move: [[-.13, 51.5], [-.6, 52.6], [-.91, 53.99]], moveMs: 2400 },
          { y: '28 Eylül 1066', c: 'Normandiya Dükü William, Pevensey\'e çıkıyor. Harold aynı yolu bu kez güneye yürüyor', n: 'Pevensey', ll: [.33, 50.82],
            cam: { center: [-.3, 51.2], zoom: 6.6 }, move: [[-.4, 49.3], [-.1, 50.1], [.33, 50.82]], moveMs: 2200, icon: ICON('⛵') },
          { y: '14 Ekim 1066', c: 'Hastings Muharebesi: Kral Harold savaş meydanında ölüyor', n: 'Hastings', ll: [.487, 50.914],
            cam: { center: [.3, 51.0], zoom: 8 }, move: [[-.91, 53.99], [-.13, 51.5], [.487, 50.914]], moveMs: 2400 },
        ], t, { kind: 'musket' });
        if (!alive(t)) return;
        await animateLines([{ coords: path([[.487, 50.914], [.0, 51.3], [-.13, 51.5]], 8), color: '#c8102e', width: 4, icon: ICON('👑') }], 2000, t);
        if (alive(t)) { pin([-.1273, 51.4993], '👑 Westminster Abbey'); caption('25 Aralık 1066: William Westminster Abbey\'de taç giyiyor'); }
      },

      async armada(t) {
        await flyTo({ center: [-3.5, 52], zoom: 4.6 }, 1600);
        if (!alive(t)) return;
        caption('Temmuz 1588: 130 gemilik İspanyol Armadası Manş\'a giriyor');
        await animateLines([{ coords: path([[-8.4, 43.4], [-6, 48.5], [-4.6, 49.9], [-2, 50.3], [.5, 50.6], [1.6, 51]], 12), color: '#c9a227', width: 5, icon: ICON('⛵') }], 4200, t);
        if (!alive(t)) return;
        pin([-4.14, 50.37], '🎯 Plymouth: Drake\'in filosu');
        pin([2.1, 51.0], '🔥 Gravelines: ateş gemileri'); S('boom'); S('boom', .4); S('volley', 8, 1);
        await sleep(1800);
        if (!alive(t)) return;
        caption('Fırtınalar Armada\'yı İskoçya ve İrlanda\'nın çevresinden dolanmaya zorluyor; gemilerin yaklaşık üçte biri dönemiyor');
        await animateLines([{ coords: path([[2.4, 51.4], [3, 55], [0, 59.5], [-5, 59.2], [-10, 56], [-11, 52.5], [-8.4, 43.6]], 14), color: '#c9a227', width: 3, icon: ICON('🌊') }], 4200, t);
      },

      async levant(t) {
        await flyTo({ center: [12, 44], zoom: 3.6 }, 1800);
        if (!alive(t)) return;
        caption('1580: III. Murad İngiliz tüccarlara ticaret ayrıcalığı (ahidname) veriyor');
        pin([28.98, 41.01], '🕌 İstanbul'); pin([-.08, 51.5], '👑 Londra');
        await animateLines([{ coords: path([[-.08, 51.5], [1.2, 50.9], [-5, 48.6], [-9.5, 43], [-9.4, 38.7], [-5.6, 36], [3, 37.6], [12, 37.4], [15.6, 37], [22, 36], [26.2, 39.9], [28.98, 41.01]], 14), color: '#1d6fa3', width: 4, icon: ICON('⛵') }], 5200, t);
        if (!alive(t)) return;
        pin([27.14, 38.42], '☕ İzmir (Smyrna)');
        caption('Levant Company kumaş götürüp ipek, kuru üzüm, pamuk ve kahve getiriyor');
      },

      async crimea(t) {
        await flyTo({ center: [18, 46], zoom: 3.5 }, 1800);
        if (!alive(t)) return;
        caption('1854: Osmanlı, İngiltere ve Fransa Rusya\'ya karşı aynı safta');
        await animateLines([{ coords: path([[-1.1, 50.8], [-5, 48.6], [-9.5, 43], [-5.6, 36], [12, 37.4], [22, 36], [26.2, 39.9], [29.02, 41.0]], 14), color: '#1d6fa3', width: 4, icon: ICON('⛴️') }], 4200, t);
        if (!alive(t)) return;
        pin([29.02, 41.01], '🏥 Selimiye Kışlası, Üsküdar');
        await animateLines([{ coords: path([[29.05, 41.2], [31, 43], [33.4, 44.6]], 10), color: '#b23a2e', width: 4, icon: ICON('⚔️') }], 2200, t);
        if (!alive(t)) return;
        pin([33.52, 44.6], '💥 Sivastopol kuşatması'); S('boom'); S('boom', .5);
        caption('Yaralılar Karadeniz\'den Üsküdar\'a taşınıyor; Florence Nightingale Kasım 1854\'te geliyor');
      },

      async gallipoli(t) {
        await flyTo({ center: [26.3, 40.15], zoom: 8.6 }, 1800);
        if (!alive(t)) return;
        caption('18 Mart 1915: İngiliz ve Fransız zırhlıları Boğaz\'ı zorluyor; mayınlara çarpıp geri çekiliyor');
        await animateLines([{ coords: path([[26.05, 39.95], [26.25, 40.02], [26.35, 40.08]], 8), color: '#1d6fa3', width: 4, icon: ICON('🚢') }], 2200, t);
        if (!alive(t)) return;
        S('boom'); S('boom', .4); pin([26.36, 40.07], '💥 Mayın hattı');
        await sleep(1400);
        if (!alive(t)) return;
        caption('25 Nisan 1915: İngilizler Seddülbahir\'e, Avustralya ve Yeni Zelandalılar Arıburnu\'na çıkıyor');
        pin([26.19, 40.05], '⚔️ Seddülbahir'); pin([26.28, 40.24], '⚔️ Arıburnu'); S('volley', 8, 1);
        await sleep(1800);
        if (alive(t)) caption('Ocak 1916: Müttefikler yarımadadan çekiliyor. İki taraftan on binlerce asker hayatını kaybetti');
      },

      async blitz(t) {
        // plane icons only, no drawn lines: grey Luftwaffe bombers, green RAF Spitfires
        const wing = 'M12 2c.8 0 1.3.9 1.3 2v5.2l7.7 4.6v2l-7.7-2.4v4.4l2.2 1.7V21L12 20l-3.5 1v-1.5l2.2-1.7v-4.4L3 15.8v-2l7.7-4.6V4c0-1.1.5-2 1.3-2z';
        const BOMBER = `<svg class="bz" width="30" height="30" viewBox="0 0 24 24" style="display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))"><path fill="#4b5157" stroke="#e6e6e6" stroke-width=".6" d="${wing}"/><path d="M6.2 13.2h2M7.2 12.2v2M15.8 13.2h2M16.8 12.2v2" stroke="#111" stroke-width=".9"/></svg>`;
        const SPIT = `<svg class="bz" width="26" height="26" viewBox="0 0 24 24" style="display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))"><path fill="#5b6b3a" stroke="#f2efe4" stroke-width=".6" d="${wing}"/><circle cx="7" cy="13.3" r="1.2" fill="#1f3f8f"/><circle cx="7" cy="13.3" r=".5" fill="#c8102e"/><circle cx="17" cy="13.3" r="1.2" fill="#1f3f8f"/><circle cx="17" cy="13.3" r=".5" fill="#c8102e"/></svg>`;
        const fly = (list, ms) => animateLines(list.map(([from, to, icon]) => ({ coords: path([from, to], 60), color: 'rgba(0,0,0,0)', width: 0, icon, rotate: true })), ms, t);
        const land = () => document.querySelectorAll('.bz').forEach(e => e.closest('.mover')?.remove());
        await flyTo({ center: [0, 51.2], zoom: 5.6 }, 1600);
        if (!alive(t)) return;
        caption('Mayıs-Haziran 1940: Dunkerque\'ten 338 bin asker küçük teknelerle kurtarılıyor');
        const boat = '<div class="bz" style="font-size:22px">⛵</div>';
        await animateLines([[51.05, 51.12], [51.08, 51.2], [51.02, 51.0]].map(([y0, y1], i) => ({ coords: path([[2.37 - i * .08, y0], [1.32 + i * .05, y1]], 40), color: 'rgba(0,0,0,0)', width: 0, icon: boat })), 2600, t);
        land();
        if (!alive(t)) return;
        caption('Temmuz-Ekim 1940: Britanya Muharebesi. Alman bombardıman uçakları Manş\'ı geçiyor, Spitfire\'lar havalanıyor');
        S('plane', 5);
        const raid = [[[1.9, 50.95], [.05, 51.45]], [[2.1, 50.85], [.2, 51.38]], [[1.7, 51.1], [-.15, 51.52]], [[2.3, 51.0], [.35, 51.55]]].map(([a, b]) => [a, b, BOMBER]);
        const rise = [[[.03, 51.33], [1.05, 51.22]], [[.2, 51.54], [1.15, 51.35]], [[-.71, 50.85], [.6, 51.05]]].map(([a, b]) => [a, b, SPIT]);
        await fly([...raid, ...rise], 4200);
        land();
        if (!alive(t)) return;
        caption('Eylül 1940 - Mayıs 1941: Blitz. Alman bombardıman uçakları her gece İngiliz şehirlerinde');
        const raids = [[-.12, 51.5], [-1.51, 52.41], [-2.98, 53.4], [-1.9, 52.48], [-2.6, 51.45], [-1.1, 50.8]];
        S('plane', 5);
        await fly(raids.flatMap(c => [[[2.3, 49.5], c, BOMBER], [[2.0, 49.2], [c[0] + .12, c[1] - .08], BOMBER]]), 4800);
        land();
        for (const [i, c] of raids.entries()) { if (!alive(t)) return; pin(c, i ? '💥' : '💥 Londra'); S('boom', i * .2); }
        await sleep(1200);
        if (alive(t)) caption('Londralılar geceleri metro istasyonlarında uyuyor; Coventry\'nin katedrali yıkılıyor');
      },
    };
  };
})();
