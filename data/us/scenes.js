// ABD'ye özel harita animasyonları ve eyalet boyama modları. MapCtl bu dosyayı ülke seçilince çağırır.
(() => {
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
  const byName = (lists, colors, fallback = 'rgba(0,0,0,0)') => {
    const expr = ['match', ['get', 'name']];
    for (const [k, names] of Object.entries(lists)) expr.push(names, colors[k]);
    expr.push(fallback); return expr;
  };
  // extra fill modes for the states layer: each returns [fill-color, fill-opacity, line-opacity]
  window.STATE_MODES = {
    colonies: () => ['#2a78d6', ['case', ['get', 'colony'], .65, 0], .8],
    growth: opt => [['match', ['get', 'acq'], ...Object.entries(ACQ_COLORS).flatMap(([k, v]) => [+k, v]), '#999'], ['case', ['<=', ['get', 'acq'], opt.year], .65, 0], .8],
    civilwar: () => [byName({ c: CONFED, b: BORDER }, { c: '#a0662d', b: '#eda100' }, '#2a78d6'), ['case', ['==', ['get', 'name'], 'Alaska'], 0, ['==', ['get', 'name'], 'Hawaii'], 0, .6], .8],
    timezones: () => [byName(TZ, TZ_COLORS), .6, .8],
  };
  window.SCENES = K => {
    const { map, fc, flyTo, caption, animateLines, pin, mover, battles, setStates, alive, sleep, path } = K;
  return {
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
  };
})();
