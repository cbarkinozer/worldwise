// Bölüm 3a: Yolculuk — New York, New England, Orta Atlantik, Güney, Teksas
window.PAGES.push(
  // ---------------- New York ----------------
  {
    id: "nyc", part: "Durak 1 · New York", title: "New York: Hiç uyumayan şehir",
    lead: "Yolculuğumuz indiğimiz yerden başlıyor. Beş ilçe, yaklaşık 8,5 milyon insan ve yüzlerce dil.",
    camera: { center: [-73.985, 40.735], zoom: 11.3, pitch: 45, bearing: 29 },
    states: { mode: "region", region: "ny" },
    scene: "skyline",
    facts: [["5", "ilçe (borough)"], ["~8,5 mn", "nüfus"], ["7/24", "çalışan metro"]],
    body: [
      "New York beş ilçeden oluşur: <b>Manhattan</b>, <b>Brooklyn</b>, <b>Queens</b>, <b>Bronx</b> ve <b>Staten Island</b>. Çoğu turistin “New York” dediği yer aslında Manhattan.",
      "Manhattan'ın sokakları ızgara gibi numaralanmış: Kuzey–güney giden caddeler “Avenue”, doğu–batı gidenler “Street”. Kaybolmak neredeyse imkânsız.",
      "Şehirde araba sahibi olmak bir yük. Herkes metroya biner ve çok yürür. New Yorklular hızlı yürür: kaldırımın ortasında durup haritaya bakarsan kibarca ama hızla etrafından dolaşırlar.",
    ],
    image: "nyc",
  },
  {
    id: "manhattan", part: "Durak 1 · New York", title: "Manhattan'da bir gün",
    lead: "Mavi işaretlere ya da “3D gör” düğmelerine dokun: şehrin içinde gezin.",
    camera: { center: [-73.98, 40.755], zoom: 12.6, pitch: 55, bearing: 29 },
    states: { mode: "region", region: "ny" },
    spots: [
      { n: "Times Square", lat: 40.758, lng: -73.9855, heading: 200, range: 400, tilt: 65 },
      { n: "Empire State Binası", lat: 40.7484, lng: -73.9857, alt: 200, heading: 30, range: 900, tilt: 60 },
      { n: "Central Park", lat: 40.774, lng: -73.9708, heading: 20, range: 1500, tilt: 55, svLat: 40.7739, svLng: -73.9713 },
      { n: "Brooklyn Köprüsü", lat: 40.7061, lng: -73.9969, heading: 300, range: 900, tilt: 60 },
      { n: "11 Eylül Anıtı", lat: 40.7115, lng: -74.0134, heading: 0, range: 600, tilt: 60 },
      { n: "Metropolitan Müzesi", lat: 40.7794, lng: -73.9632, heading: 290, range: 500, tilt: 60 },
    ],
    cards: [
      { t: "Times Square", d: "Dev ekranlar, Broadway tiyatroları ve 31 Aralık gecesi inen meşhur yılbaşı topu. Gece gündüz kalabalık.", img: "times_square" },
      { t: "Empire State Binası", d: "1931'de sadece 410 günde yapıldı. 86. kattaki terastan bütün şehir ayaklarının altında.", img: "empire" },
      { t: "Central Park", d: "Gökdelenlerin ortasında 341 hektarlık yeşil alan. Kışın buz pateni, yazın piknik ve ücretsiz konserler.", img: "central_park" },
      { t: "Brooklyn Köprüsü", d: "1883'te açıldığında dünyanın en uzun asma köprüsüydü. Üstündeki yaya yolundan yürüyerek Brooklyn'e geç.", img: "brooklyn_bridge" },
      { t: "One World Trade Center", d: "Yüksekliği tam 1.776 feet (541 m). Bu sayı, bağımsızlığın ilan edildiği yıla gönderme." },
      { t: "Müzeler", d: "Metropolitan Sanat Müzesi, MoMA, Doğa Tarihi Müzesi… Bazılarında giriş ücreti New York sakinleri için “istediğin kadar öde”.", img: "met" },
    ],
    tip: "Staten Island vapuru tamamen ücretsizdir ve Özgürlük Heykeli'nin önünden geçer. Bütçe dostu en güzel manzaralardan biri.",
  },
  {
    id: "nyc-yasam", part: "Durak 1 · New York", title: "New York usulü yaşamak",
    lead: "Bir dilim pizza, bir simit değil “bagel” ve bir metro kartı.",
    camera: { center: [-73.99, 40.72], zoom: 12, pitch: 50, bearing: 29 },
    states: { mode: "region", region: "ny" },
    cards: [
      { t: "Bir dilim pizza", d: "İnce, geniş, katlanarak yenen New York dilimi. Ayakta, yürürken yemek tamamen normal.", img: "ny_pizza" },
      { t: "Bagel", d: "Ortası delik, haşlanıp fırınlanan ekmek. Krem peynir ve somonla kahvaltının yıldızı. Simitin uzak kuzeni.", img: "bagel" },
      { t: "Metro", d: "470'ten fazla istasyon, gece gündüz açık. Turnikeye telefonunu ya da temassız kartını okutman yeterli.", img: "subway" },
      { t: "Bodega ve deli", d: "Köşedeki küçük market (bodega) ve sandviççi (deli). Pastrami sandviçi bir New York klasiği. Adı Rumence üzerinden bizim pastırmadan gelir." },
    ],
    culture: {
      t: "Bahşiş: ilk ders",
      d: ["Restoranda hesabın <b>%18-20'si</b> kadar bahşiş bırakmak neredeyse zorunlu. Garsonların maaşı çok düşüktür ve gelirlerinin büyük kısmı bahşişten gelir. Taksi, kuaför ve otel görevlisi için de bahşiş beklenir. Ayrıntısını “Günlük Hayat” bölümünde hesaplayacağız."],
    },
  },
  {
    id: "niagara", part: "Durak 1 · New York", title: "Bonus: Niagara Şelalesi",
    lead: "New York sadece şehir değil, bir eyalet de. Kuzeybatı ucunda Kanada sınırında dev şelaleler var.",
    camera: { center: [-79.074, 43.08], zoom: 14, pitch: 55, bearing: 200 },
    states: { mode: "region", region: "ny" },
    image: "niagara",
    spots: [{ n: "Niagara Şelalesi", lat: 43.0799, lng: -79.0747, heading: 200, range: 1200, tilt: 60 }],
    body: [
      "Saniyede milyonlarca litre su üç şelaleden aşağı dökülür. Yağmurluk giyip teknelerle şelalenin dibine kadar gidilebilir.",
      "Eyaletin geri kalanı (Upstate New York) ormanlar, göller, elma bahçeleri ve küçük kasabalardan oluşur. Manhattan'dan çok farklı, sakin bir dünya.",
    ],
    quiz: [
      { q: "Manhattan'da doğu–batı yönündeki numaralı yollara ne denir?", o: ["Avenue", "Street", "Boulevard"], a: 1 },
      { q: "One World Trade Center neden tam 1.776 feet?", o: ["Yasal sınır bu", "Bağımsızlık yılına gönderme", "Rastlantı"], a: 1 },
    ],
    stamp: { id: "ny", label: "New York", e: "🗽" },
  },

  // ---------------- New England ----------------
  {
    id: "boston", part: "Durak 2 · New England", title: "Boston: Devrimin beşiği",
    lead: "Amerika'nın en eski şehirlerinden biri. Tuğla sokaklar, üniversiteler ve tarih.",
    flight: { from: [-73.99, 40.73], to: [-71.06, 42.36], label: "New York → Boston", hours: 4, mode: "train", route: "nyc-boston", time: "~4 saat (Acela ile ~3,5)", why: "Kuzeydoğu'da büyük şehirler birbirine yakın. Amtrak trenleri şehir merkezinden şehir merkezine gider. Havalimanı kuyruğu ya da trafik derdi yok." },
    camera: { center: [-71.07, 42.357], zoom: 13, pitch: 50, bearing: -20 },
    states: { mode: "region", region: "newengland" },
    image: "boston",
    spots: [
      { n: "Özgürlük Yolu (Boston Common)", lat: 42.3551, lng: -71.0656, heading: 60, range: 800, tilt: 60 },
      { n: "Harvard Yard", lat: 42.3745, lng: -71.1182, heading: 0, range: 600, tilt: 60 },
      { n: "Fenway Park", lat: 42.3467, lng: -71.0972, heading: 45, range: 600, tilt: 60 },
    ],
    cards: [
      { t: "Özgürlük Yolu", d: "Kaldırıma çizilmiş 4 km'lik kırmızı bir hat. Takip et, devrimin 16 tarihî noktasını gez.", img: "freedom_trail" },
      { t: "Harvard ve MIT", d: "Nehrin karşısındaki Cambridge'de. Harvard 1636'da kuruldu, ülkenin en eski üniversitesi.", img: "harvard" },
      { t: "Fenway Park", d: "1912'den beri Red Sox beyzbol takımının evi. Sol taraftaki dev yeşil duvarın adı “Green Monster”.", img: "fenway" },
      { t: "Clam chowder", d: "Midyeli, patatesli, kremalı çorba. Soğuk bir günde ekmek kâsesinde yemek tam bir Boston deneyimi.", img: "chowder" },
    ],
    tip: "Bostonlular “r” harfini yutar: “Park the car in Harvard Yard” cümlesi onların ağzında “Pahk the cah in Hahvahd Yahd” olur.",
  },
  {
    id: "new-england", part: "Durak 2 · New England", title: "Sonbahar, deniz feneri ve akçaağaç",
    lead: "Altı küçük eyalet: Maine, New Hampshire, Vermont, Massachusetts, Rhode Island, Connecticut.",
    camera: { center: [-70.8, 43.6], zoom: 6, pitch: 30 },
    states: { mode: "region", region: "newengland" },
    pins: [{ n: "Plymouth", ll: [-70.66, 41.96] }, { n: "Cape Cod", ll: [-70.3, 41.7] }, { n: "Acadia", ll: [-68.3, 44.35] }, { n: "Vermont", ll: [-72.7, 44.1] }, { n: "Salem", ll: [-70.9, 42.52] }],
    cards: [
      { t: "Sonbahar yaprakları", d: "Ekim'de ormanlar kırmızı, turuncu ve sarıya bürünür. İnsanlar sırf yaprakları görmek için yola çıkar (“leaf peeping”).", img: "acadia" },
      { t: "Deniz fenerleri ve ıstakoz", d: "Maine'in kayalık kıyıları, beyaz fenerler ve tereyağlı ıstakoz sandviçi (lobster roll).", img: "lobster_roll" },
      { t: "Akçaağaç şurubu", d: "Vermont'ta ağaçlardan toplanan özsu kaynatılıp şurup yapılır. Gözlemenin (pancake) olmazsa olmazı.", img: "maple" },
      { t: "Cape Cod", d: "Kanca şeklindeki yarımada. Yazın Bostonluların kaçtığı kumsallar ve balıkçı köyleri.", img: "cape_cod" },
      { t: "Salem", d: "1692'deki cadı mahkemeleriyle ünlü kasaba. Ekim'de Cadılar Bayramı burada çok büyük kutlanır." },
    ],
    culture: {
      t: "Şükran Günü'nün doğduğu yer", img: "first_thanksgiving",
      d: [
        "Mayflower yolcuları 1620'de Plymouth'a vardı. İlk kış yarısı açlık ve hastalıktan öldü. Yerli <b>Wampanoag</b> halkı onlara mısır ekmeyi ve balık tutmayı öğretti.",
        "1621 sonbaharında iki topluluk hasat şerefine üç gün süren bir şölende buluştu. Bugünkü Şükran Günü'nün hikâyesi buraya dayanır. Kasım ayında Plymouth'a gitmek tarihin içinde olmak gibidir.",
      ],
    },
    quiz: [
      { q: "Boston'daki kırmızı çizgili tarihî yürüyüş rotasının adı?", o: ["Özgürlük Yolu", "Devrim Bulvarı", "Kırmızı Hat"], a: 0 },
      { q: "İlk Şükran şöleni hangi yerli halkla paylaşıldı?", o: ["Cherokee", "Wampanoag", "Navajo"], a: 1 },
    ],
    stamp: { id: "ne", label: "New England", e: "🍂" },
  },

  // ---------------- Orta Atlantik ----------------
  {
    id: "philadelphia", part: "Durak 3 · Orta Atlantik", title: "Philadelphia: Kardeşlik şehri",
    lead: "Adı Yunanca “kardeş sevgisi” demek. Bağımsızlık ve anayasa burada yazıldı.",
    flight: { from: [-71.06, 42.36], to: [-75.165, 39.95], label: "Boston → Philadelphia", hours: 5.5, mode: "train", route: "boston-philly", time: "~5,5 saat", why: "Aynı “Kuzeydoğu Koridoru” hattı. Yolda Providence, New Haven ve New York'tan geçiyoruz. Ülkenin en yoğun tren hattı burası." },
    camera: { center: [-75.158, 39.952], zoom: 14, pitch: 55, bearing: 10 },
    states: { mode: "region", region: "midatlantic" },
    image: "independence_hall",
    spots: [
      { n: "Bağımsızlık Salonu", lat: 39.9489, lng: -75.15, heading: 180, range: 400, tilt: 60 },
      { n: "Özgürlük Çanı", lat: 39.9496, lng: -75.1503, heading: 0, range: 300, tilt: 60 },
      { n: "Rocky merdivenleri", lat: 39.9656, lng: -75.181, heading: 300, range: 500, tilt: 60 },
    ],
    cards: [
      { t: "Bağımsızlık Salonu", d: "Hem 1776 Bildirgesi hem 1787 Anayasası bu tuğla binada imzalandı. Philadelphia 1790–1800 arası ülkenin başkentiydi.", img: "independence_hall" },
      { t: "Özgürlük Çanı", d: "Tarih bölümünde çatlak hikâyesini öğrendik. Şimdi karşısındayız. Giriş ücretsiz.", img: "liberty_bell" },
      { t: "Rocky merdivenleri", d: "Sanat Müzesi'nin 72 basamağını koşarak çıkıp kollarını kaldırmak bir gelenek. Rocky filmine selam olsun!", img: "rocky_steps" },
      { t: "Cheesesteak", d: "İnce dilimlenmiş et, eritilmiş peynir, uzun ekmek. Sipariş verirken “wit” (soğanlı) ya da “wit-out” (soğansız) de.", img: "cheesesteak" },
    ],
  },
  {
    id: "washington-dc", music: "sousa", part: "Durak 3 · Orta Atlantik", title: "Washington, DC: Başkent",
    lead: "Hiçbir eyalete bağlı olmayan, anıtlar ve ücretsiz müzelerle dolu bir şehir.",
    flight: { from: [-75.165, 39.95], to: [-77.03, 38.9], label: "Philadelphia → Washington, DC", hours: 1.75, mode: "train", route: "philly-dc", time: "~1,5-2 saat", why: "Washington'daki Union Station, Kongre Binası'na yürüme mesafesinde. Trenden inip doğrudan şehrin kalbindesin." },
    camera: { center: [-77.025, 38.889], zoom: 13.6, pitch: 55, bearing: 0 },
    states: { mode: "region", region: "midatlantic" },
    image: "capitol",
    spots: [
      { n: "ABD Kongre Binası", lat: 38.8899, lng: -77.0091, heading: 270, range: 700, tilt: 60 },
      { n: "Beyaz Saray", lat: 38.8977, lng: -77.0365, heading: 180, range: 600, tilt: 60 },
      { n: "Lincoln Anıtı", lat: 38.8893, lng: -77.0502, heading: 90, range: 500, tilt: 60 },
      { n: "Washington Anıtı", lat: 38.8895, lng: -77.0353, alt: 80, heading: 270, range: 900, tilt: 65 },
    ],
    cards: [
      { t: "National Mall", d: "Kongre Binası'ndan Lincoln Anıtı'na uzanan 3 km'lik yeşil alan. Bütün anıtlar ve müzeler bu hattın çevresinde.", img: "national_mall" },
      { t: "Beyaz Saray", d: "1800'den beri her başkanın evi. 1814 yangınını hatırla! Bugün önündeki parktan fotoğraf çekilebilir.", img: "white_house" },
      { t: "Lincoln Anıtı", d: "Dev bir Lincoln heykeli. 1963'te Martin Luther King “Bir hayalim var” konuşmasını bu merdivenlerde yaptı.", img: "lincoln_memorial" },
      { t: "Smithsonian müzeleri", d: "Hava ve Uzay, Doğa Tarihi, Amerikan Tarihi… Tamamı ücretsiz! Wright kardeşlerin uçağı ve Apollo kapsülleri burada.", img: "smithsonian" },
    ],
    culture: {
      t: "Neden “DC”?",
      d: ["DC “District of Columbia” demek. Kurucular başkentin hiçbir eyaletin elinde olmasını istemedi ve özel bir bölge yarattılar. Ama bunun bir bedeli var: DC'de yaşayan 700 bin kişinin Kongre'de oy hakkı olan temsilcisi yok. Plakalarda bu yüzden <i>“End Taxation Without Representation”</i> yazar. 1773'teki slogan geri döndü!"],
    },
    tip: "Baharda (Mart sonu–Nisan başı) Japonya'nın 1912'de hediye ettiği kiraz ağaçları çiçek açar. Şehir pembeye boyanır.",
    quiz: [
      { q: "Smithsonian müzelerine giriş ne kadar?", o: ["25 dolar", "Ücretsiz", "Sadece öğrencilere ücretsiz"], a: 1 },
      { q: "Philadelphia'da “cheesesteak wit” ne demek?", o: ["Soğanlı", "Ekstra peynirli", "Acılı"], a: 0 },
    ],
    stamp: { id: "ma", label: "Orta Atlantik", e: "🔔" },
  },

  // ---------------- Güney ----------------
  {
    id: "miami", part: "Durak 4 · Güney", title: "Miami: Karayipler'in kapısı",
    lead: "Palmiyeler, pastel renkli binalar, salsa ve her köşede İspanyolca.",
    flight: { from: [-77.03, 38.9], to: [-80.19, 25.77], label: "Washington, DC → Miami", hours: 2.5, time: "~2,5 saat", why: "1.500 km'lik mesafe. Arabayla 15 saatlik yol yerine kısa bir uçuş. ABD'de uzun mesafede uçak, otobüs kadar sıradan bir ulaşım aracıdır." },
    camera: { center: [-80.17, 25.78], zoom: 12, pitch: 50, bearing: 20 },
    states: { mode: "region", region: "south" },
    image: "south_beach",
    spots: [
      { n: "South Beach, Ocean Drive", lat: 25.7826, lng: -80.13, heading: 0, range: 700, tilt: 60 },
      { n: "Küçük Havana (Calle Ocho)", lat: 25.7655, lng: -80.2195, heading: 90, range: 500, tilt: 60 },
    ],
    cards: [
      { t: "South Beach ve Art Deco", d: "1930'lardan kalma pastel renkli oteller, neon ışıklar, beyaz kumsal. Gece hayatı sabaha kadar sürer.", img: "south_beach" },
      { t: "Küçük Havana", d: "Kübalıların mahallesi. Sokakta domino oynayan yaşlılar, puro dükkânları ve şekerli, minicik Küba kahvesi (cafecito).", img: "little_havana" },
      { t: "Everglades", d: "Sazlık bir “çimen nehri”. Hava teknesiyle timsahları görmeye gidilir.", img: "everglades" },
      { t: "Key West", d: "Okyanus üstünden geçen köprülerle bağlı adaların sonu. Küba'ya sadece 150 km." },
    ],
    tip: "Miami'de nüfusun çoğunluğu Latin kökenli. Bir dükkâna girdiğinde sana önce İspanyolca seslenilirse şaşırma.",
  },
  {
    id: "orlando", part: "Durak 4 · Güney", title: "Orlando: Tema parkları ve roketler",
    lead: "Bir bataklık kasabası, 1971'de Disney gelince dünyanın eğlence başkenti oldu.",
    flight: { from: [-80.19, 25.77], to: [-81.38, 28.54], label: "Miami → Orlando", hours: 3.5, mode: "train", route: "miami-orlando", time: "~3,5 saat", why: "2023'te açılan Brightline hızlı treni Miami'yi Orlando Havalimanı'na bağlıyor. Floridalıların çoğu yine de arabayla gider." },
    camera: { center: [-81.2, 28.5], zoom: 8.5, pitch: 40 },
    states: { mode: "region", region: "south" },
    image: "cinderella_castle",
    spots: [
      { n: "Sihirli Krallık (Disney)", lat: 28.4194, lng: -81.5812, heading: 0, range: 800, tilt: 60 },
      { n: "Kennedy Uzay Merkezi", lat: 28.5729, lng: -80.649, heading: 90, range: 1500, tilt: 60 },
    ],
    cards: [
      { t: "Walt Disney World", d: "Dört tema parkı, iki su parkı, onlarca otel. Neredeyse ayrı bir şehir. Görmek için en az 3-4 gün gerekir.", img: "cinderella_castle" },
      { t: "Universal Studios", d: "Film temalı hız trenleri ve Harry Potter dünyası." },
      { t: "Kennedy Uzay Merkezi", d: "Bir saat doğuda. Ay'a giden roketler buradan kalktı. Şanslıysan gerçek bir roket fırlatışı izleyebilirsin.", img: "kennedy" },
    ],
  },
  {
    id: "new-orleans", part: "Durak 4 · Güney", title: "New Orleans: Caz şehri",
    lead: "Fransız, İspanyol, Afrikalı ve Karayipli kültürlerin karıştığı, ABD'nin en farklı şehri.",
    flight: { from: [-81.38, 28.54], to: [-90.07, 29.95], label: "Orlando → New Orleans", hours: 2, tz: "🕐 Merkez saat dilimine geçtik: saatini 1 saat geri al.", time: "~2 saat", why: "Yaklaşık 1.000 km. Arabayla bütün bir gün sürer, uçakla öğleden önce varırsın." },
    camera: { center: [-90.064, 29.958], zoom: 14.5, pitch: 55, bearing: -30 },
    states: { mode: "region", region: "south" },
    scene: "jazz",
    spots: [
      { n: "Jackson Meydanı (Fransız Mahallesi)", lat: 29.9574, lng: -90.0629, heading: 320, range: 500, tilt: 60 },
      { n: "Bourbon Caddesi", lat: 29.959, lng: -90.065, heading: 45, range: 400, tilt: 60 },
      { n: "Preservation Hall", lat: 29.9583, lng: -90.0652, heading: 0, range: 300, tilt: 60 },
    ],
    cards: [
      { t: "Fransız Mahallesi", d: "Demir balkonlu, rengârenk evler. Şehir 1718'de Fransızlarca kuruldu, sokak adları hâlâ Fransızca.", img: "french_quarter" },
      { t: "Caz", d: "1900'lerin başında Afrikalı Amerikalı müzisyenler blues, ragtime ve bando müziğini harmanladı. Louis Armstrong bu sokaklarda büyüdü.", img: "armstrong" },
      { t: "Beignet", d: "Bol pudra şekerli Fransız pişisi. Café du Monde'da sütlü kahveyle 7/24.", img: "beignet" },
      { t: "Gumbo ve jambalaya", d: "Cajun ve Kreol mutfağı: baharatlı, deniz ürünlü, pirinçli. Bizim damak tadımıza çok yakın.", img: "gumbo" },
    ],
    culture: {
      t: "Karnaval zamanı: Mardi Gras", img: "mardi_gras",
      d: [
        "Mardi Gras Fransızca “Şişman Salı” demek. Paskalya öncesi oruç döneminden önceki son eğlence günü. Haftalar boyunca “krewe” denen kulüplerin dev geçit arabaları sokakları doldurur.",
        "Arabalardan kalabalığa boncuk kolyeler atılır. Renkler mor (adalet), yeşil (inanç) ve altın (güç). İçinden minik bir bebek figürü çıkan “King Cake” pastası yenir. Bebeği bulan sonraki pastayı ısmarlar!",
      ],
    },
    tip: "ABD'nin çoğu yerinde sokakta açık alkol taşımak yasak. New Orleans'ın Fransız Mahallesi ise istisna: içkini plastik bardağa (“go cup”) koyup yürüyebilirsin.",
  },
  {
    id: "guney-kultur", part: "Durak 4 · Güney", title: "Güney misafirperverliği",
    lead: "Yavaş konuşma, sıcak gülümseme ve “y'all”.",
    camera: { center: [-86, 34], zoom: 5, pitch: 20 },
    states: { mode: "region", region: "south" },
    pins: [{ n: "Nashville · country", ll: [-86.78, 36.16] }, { n: "Memphis · blues, Elvis", ll: [-90.05, 35.15] }, { n: "Atlanta", ll: [-84.39, 33.75] }, { n: "Charleston", ll: [-79.93, 32.78] }, { n: "Savannah", ll: [-81.1, 32.08] }],
    cards: [
      { t: "Nashville", d: "Country müziğin başkenti. Broadway caddesindeki barlarda (honky-tonk) öğleden gece yarısına canlı müzik.", img: "nashville" },
      { t: "Memphis ve Graceland", d: "Blues'un ve rock'n'roll'un doğduğu yer. Elvis Presley'in malikânesi Graceland bir hac yeri gibi.", img: "graceland" },
      { t: "Barbekü", d: "Saatlerce odun ateşinde pişen et. Her eyaletin kendi tarzı var ve hangisinin en iyisi olduğu tartışması hiç bitmez.", img: "bbq" },
      { t: "Buzlu çay", d: "Güneyde “tea” isteyince karşına bol şekerli, buzlu çay (sweet tea) gelir. Sıcak çay istiyorsan belirt!", img: "sweet_tea" },
    ],
    culture: {
      t: "Güney'de nasıl konuşulur?",
      d: [
        "<b>“Y'all”</b> = you all, yani “siz hepiniz”. <b>“Sir / Ma'am”</b> = Efendim / Hanımefendi. Güneyde çocuklar bile büyüklerine böyle seslenir ve bu bir saygı göstergesidir.",
        "<b>“Bless your heart”</b> = “Kalbini Tanrı korusun.” Ses tonuna dikkat! Bazen gerçek bir şefkat, bazen de kibarca “zavallı şey” demek.",
      ],
    },
    quiz: [
      { q: "Mardi Gras'nın renkleri hangileri?", o: ["Kırmızı, beyaz, mavi", "Mor, yeşil, altın", "Turuncu, siyah"], a: 1 },
      { q: "Güneyde restoranda “tea” istersen ne gelir?", o: ["Sıcak siyah çay", "Şekerli buzlu çay", "Yeşil çay"], a: 1 },
    ],
    stamp: { id: "south", label: "Güney", e: "🎷" },
  },

  // ---------------- Teksas ----------------
  {
    id: "houston", part: "Durak 5 · Teksas", title: "Houston, bir sorunumuz yok!",
    lead: "Teksas'a hoş geldin: ABD'nin yüzölçümü ve nüfus bakımından ikinci büyük eyaleti.",
    flight: { from: [-90.07, 29.95], to: [-95.37, 29.76], label: "New Orleans → Houston", hours: 5.5, mode: "car", route: "nola-houston", time: "~5,5 saat", why: "I-10 otoyolu Louisiana'nın bataklıklarının (bayou) üstünden köprülerle geçer. Yolda Cajun kasabalarında durup boudin sosisi denemek bir gelenek." },
    camera: { center: [-95.37, 29.75], zoom: 10.5, pitch: 45 },
    states: { mode: "region", region: "texas" },
    image: "space_center_houston",
    spots: [{ n: "NASA Johnson Uzay Merkezi", lat: 29.5519, lng: -95.097, heading: 0, range: 900, tilt: 60 }],
    body: [
      "Houston ABD'nin dördüncü büyük şehri. Petrol, enerji ve tıp burada güçlü. Ülkenin etnik açıdan en çeşitli şehirlerinden biri: 140'tan fazla dil konuşuluyor.",
      "Şehrin dünyaca ünü uzaydan gelir. Ay'a ilk inişte Armstrong'un ilk sözü <i>“Houston, burası Sükûnet Üssü. Kartal indi.”</i> oldu. Apollo 13'teki <i>“Houston, bir sorunumuz var”</i> sözü de buraya, Görev Kontrol Merkezi'ne söylenmişti.",
    ],
    culture: {
      t: "Yalnız Yıldız Eyaleti",
      d: ["Teksas 1836'da Meksika'dan ayrılıp dokuz yıl bağımsız bir cumhuriyet olarak yaşadı. Bayraktaki tek yıldız buradan gelir. Teksaslılar eyalet bayraklarını ABD bayrağı kadar gururla asar. “Everything is bigger in Texas”: Teksas'ta her şey daha büyüktür. Kovboy şapkaları, arabalar, porsiyonlar ve gurur."],
    },
  },
  {
    id: "teksas-sehirler", part: "Durak 5 · Teksas", title: "Alamo, canlı müzik ve kovboylar",
    lead: "San Antonio, Austin ve Dallas: üç şehir, üç karakter.",
    flight: { from: [-95.37, 29.76], to: [-96.8, 32.78], label: "Houston → San Antonio → Austin → Dallas", hours: 8, mode: "car", route: "texas-loop", time: "~8 saat sürüş (birkaç günlük tur)", why: "Teksas şehirleri geniş otoyollarla bağlı ve aralarında toplu taşıma zayıf. En yaygın yol araba kiralamak. Bütçe yolcuları için FlixBus ve Greyhound otobüsleri de bu hatta sık sefer yapar." },
    camera: { center: [-97.6, 31.2], zoom: 6.2, pitch: 30 },
    states: { mode: "region", region: "texas" },
    pins: [{ n: "Austin", ll: [-97.74, 30.27] }, { n: "Dallas", ll: [-96.8, 32.78] }, { n: "Fort Worth", ll: [-97.33, 32.75] }],
    spots: [
      { n: "Alamo", lat: 29.426, lng: -98.4861, heading: 90, range: 400, tilt: 60 },
      { n: "River Walk", lat: 29.4231, lng: -98.4887, heading: 0, range: 500, tilt: 60 },
      { n: "Dealey Plaza (Dallas)", lat: 32.7788, lng: -96.8084, heading: 270, range: 500, tilt: 60 },
    ],
    cards: [
      { t: "Alamo (San Antonio)", d: "1836'da bir avuç Teksaslının Meksika ordusuna karşı savunduğu misyon. Hepsi öldü ama “Remember the Alamo!” sloganı bağımsızlığı getirdi.", img: "alamo" },
      { t: "River Walk", d: "Şehrin altından kıvrılan nehir kenarı. Restoranlar, köprüler ve tekne turları.", img: "riverwalk" },
      { t: "Austin", d: "Eyaletin başkenti ve “Dünyanın Canlı Müzik Başkenti”. Sloganı: “Keep Austin Weird” (Austin tuhaf kalsın). Yazın akşamları köprü altından 1,5 milyon yarasa uçar!", img: "austin" },
      { t: "Dallas", d: "İş dünyası, gökdelenler ve futbol takımı Cowboys. 22 Kasım 1963'te Başkan Kennedy burada suikaste kurban gitti.", img: "dealey" },
      { t: "Rodeo", d: "Azgın boğaya binmek, kement atmak… Fort Worth'te her gün sokaktan uzun boynuzlu sığır sürüsü geçirilir.", img: "rodeo" },
    ],
    culture: {
      t: "Teksas sofrası",
      d: [
        "<b>Brisket:</b> 12-16 saat ağır ateşte tütsülenen sığır döşü. Teksas barbeküsünün kralı.",
        "<b>Tex-Mex:</b> Meksika ile Teksas mutfağının karışımı. Fajita, nachos, eritilmiş peynirli “queso” ve chili con carne.",
      ],
      img: "brisket",
    },
    tip: "“Don't mess with Texas” (Teksas'la uğraşma) aslında bir çöp kampanyasının sloganıydı. Otoyola çöp atanlara uyarı olarak çıktı ve eyaletin sloganı haline geldi.",
    quiz: [
      { q: "Teksas kaç yıl bağımsız bir cumhuriyet olarak yaşadı?", o: ["Hiç olmadı", "Yaklaşık 9 yıl", "50 yıl"], a: 1, ex: "1836–1845 arası Teksas Cumhuriyeti." },
      { q: "“Dünyanın Canlı Müzik Başkenti” hangisi?", o: ["Houston", "Austin", "Dallas"], a: 1 },
    ],
    stamp: { id: "tx", label: "Teksas", e: "🤠" },
  },
);
