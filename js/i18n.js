// UI strings (TR/EN). Page content lives in data/<country>/ and is translated there; this file only covers the chrome.
const I18N = (() => {
  const S = {
    tr: {
      locale: 'tr-TR',
      months: 'Oca,Şub,Mar,Nis,May,Haz,Tem,Ağu,Eyl,Eki,Kas,Ara',
      'toc.title': 'İçindekiler', 'toc.open': 'İçindekiler', close: 'Kapat',
      music: 'Müzik', sfx: 'Ses efektleri', passport: 'Pasaport', countries: 'Ülkeler', 'countries.soon': 'yakında',
      'countries.soonToast': '{flag} {name} rehberi yakında geliyor!', 'countries.menu': 'Rehberler',
      'countries.onlyTr': 'Bu rehber şimdilik yalnızca Türkçe.', loading: 'Yükleniyor…', 'load.fail': 'Rehber yüklenemedi. Bağlantını kontrol edip sayfayı yenile.',
      'bird.label': '🦅 Kuşbakışı:', 'bird.spin': 'Dönmeyi başlat/durdur', 'bird.exit': '✕ Çık',
      'cover.kicker': 'Görsel bir öğrenme yolculuğu', 'cover.start': 'Yolculuğa başla →', 'cover.resume': 'Kaldığın yerden devam et →', 'cover.restart': 'Baştan başla',
      'trip.how': 'Nasıl gittik?', 'next.card': 'Sıradaki', 'next.stop': 'Sonraki durak', 'next.fwd': 'İleri →', 'prev.back': '← Geri', end: 'Son',
      'spots.title': '🗺️ Haritada keşfet', 'spots.hint': 'Haritadaki mavi noktalara dokun: <b>🦅 Kuşbakışı gör</b> ya da <b>✨ Işınlan</b> ve sokakta dolaş.',
      'critters.hint': '🐾 Haritadaki {e} simgelerine dokun: sesini duy, bilgisini oku.',
      'culture.tag': 'Kültür kutusu', 'tip.label': 'İpucu:', 'night.label': '🌙 Gece dikkat:', 'safety.label': '⚠️ Dikkat et:',
      'yt.title': '🎬 Şehirde bir yürüyüş', 'yt.play': 'Videoyu oynat', 'yt.credit': 'YouTube · oynatınca sayfanın müziği susar',
      'img.ai': 'Yapay zekâ ile üretilmiş temsilî görsel', 'img.photo': 'Foto', video: 'Video',
      'city.title': '📊 Şehir künyesi', 'city.pop': 'şehir nüfusu', 'city.metro': 'metropol',
      'stamp.new': '{e} Pasaportuna yeni damga: {label}!',
      'mode.plane': 'Uçak', 'mode.train': 'Tren', 'mode.car': 'Araba', 'mode.bus': 'Otobüs', 'mode.ferry': 'Vapur',
      'mode.by.plane': 'Uçakla', 'mode.by.train': 'Trenle', 'mode.by.car': 'Arabayla', 'mode.by.bus': 'Otobüsle', 'mode.by.ferry': 'Vapurla',
      'mode.icon.plane': '✈️', 'mode.icon.train': '🚆', 'mode.icon.car': '🚗', 'mode.icon.bus': '🚌', 'mode.icon.ferry': '⛴️',
      'unit.h': 'sa', 'unit.min': 'dk', 'hud.total': 'toplam',
      'spot.bird': 'Kuşbakışı gör', 'spot.tele': 'Işınlan', 'spot.sat': 'Uydu', 'critter.tap': 'dokun',
      'gv.fail': 'Google Maps yüklenemedi', 'gv.sat': 'Uydu görünümü (yukarıdan).', 'gv.loading3d': '3D yükleniyor…',
      'gv.drag3d': 'Fareyle sürükle, tekerlekle yakınlaş.', 'gv.tele': 'Işınlandın!', 'gv.walk': 'Sürükleyerek etrafına bak, oklara tıklayarak yürü.', 'gv.earth': "Google Earth'te 3D aç", 'gv.sv': "Street View'da aç", 'gv.maps': 'Google Haritalar',
      'climate.title': 'İklim: aylık ortalama sıcaklık', 'climate.hi': 'en yüksek', 'climate.lo': 'en düşük',
      'climate.note': '{city}: çubuk = en düşük → en yüksek · <span style="color:var(--s8)">- -</span> {ref} en yüksek · Ayın üstüne gel: değerler. Yaklaşık değerler ({src}).',
      'regions.title': 'Bir bölgeye dokun', 'regions.hint': 'Haritada bölgeler renklendi. Bir bölge seç.',
      'states.title': 'Bir eyalete dokun', 'states.hint': 'Haritada vurgulanacak.', 'states.labels': 'başkent,en büyük şehir,nüfus',
      'transit.title': 'Şehirde nasıl gezilir?', 'transit.hint': 'Bir şehre dokun.',
      'game.title': 'Eyaleti bul', 'game.prompt': 'Haritada şu eyalete tıkla:', 'game.points': 'Puan',
      'game.score': '<b>{score}/{n}</b> doğru!', 'game.good': 'Harita senden sorulur.', 'game.ok': 'Yolculuk boyunca hepsini tek tek gezeceğiz.', 'game.again': 'Tekrar oyna',
      'game.right': '✓ Doğru!', 'game.wrong': '✗ Bu {name}. Doğrusu yeşil olan.',
      'flip.hint': 'Çevirmek için dokun ↻',
      'quiz.title': 'Mini quiz', 'quiz.stamp': 'damganı kazan', 'quiz.right': '✓ Doğru!', 'quiz.score': '<b>{right}/{n}</b> doğru.',
      'passport.count': '{got} / {n} damga. Eksikler için bölüm sonlarındaki quizleri çöz.',
      'credits.photos': 'Tüm fotoğraflar Wikimedia Commons\'tan, özgür lisanslarla kullanılmıştır.', 'credits.audioTitle': 'Müzik, videolar ve hayvan sesleri',
      'sports.title': 'Hangi ay hangi spor?', 'sports.note': 'Bu ay vurgulu sütun. Satır adının üzerine gelince ayrıntı çıkar.',
      'widget.fail': 'Bu bileşen yüklenemedi.',
      'plates.title': 'Plaka oyunu', 'plates.prompt': 'Bu plaka hangi ilin?', 'plates.next': 'Sonraki →',
    },
    en: {
      locale: 'en-GB',
      months: 'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
      'toc.title': 'Contents', 'toc.open': 'Contents', close: 'Close',
      music: 'Music', sfx: 'Sound effects', passport: 'Passport', countries: 'Countries', 'countries.soon': 'coming soon',
      'countries.soonToast': '{flag} The {name} guide is coming soon!', 'countries.menu': 'Guides',
      'countries.onlyTr': 'This guide is only in Turkish for now.', loading: 'Loading…', 'load.fail': 'The guide could not be loaded. Check your connection and reload.',
      'bird.label': '🦅 Bird\'s-eye:', 'bird.spin': 'Start/stop rotating', 'bird.exit': '✕ Exit',
      'cover.kicker': 'A visual learning journey', 'cover.start': 'Start the journey →', 'cover.resume': 'Continue where you left off →', 'cover.restart': 'Start over',
      'trip.how': 'How did we get here?', 'next.card': 'Up next', 'next.stop': 'Next stop', 'next.fwd': 'Next →', 'prev.back': '← Back', end: 'End',
      'spots.title': '🗺️ Explore on the map', 'spots.hint': 'Tap the blue pins on the map: <b>🦅 Bird\'s-eye view</b> or <b>✨ Teleport</b> and walk the street.',
      'critters.hint': '🐾 Tap the {e} icons on the map to hear them and read about them.',
      'culture.tag': 'Culture box', 'tip.label': 'Tip:', 'night.label': '🌙 At night:', 'safety.label': '⚠️ Watch out:',
      'yt.title': '🎬 A walk through town', 'yt.play': 'Play video', 'yt.credit': 'YouTube · playing it pauses the page music',
      'img.ai': 'AI-generated illustration', 'img.photo': 'Photo', video: 'Video',
      'city.title': '📊 City file', 'city.pop': 'city population', 'city.metro': 'metro area',
      'stamp.new': '{e} New passport stamp: {label}!',
      'mode.plane': 'Plane', 'mode.train': 'Train', 'mode.car': 'Car', 'mode.bus': 'Coach', 'mode.ferry': 'Ferry',
      'mode.by.plane': 'by plane', 'mode.by.train': 'by train', 'mode.by.car': 'by car', 'mode.by.bus': 'by coach', 'mode.by.ferry': 'by ferry',
      'mode.icon.plane': '✈️', 'mode.icon.train': '🚆', 'mode.icon.car': '🚗', 'mode.icon.bus': '🚌', 'mode.icon.ferry': '⛴️',
      'unit.h': 'h', 'unit.min': 'min', 'hud.total': 'total',
      'spot.bird': 'Bird\'s-eye view', 'spot.tele': 'Teleport', 'spot.sat': 'Satellite', 'critter.tap': 'tap',
      'gv.fail': 'Google Maps failed to load', 'gv.sat': 'Satellite view (from above).', 'gv.loading3d': 'Loading 3D…',
      'gv.drag3d': 'Drag to look around, scroll to zoom.', 'gv.tele': 'Teleported!', 'gv.walk': 'Drag to look around, click the arrows to walk.', 'gv.earth': 'Open 3D in Google Earth', 'gv.sv': 'Open in Street View', 'gv.maps': 'Google Maps',
      'climate.title': 'Climate: average monthly temperature', 'climate.hi': 'high', 'climate.lo': 'low',
      'climate.note': '{city}: bar = low → high · <span style="color:var(--s8)">- -</span> {ref} high · Hover a month for values. Approximate ({src}).',
      'regions.title': 'Tap a region', 'regions.hint': 'The regions are coloured on the map. Pick one.',
      'states.title': 'Tap a state', 'states.hint': 'It will be highlighted on the map.', 'states.labels': 'capital,largest city,population',
      'transit.title': 'Getting around town', 'transit.hint': 'Tap a city.',
      'game.title': 'Find the state', 'game.prompt': 'Click this one on the map:', 'game.points': 'Score',
      'game.score': '<b>{score}/{n}</b> correct!', 'game.good': 'You know your map.', 'game.ok': 'We will visit them one by one on the journey.', 'game.again': 'Play again',
      'game.right': '✓ Correct!', 'game.wrong': '✗ That is {name}. The right one is green.',
      'flip.hint': 'Tap to flip ↻',
      'quiz.title': 'Mini quiz', 'quiz.stamp': 'earn your stamp', 'quiz.right': '✓ Correct!', 'quiz.score': '<b>{right}/{n}</b> correct.',
      'passport.count': '{got} / {n} stamps. Solve the end-of-section quizzes for the missing ones.',
      'credits.photos': 'All photos are from Wikimedia Commons under free licences.', 'credits.audioTitle': 'Music, videos and animal sounds',
      'sports.title': 'Which sport, which month?', 'sports.note': 'This month is highlighted. Hover a row name for details.',
      'widget.fail': 'This widget could not be loaded.',
      'plates.title': 'Number plate game', 'plates.prompt': 'Which province has this plate code?', 'plates.next': 'Next →',
    },
  };
  let lang = 'tr';
  function T(k, vars) {
    let s = S[lang][k] ?? S.tr[k] ?? k;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, v) => vars[v] ?? m);
    return s;
  }
  function set(l) {
    lang = S[l] ? l : 'tr';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(n => n.textContent = T(n.dataset.i18n));
    document.querySelectorAll('[data-i18n-label]').forEach(n => { n.setAttribute('aria-label', T(n.dataset.i18nLabel)); n.title = T(n.dataset.i18nLabel); });
  }
  const pref = () => { try { return localStorage.getItem('ww-lang') || 'tr'; } catch (e) { return 'tr'; } };
  const savePref = l => { try { localStorage.setItem('ww-lang', l); } catch (e) { /* ignore */ } };
  return { T, set, pref, savePref, get lang() { return lang; } };
})();
const T = I18N.T;
