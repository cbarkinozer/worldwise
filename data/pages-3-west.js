// Bölüm 3b: Yolculuk — Orta Batı, Kayalık Dağlar, Güneybatı, Batı Kıyısı
window.PAGES.push(
  // ---------------- Orta Batı ----------------
  {
    id: "chicago", part: "Durak 6 · Orta Batı", title: "Chicago: Rüzgârlı Şehir",
    lead: "Küllerinden doğan şehir: gökdelenlerin anavatanı, Michigan Gölü kıyısında.",
    flight: { from: [-96.8, 32.78], to: [-87.63, 41.88], label: "Dallas → Chicago", hours: 2.5, time: "~2,5 saat", why: "1.300 km. Dallas ve Chicago, dünyanın en yoğun havalimanlarından ikisine sahip." },
    camera: { center: [-87.625, 41.883], zoom: 13.8, pitch: 60, bearing: -20 },
    states: { mode: "region", region: "midwest" },
    image: "chicago",
    spots: [
      { n: "Cloud Gate (“Fasulye”)", lat: 41.8827, lng: -87.6233, heading: 0, range: 300, tilt: 60 },
      { n: "Willis Kulesi", lat: 41.8789, lng: -87.6359, alt: 250, heading: 60, range: 1200, tilt: 60 },
      { n: "Navy Pier", lat: 41.8917, lng: -87.6086, heading: 270, range: 900, tilt: 60 },
      { n: "Jay Pritzker Pavyonu", lat: 41.8826, lng: -87.6219, heading: 0, range: 400, tilt: 60 },
    ],
    cards: [
      { t: "Gökdelenler", d: "1871 yangınından sonra şehir yeniden kurulurken dünyanın ilk gökdeleni burada yükseldi. Nehirde mimari tekne turu bir klasik.", img: "willis" },
      { t: "Cloud Gate", d: "Millennium Park'taki dev ayna heykel. Yerliler ona “The Bean” (Fasulye) der. Altından geçip yansımana bak.", img: "cloud_gate" },
      { t: "Deep dish pizza", d: "Turta gibi derin, kat kat peynirli ve domatesli. Bir dilim bir öğün. Çatal bıçakla yenir.", img: "deep_dish" },
      { t: "Chicago hot dog", d: "Hardal, turşu, domates, soğan, acı biber… ama asla ketçap yok! Ketçap istersen yerliler sana dik dik bakabilir." },
    ],
    culture: {
      t: "Beethoven çimende", img: "pritzker",
      d: [
        "Chicago yazın açık havada klasik müzik dinlemeyi çok sever. Millennium Park'taki Frank Gehry tasarımı <b>Jay Pritzker Pavyonu</b>'nda yaz boyu ücretsiz konserler verilir. İnsanlar örtülerini çimlere serer, piknik sepetlerini açar ve bir senfoniyi yıldızların altında dinler.",
        "Şehrin kuzeyindeki <b>Ravinia Festivali</b> 1904'ten beri süren, ülkenin en eski açık hava müzik festivali. Ailelerin mumlarla, peynir tabaklarıyla çimende Beethoven dinlediği bir yaz geleneği.",
      ],
    },
    tip: "Ünlü <b>Route 66</b> yolu Chicago'da başlar ve 3.900 km sonra Los Angeles'ta, Santa Monica iskelesinde biter. Biz de rotamızın sonunda oraya varacağız.",
  },
  {
    id: "orta-bati", part: "Durak 6 · Orta Batı", title: "Amerika'nın kalbi",
    lead: "Mısır tarlaları, Büyük Göller, otomobil fabrikaları ve dev taş yüzler.",
    camera: { center: [-92, 42.5], zoom: 4.3, pitch: 20 },
    states: { mode: "region", region: "midwest" },
    pins: [{ n: "Detroit", ll: [-83.05, 42.33] }, { n: "St. Louis", ll: [-90.19, 38.63] }, { n: "Rushmore Dağı", ll: [-103.46, 43.88] }, { n: "Minneapolis", ll: [-93.27, 44.98] }, { n: "Iowa mısır tarlaları", ll: [-93.5, 42] }],
    spots: [
      { n: "Rushmore Dağı", lat: 43.8791, lng: -103.4591, alt: 1700, heading: 330, range: 900, tilt: 70 },
      { n: "Gateway Kemeri", lat: 38.6247, lng: -90.1848, alt: 100, heading: 270, range: 900, tilt: 65 },
    ],
    cards: [
      { t: "Detroit: Motor Şehri", d: "Henry Ford burada seri üretim bandını kurdu, Model T ile herkesi arabaya bindirdi. Motown plak şirketi de buradan dünyaya ses verdi.", img: "motown" },
      { t: "Gateway Kemeri", d: "St. Louis'deki 192 metrelik paslanmaz çelik kemer, batıya açılan kapıyı simgeler. Tepesine minik kapsül asansörlerle çıkılır.", img: "gateway_arch" },
      { t: "Rushmore Dağı", d: "Granit kayaya oyulmuş dört başkan: Washington, Jefferson, T. Roosevelt ve Lincoln. Her yüz yaklaşık 18 metre. Bu dağlar Lakota halkı için kutsaldı.", img: "rushmore" },
      { t: "Mısır Kuşağı", d: "Iowa, Illinois, Nebraska… Dünyanın en verimli tarım topraklarından. Yazın mısırlar insan boyunu geçer.", img: "corn_belt" },
    ],
    culture: {
      t: "Midwest nice",
      d: ["Orta Batılılar aşırı kibarlıklarıyla bilinir. Arabada sana yol verirler, kapıyı tutarlar, markette sohbet açarlar. Bir şeyi beğenmediklerinde bile doğrudan söylemezler: “That's… interesting” (Bu… ilginç) diyorlarsa, büyük ihtimalle beğenmemişlerdir!"],
    },
    quiz: [
      { q: "Chicago hot dog'una ne konmaz?", o: ["Hardal", "Ketçap", "Turşu"], a: 1 },
      { q: "Rushmore Dağı'nda kaç başkanın yüzü var?", o: ["3", "4", "5"], a: 1 },
    ],
    stamp: { id: "mw", label: "Orta Batı", e: "🌭" },
  },

  // ---------------- Kayalık Dağlar ----------------
  {
    id: "denver", part: "Durak 7 · Kayalık Dağlar", title: "Denver: Bir mil yükseklikte",
    lead: "Ovaların bittiği, dağların başladığı yer.",
    flight: { from: [-87.63, 41.88], to: [-104.99, 39.74], label: "Chicago → Denver", hours: 2.5, tz: "🕐 Dağ saat dilimi: saatini 1 saat daha geri al. Artık İstanbul'dan 10 saat gerideyiz (kışın).", time: "~2,5 saat", why: "Büyük Ovalar boyunca 1.600 km. Pencereden aşağıda kare kare tarlalar ve dairesel sulama alanları göreceksin." },
    camera: { center: [-105.4, 39.9], zoom: 8.6, pitch: 60, bearing: -80 },
    states: { mode: "region", region: "rockies" },
    image: "rmnp",
    spots: [
      { n: "Red Rocks Amfitiyatrosu", lat: 39.6654, lng: -105.2057, heading: 90, range: 600, tilt: 65 },
      { n: "Rocky Mountain Milli Parkı", lat: 40.3428, lng: -105.6836, alt: 3500, heading: 270, range: 4000, tilt: 65 },
    ],
    cards: [
      { t: "Mile High City", d: "Denver deniz seviyesinden tam 1 mil (1.609 m) yükseklikte. Eyalet meclisi binasının 13. basamağı tam bu noktayı gösterir.", img: "denver" },
      { t: "Red Rocks", d: "Dev kızıl kayaların arasında doğal bir konser alanı. Dünyanın en ünlü müzisyenleri burada sahneye çıkmak ister.", img: "red_rocks" },
      { t: "Kayak", d: "Aspen ve Vail dünyanın en ünlü kayak merkezlerinden. Colorado'da 4.000 metreyi aşan 50'den fazla zirve var.", img: "aspen" },
    ],
    tip: "Yükseklikte bol su iç ve ilk gün kendini zorlama. Alkol de deniz seviyesinden daha çabuk etkiler!",
  },
  {
    id: "yellowstone", part: "Durak 7 · Kayalık Dağlar", title: "Yellowstone: Dünyanın ilk milli parkı",
    lead: "1872'de kuruldu. Bir süper yanardağın üstünde, fokurdayan bir doğa harikası.",
    flight: { from: [-104.99, 39.74], to: [-110.83, 44.46], label: "Denver → Yellowstone", hours: 1.5, time: "~1,5 saat + araba", why: "Denver'dan Jackson Hole ya da Bozeman havalimanına kısa bir uçuş, oradan parka arabayla. Parkın içinde toplu taşıma yok, kiralık araç şart." },
    camera: { center: [-110.6, 44.5], zoom: 8.3, pitch: 50 },
    states: { mode: "region", region: "rockies" },
    scene: "geyser",
    spots: [
      { n: "Old Faithful gayzeri", lat: 44.4605, lng: -110.8281, alt: 2240, heading: 0, range: 600, tilt: 65 },
      { n: "Grand Prismatic kaynağı", lat: 44.5251, lng: -110.8382, alt: 2200, heading: 200, range: 900, tilt: 60 },
      { n: "Yellowstone Kanyonu", lat: 44.7186, lng: -110.4963, alt: 2300, heading: 180, range: 1500, tilt: 65 },
    ],
    cards: [
      { t: "Old Faithful", d: "Yaklaşık her 90 dakikada bir 30-50 metre yükseğe fışkırır. Parkta bu saati tahmin eden bir tabela var.", img: "old_faithful" },
      { t: "Grand Prismatic", d: "Gökkuşağı renkli dev sıcak su kaynağı. Renkleri sıcağa dayanıklı mikroorganizmalar oluşturur.", img: "prismatic" },
      { t: "Bizonlar", d: "Parkta özgürce dolaşan binlerce bizon var. Sakin görünürler ama atlardan hızlı koşarlar.", img: "bison" },
      { t: "Grand Teton", d: "Hemen güneyde, gölden aniden yükselen sivri zirveler. Kartpostallardaki klasik vahşi batı manzarası.", img: "grand_teton" },
    ],
    culture: {
      t: "Milli park kuralları",
      d: [
        "Bizon ve geyiklerden en az 25 yarda (23 m), ayı ve kurtlardan 100 yarda (91 m) uzak dur. Selfie için yaklaşanların yaralandığı haberleri her yıl çıkar.",
        "Tahta yürüyüş yollarından asla çıkma: Kaynakların sıcaklığı kaynama noktasına yakındır ve zemin incecik olabilir. Hayvanları beslemek yasak. Çöpünü geri götür: “Leave no trace” (iz bırakma).",
        "Yıllık “America the Beautiful” kartı bütün milli parklara girişi kapsar. Güncel fiyatlar için nps.gov'a bak.",
      ],
    },
  },
  {
    id: "salt-lake", part: "Durak 7 · Kayalık Dağlar", title: "Salt Lake City ve Mormonlar",
    lead: "Çölün ortasında, inançları uğruna 2.000 km yürüyen öncülerin kurduğu şehir.",
    flight: { from: [-110.83, 44.46], to: [-111.89, 40.76], label: "Yellowstone → Salt Lake City", hours: 5.5, mode: "car", route: "yellowstone-slc", time: "~5,5 saat", why: "Grand Teton dağlarının önünden ve Jackson kasabasından geçen manzaralı bir yol." },
    camera: { center: [-111.891, 40.77], zoom: 14, pitch: 55, bearing: 0 },
    states: { mode: "region", region: "rockies" },
    image: "slc_temple",
    spots: [{ n: "Temple Square", lat: 40.7704, lng: -111.892, heading: 0, range: 500, tilt: 60 }],
    body: [
      "<b>İsa Mesih'in Son Zaman Azizleri Kilisesi</b>, halk arasındaki adıyla Mormon Kilisesi, 1830'da New York'ta Joseph Smith tarafından kuruldu. Baskılardan kaçan topluluk, Brigham Young önderliğinde 1847'de bu vadiye ulaştı ve şehri kurdu.",
      "Bugün Utah nüfusunun yaklaşık yarısı bu kiliseye mensup. Kilisenin dünya genelinde 17 milyondan fazla üyesi var.",
    ],
    cards: [
      { t: "Temple Square", d: "Kilisenin merkezi. Ünlü Tabernacle Korosu'nun provaları ziyaretçilere açık.", img: "temple_square" },
      { t: "Büyük Tuz Gölü", d: "Okyanustan kat kat tuzlu. İçinde çaba göstermeden yüzersin." },
      { t: "Utah'ın “Mighty 5”i", d: "Arches, Canyonlands, Capitol Reef, Bryce ve Zion: beş muhteşem milli park.", img: "arches" },
    ],
    culture: {
      t: "İşin doğrusu: Mormonlar",
      d: [
        "İnananlar alkol, sigara, kahve ve siyah çay kullanmaz. Bu yüzden Utah'ta “dirty soda” (şuruplu, kremalı gazoz) dükkânları çok popüler. İçki yasaları da diğer eyaletlerden sıkıdır.",
        "Beyaz gömlekli, isim kartlı genç çiftler görürsen bunlar misyonerlerdir. 18 yaşından sonra iki yıla kadar gönüllü hizmet ederler. Kibarca “hayır teşekkürler” demek yeterli.",
        "“Hâlâ çok eşliler” bir efsane: Kilise çok eşliliği 1890'da bıraktı ve bugün uygulayanları kiliseden çıkarıyor.",
      ],
    },
    quiz: [
      { q: "Denver'ın lakabı nedir?", o: ["Windy City", "Mile High City", "Big Easy"], a: 1 },
      { q: "Yellowstone'da bir bizondan en az ne kadar uzak durmalısın?", o: ["2 metre", "~23 metre (25 yarda)", "Yaklaşabilirsin, zararsızdır"], a: 1 },
    ],
    stamp: { id: "rockies", label: "Kayalık Dağlar", e: "⛰️" },
  },

  // ---------------- Güneybatı ----------------
  {
    id: "buyuk-kanyon", part: "Durak 8 · Güneybatı", title: "Büyük Kanyon",
    lead: "Colorado Nehri'nin milyonlarca yılda oyduğu, 1,8 km derinliğinde bir yarık.",
    flight: { from: [-111.89, 40.76], to: [-112.11, 36.06], label: "Salt Lake City → Büyük Kanyon", hours: 8, tz: "🕐 Arizona yaz saati uygulamaz! Yazın Utah'tan 1 saat geride, kışın aynı saat.", mode: "car", route: "slc-grandcanyon", time: "~8 saat", why: "Utah'ın kızıl kanyonları arasından klasik bir yol gezisi (road trip). Batı'nın en güzel manzaraları direksiyon başında görülür. Yol üstünde Bryce ve Zion parkları var." },
    camera: { center: [-112.11, 36.1], zoom: 11, pitch: 65, bearing: 0 },
    states: { mode: "region", region: "southwest" },
    image: "grand_canyon",
    spots: [
      { n: "Mather Point (Güney Kenarı)", lat: 36.0617, lng: -112.1077, alt: 2100, heading: 0, range: 3000, tilt: 70 },
      { n: "Monument Valley", lat: 36.998, lng: -110.0985, alt: 1700, heading: 90, range: 3000, tilt: 70 },
      { n: "Antelope Kanyonu", lat: 36.8619, lng: -111.3743, alt: 1150, heading: 0, range: 600, tilt: 60 },
    ],
    cards: [
      { t: "Büyük Kanyon", d: "446 km uzunluk, yer yer 29 km genişlik. Kayalardaki katmanlar yaklaşık 2 milyar yıllık bir tarihi gösterir. Gün batımında kanyonun rengi değişir.", img: "grand_canyon" },
      { t: "Monument Valley", d: "Western filmlerinden tanıdığın kızıl kaya kuleleri. Navajo Ulusu topraklarında bir park.", img: "monument_valley" },
      { t: "Antelope Kanyonu", d: "Işığın içeri süzüldüğü dar, dalgalı kumtaşı geçitler. Sadece Navajo rehberle girilebilir.", img: "antelope" },
      { t: "Sedona", d: "Kızıl kayalar arasında, yürüyüş ve “enerji merkezleri” ile ünlü bir kasaba.", img: "sedona" },
    ],
    culture: {
      t: "Navajo Ulusu",
      d: ["Arizona, Utah ve New Mexico'ya yayılan Navajo toprakları ABD'nin en büyük yerli bölgesi. Kendi hükümeti, mahkemeleri ve polisi var. Navajo dili II. Dünya Savaşı'nda şifre olarak kullanıldı ve düşman bu şifreyi hiç çözemedi."],
    },
  },
  {
    id: "las-vegas", part: "Durak 8 · Güneybatı", title: "Las Vegas: Çölde neon",
    lead: "Bir tren durağıydı. 1931'de kumar serbest kalınca dünyanın eğlence başkenti oldu.",
    flight: { from: [-112.11, 36.06], to: [-115.17, 36.11], label: "Büyük Kanyon → Las Vegas", hours: 4.5, tz: "🕐 Pasifik saat dilimi (Nevada): kışın saatini 1 saat geri al. Yazın Arizona ile aynı saat.", mode: "car", route: "grandcanyon-vegas", time: "~4,5 saat", why: "Yolun bir kısmı tarihî Route 66. Kingman'dan sonra Hoover Barajı'nın yanından geçip Vegas'a giriyoruz." },
    camera: { center: [-115.172, 36.112], zoom: 14, pitch: 60, bearing: 20 },
    states: { mode: "region", region: "southwest" },
    image: "vegas_strip",
    spots: [
      { n: "The Strip", lat: 36.1147, lng: -115.1728, heading: 0, range: 1500, tilt: 65 },
      { n: "“Welcome to Las Vegas” tabelası", lat: 36.082, lng: -115.1728, heading: 180, range: 200, tilt: 60 },
      { n: "Hoover Barajı", lat: 36.0161, lng: -114.7377, alt: 300, heading: 270, range: 1200, tilt: 65 },
    ],
    cards: [
      { t: "The Strip", d: "Mısır piramidi, Venedik kanalları, Paris'teki Eyfel… hepsi tek bir caddede. Bellagio'nun dans eden fıskiyeleri ücretsiz.", img: "vegas_strip" },
      { t: "Ünlü tabela", d: "1959'dan beri yerinde duran “Welcome to Fabulous Las Vegas” tabelası. Önünde fotoğraf için kuyruk olur.", img: "vegas_sign" },
      { t: "Hoover Barajı", d: "1936'da tamamlanan dev beton baraj. Arkasında oluşan Mead Gölü bölgenin su deposu.", img: "hoover" },
      { t: "Santa Fe", d: "New Mexico'nun 1610'da kurulan başkenti. Kerpiç evleri ve sanat galerileriyle bambaşka bir dünya.", img: "santa_fe" },
    ],
    culture: {
      t: "Vegas kuralları",
      d: [
        "Kumarhanelere 21 yaş altı giremez. Kumar oynarken içecekler genelde ücretsizdir ama garsona bahşiş verilir.",
        "Yazın sıcaklık 40°C'yi aşar. Mutlaka su taşı. <i>“What happens in Vegas, stays in Vegas”</i>: Vegas'ta olan Vegas'ta kalır!",
      ],
    },
    tip: "New Mexico'da yemek siparişi verirken “Red or green?” diye sorarlar. Kastedilen kırmızı ya da yeşil biber sosu. Bu, eyaletin resmî sorusudur! İkisini birden istersen “Christmas” de.",
    quiz: [
      { q: "Antelope Kanyonu'na nasıl girilir?", o: ["Serbestçe", "Sadece Navajo rehberle", "Helikopterle"], a: 1 },
      { q: "Nevada'da kumar hangi yıl serbest bırakıldı?", o: ["1931", "1969", "1905"], a: 0 },
    ],
    stamp: { id: "sw", label: "Güneybatı", e: "🌵" },
  },

  // ---------------- Batı Kıyısı ----------------
  {
    id: "los-angeles", part: "Durak 9 · Batı Kıyısı", title: "Los Angeles: Melekler şehri",
    lead: "Hollywood, palmiyeler, plajlar ve bitmeyen otoyollar.",
    flight: { from: [-115.17, 36.11], to: [-118.24, 34.05], label: "Las Vegas → Los Angeles", hours: 5, mode: "bus", route: "vegas-la", time: "~5 saat", why: "Mojave Çölü'nü geçen bu hatta FlixBus ve Greyhound otobüsleri gün boyu sefer yapar. Arabası olmayanlar için en ucuz yol. Arabayla da ~4 saat." },
    camera: { center: [-118.35, 34.07], zoom: 10.5, pitch: 50, bearing: 0 },
    states: { mode: "region", region: "west" },
    image: "hollywood_sign",
    spots: [
      { n: "Hollywood tabelası", lat: 34.1341, lng: -118.3215, alt: 450, heading: 0, range: 1200, tilt: 65 },
      { n: "Griffith Gözlemevi", lat: 34.1184, lng: -118.3004, alt: 340, heading: 200, range: 700, tilt: 60 },
      { n: "Santa Monica İskelesi", lat: 34.0099, lng: -118.496, heading: 240, range: 700, tilt: 60 },
      { n: "Şöhret Kaldırımı", lat: 34.1016, lng: -118.3267, heading: 90, range: 400, tilt: 60 },
    ],
    cards: [
      { t: "Hollywood", d: "Dev tabela 1923'te bir emlak reklamı olarak “HOLLYWOODLAND” yazısıyla dikildi. Kaldırımdaki yıldızlarda 2.700'den fazla ünlünün adı var.", img: "walk_of_fame" },
      { t: "Griffith Gözlemevi", d: "Ücretsiz bir gözlemevi. Tepeden hem tabelayı hem gece ışıl ışıl şehri görürsün.", img: "griffith" },
      { t: "Santa Monica", d: "Lunaparklı iskele ve Route 66'nın bitiş noktası. Chicago'dan başlayan yol burada okyanusa ulaşır.", img: "santa_monica" },
      { t: "Getty Center", d: "Tepedeki beyaz bir kompleks. Sanat koleksiyonu, bahçeleri ve manzarası var, giriş ücretsiz.", img: "getty" },
    ],
    culture: {
      t: "Araba kültürü",
      d: [
        "Los Angeles'ta toplu taşıma zayıf, şehir devasa. Arabasız yaşamak zor. Trafik meşhur: 20 km'lik yol 1 saat sürebilir.",
        "Güney Kaliforniyalılar otoyol numarasının önüne “the” koyar: “Take the 405 to the 10.” (405'ten girip 10'a geç). Kuzey Kaliforniya'da bu “the” kullanılmaz!",
      ],
      img: "freeway",
    },
  },
  {
    id: "san-diego", part: "Durak 9 · Batı Kıyısı", title: "San Diego: Hep bahar",
    lead: "ABD'nin en güzel havasına sahip olduğunu iddia eden şehir. Meksika sınırına 25 km.",
    flight: { from: [-118.24, 34.05], to: [-117.16, 32.72], label: "Los Angeles → San Diego", hours: 3, mode: "train", route: "la-sandiego", time: "~3 saat", why: "Amtrak Pacific Surfliner treni okyanus kıyısından gider. Bazı yerlerde ray ile dalgalar arasında birkaç metre vardır. Pencere kenarı, sağ taraf!" },
    camera: { center: [-117.2, 32.76], zoom: 11.2, pitch: 45 },
    states: { mode: "region", region: "west" },
    image: "san_diego",
    spots: [
      { n: "Balboa Parkı", lat: 32.7341, lng: -117.1446, heading: 0, range: 900, tilt: 60 },
      { n: "La Jolla koyu", lat: 32.8503, lng: -117.2713, heading: 300, range: 600, tilt: 60 },
    ],
    cards: [
      { t: "Balboa Parkı", d: "İspanyol tarzı binalar, müzeler, bahçeler ve dünyaca ünlü San Diego Hayvanat Bahçesi.", img: "balboa" },
      { t: "La Jolla", d: "Kayalarda güneşlenen foklar ve deniz aslanları. Kayakla mağaralara gidilir.", img: "la_jolla" },
      { t: "Balık taco", d: "Meksika etkisi her yerde: kızarmış balık, lahana, limon ve sos, mısır ekmeğinde. San Diego'nun imza lezzeti.", img: "taco" },
    ],
  },
  {
    id: "pch", part: "Durak 9 · Batı Kıyısı", title: "Pasifik kıyı yolu",
    lead: "Bu sefer uçmuyoruz: San Diego'dan San Francisco'ya okyanus kıyısında bir yolculuk.",
    flight: { from: [-117.16, 32.72], to: [-122.42, 37.77], label: "San Diego → San Francisco (Highway 1)", hours: 12, mode: "car", route: "pch", time: "~12 saat sürüş, 2-3 gün", duration: 6500, why: "Bu yol için araba şart: Asıl amaç varmak değil, yolun kendisi. Molalarla en az 2-3 gün ayır." },
    camera: { center: [-121.75, 36.25], zoom: 9, pitch: 55, bearing: -30 },
    states: { mode: "region", region: "west" },
    image: "bixby",
    body: [
      "<b>Highway 1</b> dünyanın en güzel yollarından biri sayılır. Özellikle <b>Big Sur</b> bölümünde dağlar okyanusa dik iner, yol kayalıkların üstünde kıvrılır.",
      "1932 yapımı Bixby Köprüsü, okyanusa dökülen şelaleler, kumsalda yatan dev fil fokları ve Monterey Körfezi'nde balinalar seni bekliyor. Mesafe yaklaşık 950 km.",
    ],
    tip: "Yol bazen heyelan yüzünden kapanır. Yola çıkmadan önce Caltrans (Kaliforniya karayolları) sitesinden durumu kontrol et.",
  },
  {
    id: "san-francisco", part: "Durak 9 · Batı Kıyısı", title: "San Francisco: Sisli tepeler",
    lead: "Yokuşlar, teleferik tramvaylar, Golden Gate ve sis.",
    camera: { center: [-122.44, 37.8], zoom: 12.4, pitch: 55, bearing: -20 },
    states: { mode: "region", region: "west" },
    scene: "cablecar",
    spots: [
      { n: "Golden Gate Köprüsü", lat: 37.8199, lng: -122.4783, alt: 100, heading: 340, range: 2500, tilt: 65 },
      { n: "Alcatraz", lat: 37.8267, lng: -122.423, heading: 200, range: 900, tilt: 60 },
      { n: "Lombard Caddesi", lat: 37.8021, lng: -122.4187, heading: 90, range: 400, tilt: 60 },
      { n: "Painted Ladies", lat: 37.7762, lng: -122.4328, heading: 90, range: 400, tilt: 60 },
      { n: "Çin Mahallesi", lat: 37.7941, lng: -122.4078, heading: 0, range: 500, tilt: 60 },
    ],
    cards: [
      { t: "Golden Gate", d: "1937'de açıldı. Rengi altın değil, “uluslararası turuncu”. Sisin içinde kaybolan kuleleri şehrin simgesi.", img: "golden_gate" },
      { t: "Alcatraz", d: "Körfezdeki ada hapishanesi. Al Capone burada yattı. 1963'te kapandı, bugün tekneyle gezilir.", img: "alcatraz" },
      { t: "Painted Ladies", d: "Pastel renkli Viktorya tarzı evler. Arkalarında şehrin silueti, kartpostal karesi.", img: "painted_ladies" },
      { t: "Silikon Vadisi", d: "Güneyde Apple, Google, Meta, Stanford… Dünyanın teknoloji başkenti.", img: "silicon_valley" },
      { t: "Napa ve Sonoma", d: "Bir saat kuzeyde, dünyaca ünlü şarap bağları.", img: "napa" },
    ],
    culture: {
      t: "Tepelerde zıplayan tramvay", img: "cable_car",
      d: [
        "San Francisco'nun yokuşları atlı arabalar için tehlikeliydi. 1873'te Andrew Hallidie yerin altında sürekli dönen bir çelik halata tutunan tramvayı icat etti.",
        "Bugün dünyada elle işletilen son teleferik tramvay sistemi bu. Basamaklarda dışarı sarkarak yolculuk etmek serbest! Kendisi de “hareket eden ulusal anıt” sayılıyor.",
      ],
    },
    tip: "Yazın bile San Francisco serin ve sislidir. Yerliler sise “Karl” adını takmış. Mark Twain'e atfedilen söz: “Yaşadığım en soğuk kış, San Francisco'da geçirdiğim bir yazdı.” Yanına mutlaka bir hırka al.",
    quiz: [
      { q: "Golden Gate Köprüsü'nün rengi nedir?", o: ["Altın sarısı", "Uluslararası turuncu", "Kırmızı"], a: 1 },
      { q: "Route 66 nerede biter?", o: ["San Diego", "Santa Monica", "San Francisco"], a: 1 },
    ],
    stamp: { id: "west", label: "Batı Kıyısı", e: "🌉" },
  },
  {
    id: "rota-disi", music: "aloha", part: "Durak 9 · Batı Kıyısı", title: "Rotanın dışında: Seattle, Alaska, Hawaii",
    lead: "Ana yolculuğumuz bitti ama ABD burada bitmiyor.",
    camera: { center: [-140, 45], zoom: 2.3 },
    states: { mode: "region", region: "west" },
    pins: [{ n: "Seattle", ll: [-122.33, 47.61] }, { n: "Denali (Alaska)", ll: [-151, 63.07] }, { n: "Honolulu (Hawaii)", ll: [-157.86, 21.31] }],
    cards: [
      { t: "Seattle", d: "Yağmurlu, yeşil ve kahve tutkunu. İlk Starbucks Pike Place Market'te açıldı. Amazon ve Microsoft buradan çıktı. Simgesi Space Needle.", img: "seattle" },
      { t: "Alaska", d: "1867'de Rusya'dan alındı. O zamanlar alay konusuydu, sonra altın ve petrol bulundu. Yazın gece yarısı güneşi, kışın kutup ışıkları. Kuzey Amerika'nın zirvesi Denali burada.", img: "denali" },
      { t: "Hawaii", d: "1959'da 50. eyalet oldu. Volkanik adalar, sörf ve “Aloha” selamı. Teşekkür etmek için “Mahalo” denir.", img: "waikiki" },
    ],
  },
);
