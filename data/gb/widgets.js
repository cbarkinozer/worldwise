// İngiltere widget verileri: iklim, bölge oyunu, saatler, tatil takvimi, spor sezonları, beden çevirici.
window.WDATA = {
  // approximate monthly average high / low, °C (Met Office 1991-2020 normals, rounded); İstanbul from MGM
  climate: {
    'İstanbul': { hi: [9, 9, 12, 16, 21, 26, 28, 29, 25, 20, 15, 11], lo: [3, 3, 5, 8, 13, 18, 21, 21, 18, 14, 9, 5] },
    'Londra': { hi: [8, 9, 12, 15, 18, 22, 24, 23, 20, 16, 12, 9], lo: [2, 2, 4, 6, 9, 12, 14, 14, 12, 9, 5, 3] },
    'Cornwall (Camborne)': { hi: [9, 9, 11, 13, 15, 18, 19, 19, 18, 15, 12, 10], lo: [5, 4, 5, 6, 8, 11, 13, 13, 12, 10, 7, 5] },
    'Manchester': { hi: [7, 8, 10, 13, 16, 19, 20, 20, 18, 14, 10, 7], lo: [2, 2, 3, 5, 7, 10, 12, 12, 10, 8, 4, 2] },
    'Newcastle': { hi: [7, 8, 10, 12, 15, 18, 20, 19, 17, 14, 10, 7], lo: [2, 2, 3, 4, 7, 10, 12, 12, 10, 7, 4, 2] },
    'Göller Bölgesi (Keswick)': { hi: [6, 7, 9, 12, 16, 18, 19, 19, 16, 13, 9, 7], lo: [1, 1, 2, 4, 6, 9, 11, 11, 9, 6, 3, 1] },
  },
  climateRef: 'İstanbul', climateDefault: 'Londra', climateSource: 'Met Office 1991-2020 normalleri',

  // region game: [geo name, label]
  statePool: [['Londra', 'Londra'], ['Güneydoğu', 'Güneydoğu (Kent, Oxford, Brighton)'], ['Güneybatı', 'Güneybatı (Cornwall, Bath, Bristol)'],
    ['Doğu İngiltere', 'Doğu İngiltere (Cambridge, Norfolk)'], ['Batı Midlands', 'Batı Midlands (Birmingham)'], ['Doğu Midlands', 'Doğu Midlands (Nottingham, Peak)'],
    ['Kuzeybatı', 'Kuzeybatı (Manchester, Liverpool, Göller)'], ['Yorkshire ve Humber', 'Yorkshire (York, Leeds)'], ['Kuzeydoğu', 'Kuzeydoğu (Newcastle, Durham)']],
  gameTitle: 'Bölgeyi bul', gamePrompt: 'Haritada şu bölgeye tıkla:',

  clocks: [['İstanbul', 'Europe/Istanbul', true], ['Londra', 'Europe/London', false]],
  clocksNote: 'İngiltere kışın GMT (UTC+0), martın son pazarından ekimin son pazarına kadar BST (UTC+1) kullanır. Türkiye yıl boyu UTC+3: kışın 3, yazın 2 saat öndeyiz.',

  calendar: {
    title: 'İngiltere\'de bir yıl', note: '🏛 = bank holiday (resmî tatil): bankalar ve çoğu daire kapalı, dükkânlar genelde açık. Hafta sonuna denk gelen tatil pazartesiye kayar.',
    on: 'bank holiday', off: 'resmî tatil değil', first: 'Bonfire Night',
  },
  holidays: [
    { fed: 1, m: 'Ocak', d: '1 Ocak', n: 'New Year\'s Day', img: null, t: 'Gece yarısı Londra\'da Thames üstünde havai fişekler, Big Ben\'in on iki vuruşu ve el ele “Auld Lang Syne” şarkısı.' },
    { m: 'Şubat/Mart', d: 'Paskalya\'dan 47 gün önce', n: 'Pancake Day', img: null, t: 'Büyük perhiz başlamadan evdeki yumurta, süt ve un krep olur. Olney kasabasında kadınlar elde tavayla krep çevirerek koşar.' },
    { fed: 1, m: 'Mart/Nisan', d: 'Good Friday ve Easter Monday', n: 'Paskalya', img: null, t: 'Çikolata yumurtalar, çocuklar için bahçede yumurta avı ve haçlı tatlı çörek (hot cross bun). İki gün de resmî tatil.' },
    { m: 'Nisan', d: '23 Nisan', n: 'St George\'s Day', img: 'st_george', t: 'İngiltere\'nin koruyucu azizinin günü; Shakespeare\'in doğum ve ölüm günü olarak da anılır. Tatil değildir. Türkiye\'de aynı gün 23 Nisan Çocuk Bayramı.' },
    { fed: 1, m: 'Mayıs', d: 'Mayısın ilk pazartesisi', n: 'May Day', img: null, t: 'Köy meydanlarında kurdeleli direk (maypole) etrafında dans, beyaz giyimli, çıngıraklı Morris dansçıları.' },
    { fed: 1, m: 'Mayıs', d: 'Mayısın son pazartesisi', n: 'Spring Bank Holiday', img: null, t: 'Bahar sonu uzun hafta sonu. Gloucester yakınındaki Cooper\'s Hill\'de dik yamaçtan aşağı yuvarlanan peynirin peşinden koşulur.' },
    { fed: 1, m: 'Ağustos', d: 'Ağustosun son pazartesisi', n: 'Summer Bank Holiday', img: 'notting_hill', t: 'Yazın son uzun hafta sonu. Londra\'da Notting Hill Karnavalı: steel band\'ler, kostümler ve Karayip mutfağı.' },
    { m: 'Ekim', d: '31 Ekim', n: 'Halloween', img: null, t: 'Kostümlü çocuklar kapı kapı dolaşıp “trick or treat” der. Kökeni eski Kelt bayramı Samhain\'e uzanır.' },
    { m: 'Kasım', d: '5 Kasım', n: 'Bonfire Night', img: 'bonfire', t: '1605\'te Guy Fawkes, Parlamento\'yu barutla havaya uçurmaya çalışırken yakalandı. O geceden beri ateşler yakılır, havai fişekler atılır.' },
    { m: 'Kasım', d: '11 Kasım ve izleyen pazar', n: 'Remembrance', img: 'poppies', t: 'Savaşlarda ölenler için yakaya kırmızı gelincik takılır. Saat 11.00\'de iki dakikalık saygı duruşu yapılır.' },
    { fed: 1, m: 'Aralık', d: '25 Aralık', n: 'Christmas Day', img: null, t: 'Hindi, Noel pudingi, patlatılınca içinden kâğıt taç çıkan “cracker\'lar” ve saat 15.00\'te Kral\'ın televizyon konuşması. Toplu taşıma neredeyse tamamen durur.' },
    { fed: 1, m: 'Aralık', d: '26 Aralık', n: 'Boxing Day', img: null, t: 'Eskiden hizmetlilere hediye kutusu verilen gün. Bugün indirimler ve futbol maçları günü.' },
  ],

  leagues: [
    ['⚽ Premier League', [8, 9, 10, 11, 12, 1, 2, 3, 4, 5], 'Ağustostan mayısa; Noel\'de ara verilmez, Boxing Day maçları gelenektir'],
    ['🏆 FA Cup finali', [5], 'Dünyanın en eski futbol kupası (1872): final mayısta Wembley\'de'],
    ['🏏 Kriket', [4, 5, 6, 7, 8, 9], 'Yaz sporu; bir test maçı beş gün sürebilir'],
    ['🏉 Six Nations (rugby)', [2, 3], 'İngiltere, İskoçya, Galler, İrlanda, Fransa ve İtalya'],
    ['🎾 Wimbledon', [6, 7], 'Haziran sonundan temmuz ortasına, çim kortlar'],
    ['🚣 Boat Race', [3, 4], 'Oxford ve Cambridge, 1829\'dan beri Thames\'te kürek yarışı'],
    ['🏇 Royal Ascot', [6], 'Şapkalar, takım elbiseler ve Kral\'ın arabası'],
  ],
  seasonNote: 'Futbol kışın, kriket yazın: İngiliz takvimi spor mevsimleriyle döner.',

  sizes: {
    'Kadın giyim': { from: 'TR/AB', to: 'İngiltere', rows: [[34, '6'], [36, '8'], [38, '10'], [40, '12'], [42, '14'], [44, '16'], [46, '18']] },
    'Kadın ayakkabı': { from: 'TR/AB', to: 'İngiltere', rows: [[36, '3'], [37, '4'], [38, '5'], [39, '6'], [40, '6.5'], [41, '7.5'], [42, '8']] },
    'Erkek ayakkabı': { from: 'TR/AB', to: 'İngiltere', rows: [[40, '6.5'], [41, '7'], [42, '8'], [43, '9'], [44, '9.5'], [45, '10.5'], [46, '11']] },
    'Erkek ceket/takım': { from: 'TR/AB', to: 'İngiltere (göğüs, inç)', rows: [[46, '36'], [48, '38'], [50, '40'], [52, '42'], [54, '44'], [56, '46']] },
  },
  sizesNote: 'Yaklaşık değerler; markaya göre yarım numara oynar. İngiliz ayakkabı numarası Avrupa numarasından yaklaşık 33-34 eksiktir.',

  flips: { front: 'Türkiye\'de', frontFlag: '🇹🇷', back: 'İngiltere\'de', backFlag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  creditsAudio: "Kamu malı ve özgür lisanslı kayıtlar: Wikimedia Commons, Internet Archive'daki 78 devirlik plak aktarımları (1913-1948) ve Kevin MacLeod / incompetech.com (CC BY 4.0). 1923 sonrası plak kayıtları Birleşik Krallık'ta kamu malıdır; ABD'deki durumları farklı olabilir. Diğer ses efektleri tarayıcıda sentezlenir. Şehir yürüyüşü videoları YouTube'dan gömülüdür. Bölge sınırları: ONS (Open Government Licence). Demiryolu çizgileri: Network Rail NetworkLinks (Open Government Licence); karayolları: OSRM / OpenStreetMap katkıcıları.",
};
