// ABD rehberinin ayarları: başlık, bölüm müzikleri, bölge renkleri, şehir künyesi alanları.
window.CONF = {
  code: 'us',
  title: 'Kıyıdan Kıyıya Amerika',
  description: "İstanbul'dan New York'a, oradan doğudan batıya: ABD'nin tarihini, şehirlerini ve kültürünü görsel bir yolculukla öğren.",
  coverEmoji: '🗽✈️🌉',
  storageKey: 'kka-state',  // kept from the single-country version so existing progress survives
  passportPage: 'pasaport',
  tipLabel: 'Türk gözüyle:',
  regionColors: {
    ny: '#e34948', newengland: '#2a78d6', midatlantic: '#eb6834', south: '#1baf7a', texas: '#eda100',
    midwest: '#e87ba4', rockies: '#008300', southwest: '#a0662d', west: '#6250d6',
  },
  // section music plays only on a section's first page; page.music wins
  partMusic: {
    'Kalkış': 'america', 'Bölüm 1 · Temeller': 'ragtime', 'Bölüm 2 · Tarih': null,
    'Durak 1 · New York': 'rhapsody', 'Durak 2 · New England': 'yankee', 'Durak 3 · Orta Atlantik': 'fife',
    'Durak 4 · Güney': 'livery', 'Durak 5 · Teksas': 'yellowrose', 'Durak 6 · Orta Batı': 'tigerrag',
    'Durak 7 · Kayalık Dağlar': 'homerange', 'Durak 8 · Güneybatı': 'redriver', 'Durak 9 · Batı Kıyısı': 'california',
    'Bölüm 4 · Günlük Hayat': 'ragtime', 'Bölüm 5 · Kültür ve Bayramlar': 'broadway', 'Final': 'america',
  },
  city: {
    tabs: ['👥 Köken', '⛪ Din', '🏟️ Spor', '🍽️ Mutfak'],
    stateLabel: 'eyalet', tzLabel: "Türkiye'den geride",
    eth: [['Beyaz', '#2a78d6'], ['Hispanik/Latin', '#eb6834'], ['Siyah', '#1baf7a'], ['Asyalı', '#e87ba4'], ['Diğer/karışık', '#9aa3ad']],
    ethSource: 'Yaklaşık oranlar, 2020 ABD nüfus sayımı. “Hispanik” bir ırk değil köken kategorisidir; burada diğerlerinden ayrı sayıldı.',
  },
};
