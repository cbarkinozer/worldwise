// Türkiye'ye özel harita animasyonları: bölgeler, tarih sahneleri, fay hatları.
(() => {
  window.STATE_MODES = {};
  window.SCENES = K => {
    const { flyTo, caption, animateLines, pin, mover, battles, setStates, alive, sleep, path } = K;
    const ICON = e => `<div style="font-size:22px">${e}</div>`;
    return {
      async regions(t) { setStates('regions'); await flyTo({ center: [35.3, 39], zoom: 5.1 }, 1800); },

      async neolithic(t) {
        await flyTo({ center: [35.5, 38.2], zoom: 5.4 }, 1800);
        const sites = [
          ['Göbeklitepe · MÖ ~9600', [38.922, 37.223]], ['Çayönü · MÖ ~8600', [39.727, 38.217]],
          ['Aşıklı Höyük · MÖ ~8200', [34.35, 38.35]], ['Çatalhöyük · MÖ ~7400', [32.828, 37.667]],
        ];
        for (const [n, ll] of sites) {
          if (!alive(t)) return;
          caption(n); pin(ll, '🏺 ' + n.split(' · ')[0]); Sound.fx.ding?.();
          await sleep(1500);
        }
        if (alive(t)) caption('Avcı-toplayıcılardan ilk köylere: tarım Bereketli Hilal\'de başladı');
      },

      async alexander(t) {
        await flyTo({ center: [31.5, 38.6], zoom: 5.3 }, 1800);
        if (!alive(t)) return;
        caption('MÖ 334: İskender Çanakkale Boğazı\'nı geçiyor');
        await animateLines([{ coords: path([[26.35, 40.25], [27.25, 40.2], [28.04, 38.49], [27.34, 37.94], [27.28, 37.53], [27.43, 37.04], [29.5, 36.9], [30.7, 36.9], [31.2, 38.2], [31.99, 39.65], [32.85, 39.93], [34.6, 38.7], [34.9, 36.92], [36.2, 36.84]], 12), color: '#a0662d', width: 4, icon: ICON('🐎') }], 9000, t, p => {
          if (p > .12 && p < .14) caption('Granikos (Biga Çayı): Pers ordusu yenildi');
          if (p > .3 && p < .32) caption('Sardes, Efes, Milet: İyon kentleri birer birer açılıyor');
          if (p > .42 && p < .44) caption('Halikarnas (Bodrum) kuşatması');
          if (p > .62 && p < .64) caption('Gordion: İskender düğümü kılıcıyla kesiyor');
          if (p > .86 && p < .88) caption('Kilikya Kapıları\'ndan Toroslar\'ı aşıyor');
        });
        if (!alive(t)) return;
        pin([36.2, 36.84], '⚔️ İssos (MÖ 333)', { cls: 'battle' }); Sound.fx.volley(6, .8);
        caption('MÖ 333, İssos (İskenderun yakını): Pers Kralı III. Darius kaçıyor');
      },

      async manzikert(t) {
        await flyTo({ center: [37.5, 39.8], zoom: 5 }, 1800);
        if (!alive(t)) return;
        caption('1071 yazı: Bizans ordusu doğuya, Selçuklu ordusu kuzeye yürüyor');
        await animateLines([
          { coords: path([[28.98, 41.01], [30.5, 40.7], [32.85, 39.93], [37.02, 39.75], [39.5, 39.75], [41.27, 39.9], [42.54, 39.14]], 12), color: '#6250d6', width: 4, icon: ICON('🛡️') },
          { coords: path([[44.95, 38.55], [43.8, 38.9], [42.54, 39.14]], 12), color: '#1baf7a', width: 4, icon: ICON('🏹') },
        ], 6500, t);
        if (!alive(t)) return;
        pin([42.54, 39.14], '⚔️ Malazgirt', { cls: 'battle' }); Sound.fx.volley(8, 1); Sound.fx.gallop?.(2);
        caption('26 Ağustos 1071: Alp Arslan kazanıyor, İmparator Romanos Diogenes esir düşüyor');
        await sleep(3000);
        if (!alive(t)) return;
        await flyTo({ center: [33, 39.5], zoom: 5.3 }, 1600);
        pin([29.72, 40.43], '🏰 İznik · ilk başkent (1075)'); await sleep(900);
        pin([32.49, 37.87], '🏰 Konya · başkent (1097 sonrası)');
        caption('Anadolu Selçuklu Devleti: Anadolu bir Türk yurdu olmaya başlıyor');
      },

      async ottoman(t) {
        await flyTo({ center: [30, 40.2], zoom: 5.6 }, 1600);
        const badge = mover('<div class="year-badge">1299</div>', [26.5, 42.6], '');
        const steps = [
          [1299, 'Söğüt: Osman Bey\'in küçük beyliği', [30.18, 40.02]],
          [1326, 'Bursa alınıyor, ilk büyük başkent', [29.06, 40.18], null],
          [1354, 'Gelibolu: Rumeli\'ye geçiş', [26.67, 40.41]],
          [1365, 'Edirne yeni başkent (alınış tarihi 1361-69 arası tartışmalı)', [26.56, 41.68]],
          [1389, 'I. Kosova Savaşı: Balkanlar\'ın kapısı açılıyor', [21.1, 42.7], { center: [27, 41], zoom: 4.3 }],
          [1453, 'İstanbul\'un fethi: imparatorluk doğuyor', [28.98, 41.01]],
          [1517, 'Yavuz Sultan Selim Kahire\'ye giriyor', [31.24, 30.04], { center: [31, 37], zoom: 3.4 }],
          [1526, 'Mohaç: Macaristan ele geçiyor', [18.68, 45.99], { center: [28, 41], zoom: 3.2 }],
          [1529, 'Viyana kuşatması (başarısız)', [16.37, 48.21]],
          [1534, 'Bağdat alınıyor', [44.36, 33.31]],
          [1538, 'Preveze: Barbaros Akdeniz\'e hâkim', [20.75, 38.96]],
          [1683, 'İkinci Viyana kuşatması: geri çekiliş başlıyor', [16.37, 48.21]],
        ];
        for (const [y, txt, ll, cam] of steps) {
          if (!alive(t)) return;
          if (cam) await flyTo(cam, 1200);
          badge.getElement().firstChild.textContent = y;
          caption(`${y} · ${txt}`);
          pin(ll, y === 1529 || y === 1683 ? `⛔ ${y}` : `🚩 ${y}`);
          Sound.fx.boom?.(.2);
          await sleep(1700);
        }
        caption('En geniş hâliyle üç kıtada bir imparatorluk');
      },

      async conquest(t) {
        await flyTo({ center: [28.965, 41.025], zoom: 12.2, pitch: 35 }, 2200);
        if (!alive(t)) return;
        caption('1452: Rumeli Hisarı dört ayda yükseliyor');
        await flyTo({ center: [29.0, 41.05], zoom: 11.4, pitch: 30 }, 1200);
        pin([29.056, 41.085], '🏰 Rumeli Hisarı'); await sleep(1600);
        if (!alive(t)) return;
        caption('Haliç girişine zincir gerildi: Osmanlı donanması içeri giremiyor');
        await animateLines([{ coords: [[28.986, 41.016], [28.977, 41.022]], color: '#444', width: 5 }], 1200, t);
        await sleep(800);
        if (!alive(t)) return;
        caption('Kara surları: Şahi topları dövüyor');
        await animateLines([{ coords: [[28.922, 40.994], [28.925, 41.008], [28.927, 41.02], [28.935, 41.03], [28.943, 41.04]], color: '#b23a2e', width: 6 }], 1500, t);
        Sound.fx.boom(); Sound.fx.boom(.6); Sound.fx.boom(1.2);
        pin([28.925, 41.012], '💥 Topkapı surları', { cls: 'battle' });
        await sleep(1800);
        if (!alive(t)) return;
        caption('22 Nisan 1453: Gemiler karadan, Beyoğlu tepelerinin üstünden Haliç\'e indiriliyor');
        await animateLines([{ coords: path([[29.001, 41.039], [28.993, 41.042], [28.985, 41.041], [28.976, 41.038], [28.968, 41.034], [28.962, 41.031]], 6), color: '#1f4e8c', width: 4, icon: ICON('⛵') }], 5000, t);
        if (!alive(t)) return;
        pin([28.962, 41.031], '⛵ Kasımpaşa');
        await sleep(1200);
        caption('29 Mayıs 1453: Konstantinopolis düşüyor. 21 yaşındaki II. Mehmed artık “Fatih”');
        Sound.fx.boom(); Sound.fx.volley(8, 1.2);
      },

      async gallipoli(t) {
        await flyTo({ center: [26.35, 40.17], zoom: 9.4, pitch: 20 }, 2000);
        if (!alive(t)) return;
        caption('8 Mart 1915: Nusret gemisi Erenköy koyuna gizlice 26 mayın döşüyor');
        await animateLines([{ coords: [[26.40, 40.15], [26.33, 40.10], [26.30, 40.07]], color: '#444', width: 3, icon: ICON('⚓') }], 2200, t);
        pin([26.3, 40.07], '💣 Mayın hattı');
        await sleep(1000);
        if (!alive(t)) return;
        caption('18 Mart 1915: İngiliz ve Fransız zırhlıları Boğaz\'a giriyor');
        await animateLines([
          { coords: [[26.12, 40.0], [26.22, 40.04], [26.28, 40.07]], color: '#1f4e8c', width: 4, icon: ICON('🚢') },
          { coords: [[26.14, 39.98], [26.24, 40.02], [26.31, 40.06]], color: '#1f4e8c', width: 4, icon: ICON('🚢') },
        ], 3000, t);
        Sound.fx.boom(); Sound.fx.boom(.4); Sound.fx.boom(.9);
        pin([26.29, 40.07], '💥 3 zırhlı battı', { cls: 'battle' });
        caption('Üç zırhlı batıyor, üçü ağır yaralanıyor: “Çanakkale geçilmez”');
        await sleep(2600);
        if (!alive(t)) return;
        await flyTo({ center: [26.27, 40.17], zoom: 9.6 }, 1200);
        await battles([
          { y: '25 Nisan 1915', c: 'Arıburnu (Anzak Koyu): Avustralya ve Yeni Zelanda askerleri karaya çıkıyor', n: 'Arıburnu', ll: [26.276, 40.238], move: [[26.2, 40.24], [26.276, 40.238]], icon: ICON('🚤'), moveColor: '#1f4e8c' },
          { y: '25 Nisan 1915', c: 'Seddülbahir: İngilizler yarımadanın ucuna çıkıyor', n: 'Seddülbahir', ll: [26.19, 40.05], move: [[26.12, 40.02], [26.19, 40.05]], icon: ICON('🚤'), moveColor: '#1f4e8c' },
          { y: 'Ağustos 1915', c: 'Conkbayırı ve Anafartalar: Yarbay Mustafa Kemal yarmayı durduruyor', n: 'Conkbayırı', ll: [26.324, 40.246], wait: 2600 },
        ], t, { kind: 'musket' });
        if (alive(t)) caption('Ocak 1916: İtilaf kuvvetleri yarımadadan çekiliyor. İki taraftan toplam 100 binden fazla ölü');
      },

      async independence(t) {
        await flyTo({ center: [34.5, 39.9], zoom: 5.4 }, 1800);
        if (!alive(t)) return;
        pin([27.14, 38.42], '⚓ 15 Mayıs 1919: İzmir işgal ediliyor', { cls: 'battle' });
        caption('15 Mayıs 1919: Yunan ordusu İzmir\'e çıkıyor');
        await sleep(2000);
        if (!alive(t)) return;
        caption('19 Mayıs 1919: Mustafa Kemal Samsun\'a çıkıyor');
        pin([36.33, 41.29], '⛴️ Samsun · 19 Mayıs');
        await animateLines([{ coords: path([[36.33, 41.29], [35.66, 40.97], [35.83, 40.65], [38.5, 40.2], [41.27, 39.9], [39.3, 39.8], [37.02, 39.75], [35.5, 39.6], [32.85, 39.93]], 10), color: '#b23a2e', width: 4, icon: ICON('🐎') }], 8000, t, p => {
          if (p > .14 && p < .16) caption('22 Haziran · Amasya Genelgesi: “Milletin istiklalini yine milletin azim ve kararı kurtaracaktır”');
          if (p > .42 && p < .44) caption('Temmuz-Ağustos · Erzurum Kongresi');
          if (p > .62 && p < .64) caption('Eylül · Sivas Kongresi');
          if (p > .9 && p < .92) caption('27 Aralık 1919 · Ankara');
        });
        if (!alive(t)) return;
        pin([32.85, 39.93], '🏛 TBMM · 23 Nisan 1920'); await sleep(1600);
        await flyTo({ center: [30.5, 39.2], zoom: 6.2 }, 1400);
        await battles([
          { y: 'Ocak ve Mart-Nisan 1921', c: 'I. ve II. İnönü: düzenli ordunun ilk zaferleri', n: 'İnönü', ll: [30.14, 39.81] },
          { y: 'Ağustos-Eylül 1921', c: 'Sakarya: 22 gün 22 gece süren meydan muharebesi', n: 'Sakarya', ll: [32.0, 39.45], wait: 2400 },
          { y: '26 Ağustos 1922', c: 'Büyük Taarruz: Kocatepe\'den saldırı başlıyor', n: 'Kocatepe', ll: [30.48, 38.69] },
          { y: '30 Ağustos 1922', c: 'Başkomutanlık Meydan Muharebesi (Dumlupınar)', n: 'Dumlupınar', ll: [29.98, 38.85], wait: 1500 },
          { y: '9 Eylül 1922', c: '“Ordular, ilk hedefiniz Akdeniz\'dir, ileri!” Türk süvarileri İzmir\'e giriyor', n: 'İzmir', ll: [27.14, 38.42], move: [[29.98, 38.85], [28.9, 38.6], [28.0, 38.5], [27.14, 38.42]], moveColor: '#b23a2e', cam: { center: [28.6, 38.6], zoom: 6.6 } },
        ], t, { kind: 'cannon' });
        if (alive(t)) caption('24 Temmuz 1923: Lozan Antlaşması. Yeni Türkiye devleti tanınıyor');
      },

      async faults(t) {
        await flyTo({ center: [34.5, 39.3], zoom: 5.2 }, 1800);
        if (!alive(t)) return;
        caption('Kuzey Anadolu Fayı: ~1.500 km, Karlıova\'dan Saros Körfezi\'ne');
        await animateLines([
          { coords: path([[41.0, 39.3], [39.5, 39.75], [37.8, 40.3], [36.95, 40.6], [35.9, 40.9], [34.0, 41.0], [32.2, 40.8], [31.6, 40.73], [31.1, 40.83], [30.3, 40.7], [29.8, 40.72], [28.8, 40.8], [27.6, 40.7], [26.6, 40.6]], 8), color: '#e34948', width: 5 },
          { coords: path([[41.0, 39.3], [40.5, 38.9], [39.3, 38.45], [38.7, 38.2], [37.3, 37.48], [36.15, 36.2]], 8), color: '#eb6834', width: 5 },
        ], 5000, t);
        if (!alive(t)) return;
        caption('Doğu Anadolu Fayı: Karlıova\'dan Hatay\'a');
        await sleep(1500);
        const quakes = [
          ['1939 Erzincan · M7,8 · ~33.000 can', [39.7, 39.8]],
          ['17 Ağustos 1999 Gölcük · M7,6 · 17.000\'den fazla can', [29.97, 40.76]],
          ['6 Şubat 2023 Pazarcık · M7,7 ve Elbistan · M7,6 · 53.000\'den fazla can', [37.04, 37.17]],
        ];
        for (const [n, ll] of quakes) {
          if (!alive(t)) return;
          caption(n); pin(ll, '⚠️ ' + n.split(' · ')[0], { cls: 'battle' }); Sound.fx.rumble ? Sound.fx.rumble() : Sound.fx.boom();
          await sleep(2400);
        }
      },
    };
  };
})();
