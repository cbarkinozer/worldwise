// Bölüm 4: Günlük hayat · Bölüm 5: Kültür ve bayramlar · Final
window.PAGES.push(
  // ---------------- Bölüm 4 · Günlük Hayat ----------------
  {
    id: "cay-kahve", music: "km_george_street_shuffle", part: "Bölüm 4 · Günlük Hayat", title: "Çay ve kahve",
    lead: "Türkiye'de günde ortalama birkaç bardak çay içilir; bir fincan kahvenin ise kırk yıl hatırı vardır.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    image: "turkish_tea",
    facts: [["~3,5 kg", "kişi başı yıllık çay (dünya birincisi)"], ["2013", "Türk kahvesi UNESCO listesinde"], ["~100 ml", "ince belli bardak"]],
    body: [
      "Çay iki katlı çaydanlıkta demlenir: altta su kaynar, üstte koyu demlik durur. Bardağa önce dem, sonra su konur; “tavşan kanı” rengi idealdir. Açık mı, koyu mu, sorulur.",
      "Çay her yerdedir: dükkânda pazarlığın başında, otobüste muavinin elinde, devlet dairesinde, kahvehanede ve evde. Biri sana çay ikram ettiğinde sohbet başlamış demektir.",
      "<b>Türk kahvesi</b> cezvede, ince çekilmiş kahve ve soğuk suyla yavaşça pişirilir. Şekeri baştan konur: sade, az şekerli, orta, şekerli. Köpüğü önemlidir. Yanında bir bardak su ve lokum gelir. Fincan ters çevrilip fal bakmak, eğlenceli bir sohbet bahanesidir.",
      "Osmanlı döneminde İstanbul'daki kahvehaneler 16. yüzyıldan itibaren erkeklerin buluşup haber konuştuğu yerlerdi. Bugün mahalle kahvehanelerinde hâlâ okey, tavla ve iskambil oynanır.",
    ],
    cards: [
      { t: "Kahvehane", d: "Mahallenin erkeklerinin buluşma yeri: çay, okey taşlarının şakırtısı ve futbol tartışmaları. Kafeler ise kadın erkek herkesin.", img: "kahvehane" },
      { t: "Tavla", d: "Türkiye'nin en sevilen oyunu. Zarlar Farsça sayılır: “şeş beş”, “dü şeş”, “hep yek”. Kahvehanede, sahilde, balkonda.", img: "tavla" },
    ],
    tip: "Çay ısmarlandığında “teşekkür ederim” deyip bardağı alabilirsin; daha fazla istemiyorsan kaşığı bardağın üstüne yatay koymak “yeter” demektir.",
  },
  {
    id: "kahvalti", music: "km_easy_lemon", part: "Bölüm 4 · Günlük Hayat", title: "Türk kahvaltısı",
    lead: "Kelime “kahve altı”ndan gelir: Kahveden önce mideyi doldurmak için yenen hafif bir şey. Bugün ise hafif olmaktan çok uzak.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    image: "turkish_breakfast",
    cards: [
      { t: "Serpme kahvaltı", d: "Masaya onlarca küçük tabak gelir: beyaz peynir, kaşar, zeytin, domates, salatalık, bal, kaymak, reçel, tereyağı, sucuk, yumurta, ekmek ve sınırsız çay.", img: "turkish_breakfast" },
      { t: "Menemen", d: "Domates, biber ve yumurta. Soğanlı mı soğansız mı tartışması bitmez.", img: "menemen" },
      { t: "Simit", d: "Susamlı halka ekmek. Sokakta tablacıdan alınır; yanına çay, peynir ya da poğaça.", img: "simit" },
      { t: "Gözleme ve börek", d: "Sacda pişen ince hamur, içi peynir, patates ya da ıspanak. Su böreği ve kol böreği hafta sonu kahvaltılarının yıldızı.", img: "gozleme" },
    ],
    body: [
      "Hafta içi kahvaltı hızlıdır: bir simit, bir poğaça ya da peynirli tost. Ama hafta sonu kahvaltısı aile ve arkadaşlarla saatler süren bir buluşmadır. Büyük şehirlerde “kahvaltı salonları” sadece bunun için vardır.",
      "Her bölgenin kendi kahvaltısı var: Van'da otlu peynir ve murtuğa, Karadeniz'de kuymak, Ege'de zeytinyağlı otlar, Güneydoğu'da ciğer kebabı ya da katmer.",
    ],
  },
  {
    id: "mutfak", music: "km_fluffing_a_duck", part: "Bölüm 4 · Günlük Hayat", title: "Bölge bölge Türk mutfağı",
    lead: "Kebabın ve baklavanın çok ötesinde: her ilin bir yemeği, her yemeğin bir hikâyesi var.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    critters: [
      { e: "🥙", ll: [29.06, 40.18], n: "İskender (Bursa)", i: "ic_iskender", a: "bob", d: "Döner, tereyağı, domates sosu ve yoğurt." },
      { e: "🌶️", ll: [35.32, 37.0], n: "Adana kebap", i: "ic_adana", a: "bob", d: "Zırhla kıyılmış, acılı kuzu eti; Urfa kebabının acısız kardeşi." },
      { e: "🥮", ll: [37.38, 37.06], n: "Baklava (Gaziantep)", i: "ic_baklava", a: "bob", d: "40 kat yufka, fıstık ve şerbet." },
      { e: "🥟", ll: [35.48, 38.73], n: "Mantı (Kayseri)", i: "ic_manti", a: "bob", d: "Bir kaşığa 40 tane sığmalı derler: yoğurt, sarımsak ve kırmızı biberli tereyağı." },
      { e: "🐟", ll: [39.72, 41.0], n: "Hamsi (Karadeniz)", a: "bob", d: "Tava, buğulama, pilav, hatta ekmek ve tatlı." },
      { e: "🫒", ll: [26.95, 39.3], n: "Zeytinyağlılar (Ege)", i: "ic_zeytinyagli", a: "bob", d: "Enginar, fasulye, otlar: soğuk yenir." },
      { e: "🍨", ll: [36.93, 37.58], n: "Maraş dondurması", i: "ic_dondurma", a: "bob", d: "Salep ve keçi sütüyle yapılır; bıçakla kesilir, uzar." },
      { e: "🧀", ll: [36.16, 36.2], n: "Künefe (Hatay)", i: "ic_kunefe", a: "bob", d: "Kadayıf, peynir, şerbet; sıcak yenir." },
      { e: "🫓", ll: [32.48, 37.87], n: "Etli ekmek (Konya)", i: "ic_etliekmek", a: "bob", d: "Bir metreyi bulan ince pide." },
      { e: "🥖", ll: [28.97, 41.02], n: "Balık ekmek (İstanbul)", i: "ic_balikekmek", a: "bob", d: "Eminönü'nde tekneden: uskumru, soğan, marul." },
      { e: "🍢", ll: [41.27, 39.9], n: "Cağ kebabı (Erzurum)", i: "ic_cag", a: "bob", d: "Yatay şişte, odun ateşinde." },
      { e: "🍲", ll: [43.38, 38.5], n: "Kahvaltı (Van)", i: "ic_kahvalti", a: "bob", d: "Otlu peynir, murtuğa, kavut." },
      { e: "🥗", ll: [38.79, 37.15], n: "Çiğ köfte (Şanlıurfa)", i: "ic_cigkofte", a: "bob", d: "İnce bulgur ve isot; geleneksel tarifi çiğ etle yapılır, satılanlar etsizdir." },
    ],
    cards: [
      { t: "Esnaf lokantası", d: "Öğle yemeğinde tencere yemekleri: kuru fasulye-pilav, karnıyarık, türlü, çorba. Vitrine bakıp tabak tabak seçilir. Hızlı, ucuz ve ev gibi.", img: "lokanta" },
      { t: "Meyhane", d: "Akşam uzun sofralar: soğuk mezeler, ara sıcaklar, balık ve rakı. Rakıya su katılınca beyazlaştığı için “aslan sütü” denir.", img: "meyhane" },
      { t: "Döner", d: "Dik şişte dönen et, 19. yüzyılda yaygınlaştı. Bugün dünyanın her yerinde; Almanya'da “Döner Kebab” fast food'un yıldızı.", img: "doner" },
      { t: "Mercimek çorbası", d: "Lokantaların en garanti çorbası. Limon sıkılır, pul biber serpilir. Kışın gece yarısı da işkembe çorbası içilir.", img: "lentil_soup" },
    ],
    body: [
      "Türk mutfağı Orta Asya'nın et ve süt kültürünü, Anadolu'nun tahıllarını, Akdeniz'in zeytinyağını ve Osmanlı saray mutfağının inceliğini birleştirir. Yoğurt kelimesi bile Türkçedir ve dünya dillerine geçmiştir.",
      "Haritadaki yemeklere dokun. Hepsini tek bir yolculukta denemek zor; ama denemeye değer.",
    ],
    tip: "Ekmek kutsal sayılır: Yere düşürülen ekmek öpülüp yüksek bir yere konur, çöpe atılmaz. Bayatlayan ekmekten ekmek kadayıfı, köfte ya da tirit yapılır.",
  },
  {
    id: "ulasim", music: "km_rollin_at_5", part: "Bölüm 4 · Günlük Hayat", title: "Otobüs, dolmuş, vapur ve YHT",
    lead: "Türkiye'de neredeyse her yere toplu taşımayla gidebilirsin. Sadece hangisine bineceğini bilmen gerek.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    cards: [
      { t: "Şehirlerarası otobüs", d: "Her şehrin büyük bir “otogarı” var. Muavin bagajı yerleştirir, yolculuk boyunca su, çay, kahve ve kek dağıtır, ellere kolonya döker. Gece otobüsleri sabah varır.", img: "intercity_bus" },
      { t: "Dolmuş ve minibüs", d: "Belirli bir hatta giden, dolunca kalkan, istediğin yerde inebildiğin paylaşımlı araç. Parayı öne uzatırsın, öndekiler elden ele şoföre iletir; para üstü de aynı yoldan geri gelir.", img: "dolmus" },
      { t: "YHT", d: "Yüksek hızlı trenler Ankara'yı İstanbul, Konya, Eskişehir, Sivas ve Karaman'a bağlar. Ankara-İstanbul yaklaşık 4,5 saat.", img: "yht" },
      { t: "Vapur ve feribot", d: "İstanbul'da şehir hatları vapurları, Marmara'da deniz otobüsleri, Çanakkale'de ve adalara feribotlar. Vapurda çay ve simit klasik.", img: "istanbul_ferry" },
      { t: "Uçak", d: "Doğu'ya ve uzak şehirlere iç hat uçuşları ucuzdur. İstanbul'un iki havalimanı var: Avrupa yakasında İstanbul Havalimanı, Anadolu yakasında Sabiha Gökçen.", img: "istanbul_airport" },
      { t: "Araba", d: "Trafik sağdan akar. Otoyollarda HGS etiketiyle ödeme yapılır; nakit gişe yoktur. Kırsalda yola çıkan koyun ve ineklere dikkat.", img: null },
    ],
    body: [
      "Şehir içinde İstanbul, Ankara ve İzmir'in metroları, tramvayları ve banliyö trenleri var. Diğer şehirlerde belediye otobüsleri ve dolmuşlar yaygın. Taksi sarıdır ve taksimetre ile çalışır; mobil uygulamalarla da çağrılabilir.",
      "<b>Pratik bilgiler:</b> Saat dilimi tüm yıl boyunca UTC+3. Prizler Avrupa tipi (F tipi, 230 V). Acil durum numarası 112. Para birimi Türk lirası; büyük şehirlerde kredi kartı her yerde geçer ama köylerde, pazarda ve dolmuşta nakit lazım.",
    ],
    tip: "Otobüs biletini otogarda ya da internetten al. Bayram öncesi biletler haftalar önce tükenir. Türkiye'de kadın yolcunun yanına tanımadığı bir erkek oturtulmaz; bilet alırken cinsiyet sorulması bu yüzden.",
  },
  {
    id: "carsi-pazar", music: "km_hep_cats", part: "Bölüm 4 · Günlük Hayat", title: "Çarşı, pazar, pazarlık",
    lead: "Semt pazarında domatesin kilosunu, Kapalıçarşı'da halının fiyatını öğrenmenin bir yolu var.",
    camera: { center: [28.97, 41.011], zoom: 14.6, pitch: 50 },
    cards: [
      { t: "Semt pazarı", d: "Her mahallenin haftada bir kurulan pazarı var. Meyve-sebze tezgâhlarında satıcılar bağırarak satar: “Gel abla gel, bal gibi kavun!” Tadına bakabilirsin.", img: "turkish_market" },
      { t: "Bakkal ve büfe", d: "Mahalle bakkalı her şeyi bilir; eskiden “veresiye defteri”ne yazardı. Zincir marketler yaygınlaştı ama bakkal hâlâ yaşıyor.", img: null },
      { t: "Pazarlık", d: "Çarşıda, halıcıda, hediyelik eşyacıda pazarlık normaldir ve keyifle yapılır. Markette, eczanede, zincir mağazalarda ve fiyat etiketli yerlerde yapılmaz.", img: "grand_bazaar" },
      { t: "Bahşiş", d: "Restoranda hesabın %5-10'u kadar bırakmak yaygındır; zorunlu değildir. Taksicide yukarı yuvarlamak yeterli. Berberde ve otelde küçük bir bahşiş hoş karşılanır.", img: null },
    ],
    body: [
      "Esnaf dükkânına girince “Kolay gelsin” denir; ilk satıştan sonra satıcı parayı “siftah” diye öpüp alnına götürebilir. Bir dükkân alışveriş yaptıktan sonra müşteriyi komşu dükkâna yönlendirebilir: “Ben siftah yaptım, sen de yap” anlayışı.",
      "Kapalıçarşı'da bir halı ya da kilim alıyorsan acele etme: çay içilir, sohbet edilir, birkaç dükkân gezilir. Pazarlık bir oyun gibidir; nezaketle yapılır.",
    ],
  },
  {
    id: "misafirlik", music: "km_life_of_riley", part: "Bölüm 4 · Günlük Hayat", title: "Misafirlik, hitap ve görgü",
    lead: "Türkçede “Tanrı misafiri” diye bir söz var: Kapıya gelen, Tanrı'nın gönderdiği misafirdir.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    cards: [
      { t: "Ayakkabılar kapıda", d: "Eve girerken ayakkabı çıkarılır; ev sahibi misafir terliği uzatır. Halı ve temizlik meselesidir.", img: null },
      { t: "Abi, abla, hocam", d: "Tanımadığın birine de “abi”, “abla”, yaşlılara “amca”, “teyze” denir. “Hocam” öğretmenlerden yayılıp bir saygı hitabına dönüştü. Garsona “bakar mısın?” denir.", img: null },
      { t: "Hesap kavgası", d: "Restoranda hesabı kimin ödeyeceği için tatlı bir kavga çıkar. Davet eden öder; bir sonraki sefer sıra ötekindedir. “Hesabı bölüşmek” gençlerde yaygınlaşıyor.", img: null },
      { t: "Bayram ziyareti", d: "Bayramda büyüklerin eli öpülüp alna götürülür; çocuklar harçlık ya da şeker alır. Akraba ve komşu ziyaretleri gün boyu sürer.", img: null },
    ],
    body: [
      "Her ortam için kalıplaşmış bir söz vardır: Yemekten önce <b>“Afiyet olsun”</b>, yemekten sonra ev sahibine <b>“Elinize sağlık”</b>. İşte çalışana <b>“Kolay gelsin”</b>, hastaya <b>“Geçmiş olsun”</b>, yeni bir şey alana <b>“Güle güle kullan”</b>, banyodan ya da berberden çıkana <b>“Sıhhatler olsun”</b>, bir yakınını kaybedene <b>“Başınız sağ olsun”</b>.",
      "Bir eve davet edildiğinde eli boş gitmezsin: tatlı, çiçek ya da çikolata götürülür. Ev sahibi yemeği ısrarla ikram eder; bir kez “hayır” demek çoğu zaman yetmez.",
    ],
    widgets: [{ type: "flips", items: [
      { title: "Sokak kedileri", a: "Mahallenin kedileri herkesindir; kapının önüne su ve mama konur.", b: "Turistler İstanbul'da kedilerin kafede sandalyede uyumasına, camiye ve vapura girmesine şaşırır." },
      { title: "Ekmek", a: "Her öğün ekmekle yenir; ekmeksiz sofra eksik sayılır.", b: "Türkiye dünyada kişi başına en çok ekmek tüketen ülkelerden. Restoranda ekmek ücretsiz gelir ve biter bitmez tazelenir." },
      { title: "Kolonya", a: "Otobüste, bayramda, misafire kolonya ikram edilir.", b: "Yabancılar ellerine dökülen limon kolonyasının ne olduğunu ilk başta anlamaz; sonra eve götürmek için şişe alır." },
      { title: "Korna", a: "Korna selam, uyarı, “yeşil yandı” ve bazen sabırsızlık demektir.", b: "Trafik ilk bakışta kaotik görünür; ama sürücüler birbirini gözünden anlar." },
      { title: "Misafirperverlik", a: "Yol soran birine adresi tarif etmek yetmez, gerekirse oraya kadar götürülür.", b: "Turistler en çok bunu hatırlar: Tanımadıkları insanların çay ikram etmesi, yemeğe davet etmesi." },
      { title: "Nazar", a: "Mavi nazar boncuğu kapıya, arabaya, bebeğin yakasına takılır; “maşallah” denir.", b: "Yabancılar için en sevilen hediyelik eşya; birçoğu anlamını öğrenince daha da çok sever." },
    ] }],
    quiz: [
      { q: "Ev sahibine yemekten sonra ne denir?", o: ["Afiyet olsun", "Elinize sağlık", "Kolay gelsin"], a: 1, ex: "“Elinize sağlık.” Afiyet olsun yemekten önce ya da yiyen kişiye denir." },
      { q: "Çay bardağının üstüne kaşığı yatay koymak ne demektir?", o: ["Daha şeker", "Yeter, teşekkürler", "Hesap lütfen"], a: 1, ex: "Artık çay istemediğini gösterir." },
      { q: "Pazarlık nerede yapılmaz?", o: ["Kapalıçarşı'da", "Halıcıda", "Zincir markette"], a: 2, ex: "Etiketli fiyatlarda pazarlık yapılmaz." },
    ],
    stamp: { id: "gunluk", label: "Yerli gibi", e: "🫖" },
  },

  // ---------------- Bölüm 5 · Kültür ve Bayramlar ----------------
  {
    id: "spor", music: "km_hyperfun", part: "Bölüm 5 · Kültür ve Bayramlar", title: "Futbol tutkusu ve fazlası",
    lead: "Türkiye'de “Hangi takımlısın?” sorusu, “Nerelisin?” kadar önemlidir.",
    camera: { center: [29.0, 41.04], zoom: 10.6, pitch: 30 },
    critters: [
      { e: "⚽", ll: [28.99, 41.103], n: "Galatasaray", a: "bob", s: "fx:firework", d: "1905. Sarı-kırmızı. 2000'de UEFA Kupası ve Süper Kupa: Avrupa kupası kazanan ilk Türk takımı." },
      { e: "⚽", ll: [29.037, 40.988], n: "Fenerbahçe", a: "bob", s: "fx:firework", d: "1907. Sarı-lacivert. Kadıköy'deki Şükrü Saracoğlu Stadyumu." },
      { e: "⚽", ll: [28.994, 41.039], n: "Beşiktaş", a: "bob", s: "fx:firework", d: "1903. Siyah-beyaz. Boğaz kıyısındaki stadyumu ve Çarşı taraftar grubu." },
      { e: "⚽", ll: [39.72, 41.0], n: "Trabzonspor", a: "bob", s: "fx:firework", d: "1967. Bordo-mavi. Karadeniz'in gururu." },
    ],
    cards: [
      { t: "Derbiler", d: "Galatasaray-Fenerbahçe maçı Avrupa'nın en ateşli derbilerinden. Stattaki ses 130 desibeli aşabilir; maç günü şehrin trafiği değişir.", img: "istanbul_derby" },
      { t: "Milli takım", d: "2002 Dünya Kupası'nda üçüncü oldu; Hakan Şükür'ün Güney Kore'ye 11. saniyede attığı gol, Dünya Kupası tarihinin en hızlı golüdür. 2008 Avrupa Şampiyonası'nda yarı finale çıktı.", img: null },
      { t: "Filenin Sultanları", d: "Kadın voleybol milli takımı 2023'te hem Avrupa şampiyonu oldu hem Milletler Ligi'ni kazandı. Voleybol maçları milyonlar tarafından izlenir.", img: "volleyball_tr" },
      { t: "Kırkpınar", d: "Edirne'de her yaz yapılan yağlı güreşler, 1346'dan beri düzenlendiği kabul edilen ve hâlâ süren en eski spor organizasyonlarından. Kazanan “başpehlivan” olur.", img: "kirkpinar" },
    ],
    widgets: [{ type: "sports" }],
    body: ["Basketbolda Anadolu Efes ve Fenerbahçe EuroLeague şampiyonlukları kazandı. Türk okçuluğu, cirit ve güreş gibi geleneksel sporlar da hâlâ yaşatılıyor; olimpiyatlarda en çok madalya güreşten gelir."],
  },
  {
    id: "muzik", music: "m_sivastopol2", part: "Bölüm 5 · Kültür ve Bayramlar", title: "Türküden arabeske, Anadolu rocktan pop'a",
    lead: "Bir bağlama, bir ney ve bir davul-zurna: Türkiye'nin sesleri bölgeden bölgeye değişir.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    cards: [
      { t: "Türkü ve bağlama", d: "Halk müziğinin kalbi bağlama (saz). Âşık Veysel ve Neşet Ertaş gibi ozanlar köyden köye dolaştı. Her bölgenin türküsü farklıdır: Karadeniz'de kemençe, Ege'de zeybek, Doğu'da uzun hava.", img: "baglama" },
      { t: "Türk sanat müziği", d: "Osmanlı sarayının makam müziği: ud, kanun, tanbur, ney. Dede Efendi, Itri ve Tanburi Cemil Bey bu geleneğin ustaları. İstanbul şarkıları hâlâ meyhanelerde söylenir.", img: "ney" },
      { t: "Mehter", d: "Dünyanın en eski askerî bandolarından. Davul, zurna, zil ve kösle düşmanın moralini bozmak için çalardı. Mozart ve Beethoven'ın “Türk marşları” bu sesten esinlendi.", img: "mehter" },
      { t: "Arabesk", d: "1970'lerde şehre yeni gelenlerin hüznünü anlatan, Arap müziği etkisinde bir tarz. Orhan Gencebay, Müslüm Gürses ve Ferdi Tayfur'un şarkıları hâlâ çok sevilir.", img: null },
      { t: "Anadolu rock", d: "1960-70'lerde Barış Manço, Cem Karaca ve Erkin Koray türküleri elektro gitarla buluşturdu. Bugün dünyada kült bir türe dönüştü.", img: "baris_manco" },
      { t: "Türk pop", d: "Sezen Aksu'nun şarkıları bir kuşağın hafızası. Tarkan'ın 1997'deki “Şımarık” şarkısı dünya listelerine girdi.", img: null },
    ],
    body: [
      "Türk dizileri bugün dünyanın 150'den fazla ülkesinde izleniyor; Türkiye, ABD'den sonra dünyanın en büyük dizi ihracatçılarından biri. Yeşilçam'ın siyah beyaz filmleri ise televizyonda hâlâ yayınlanır.",
      "Bir düğüne denk gelirsen davul-zurna sesiyle halay çekilir: Herkes el ele ya da omuz omuza, başta mendil sallayan bir “halaybaşı” ile.",
    ],
  },
  {
    id: "takvim", music: "km_merry_go", part: "Bölüm 5 · Kültür ve Bayramlar", title: "Bir Türkiye yılı",
    lead: "İki takvim yan yana yaşar: Millî bayramlar her yıl aynı günde, dinî bayramlar ise ay takvimine göre her yıl yaklaşık 11 gün öne kayar.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    widgets: [{ type: "calendar" }],
    body: [
      "<b>Ramazan</b> ayında oruç tutanlar gün doğumundan gün batımına kadar yemez ve içmez. Gece yarısından sonra davulcular sokakları dolaşıp sahur için insanları uyandırır. Akşam ezanıyla birlikte iftar sofrası kurulur; fırınlarda Ramazan pidesi kuyruğu olur.",
      "Restoranlar ve kafeler Ramazan'da da açıktır; büyük şehirlerde gündüz yemek yemek sorun değildir, ama oruç tutanların yanında saygılı olmak güzel karşılanır.",
    ],
    tip: "Bayramlarda (özellikle Kurban Bayramı'nda) şehirlerarası yollar tıkanır, biletler tükenir ve devlet daireleri kapanır. Seyahatini bayram tarihlerine göre planla.",
  },
  {
    id: "gelenekler", music: "m_taksim_hicaz", part: "Bölüm 5 · Kültür ve Bayramlar", title: "Hamam, nazar ve düğün",
    lead: "Modern Türkiye'de eski gelenekler hâlâ hayatın bir parçası.",
    camera: { center: [28.97, 41.01], zoom: 13.2, pitch: 40 },
    spots: [
      { n: "Çemberlitaş Hamamı", lat: 41.0085, lng: 28.9715, heading: 0, range: 400, tilt: 60, "svPano": "fbQVITaYznWehgSymB-uPQ", "svLat": 41.008487, "svLng": 28.9715261 },
      { n: "Süleymaniye Hamamı", lat: 41.0158, lng: 28.9655, heading: 0, range: 400, tilt: 60, "svPano": "9PK5y5ygK1q_2vlNzHAn9g", "svLat": 41.0157811, "svLng": 28.9657542, "svHeading": 276 },
    ],
    cards: [
      { t: "Hamam", d: "Sıcak mermer göbek taşında terlersin, sonra tellak kese ile ölü deriyi alır ve köpükle masaj yapar. Osmanlı'da hamam bir sosyal buluşma yeriydi; gelin hamamı, kırk hamamı gibi gelenekler doğdu.", img: "hamam" },
      { t: "Nazar boncuğu", d: "Mavi cam göz, kötü bakışı (nazarı) üstüne çekip sahibini koruduğuna inanılan bir muska. İzmir yakınındaki Nazarköy'de hâlâ elle üfleniyor.", img: "nazar" },
      { t: "Kına gecesi ve düğün", d: "Düğünden önceki gece gelinin ellerine kına yakılır, hüzünlü türküler söylenir. Düğünde halay çekilir, takı töreninde gelin ve damada altın ve para takılır.", img: "henna_night" },
      { t: "Asker uğurlama", d: "Askere gidecek gençler davul-zurna, kornalar ve bayraklarla uğurlanır. Erkekler için askerlik zorunludur.", img: null },
    ],
    body: [
      "Bir bebek doğunca kırk gün evden çok çıkarılmaz; ziyarete gelenler altın getirir. Bir şeyi övdükten sonra nazar değmesin diye “maşallah” denir, tahtaya vurulur.",
      "Bazı gelenekler bölgeye göre değişir: Karadeniz'de düğünde horon, Ege'de zeybek, Doğu'da govend. Ama bir yerde mutlaka ortak: Düğün sofrasında pilav ve et olur.",
    ],
    quiz: [
      { q: "Avrupa kupası kazanan ilk Türk futbol takımı hangisi?", o: ["Fenerbahçe", "Galatasaray", "Beşiktaş"], a: 1, ex: "Galatasaray, 2000 UEFA Kupası." },
      { q: "Dinî bayramlar her yıl kaç gün öne kayar?", o: ["~11", "~30", "Kaymaz"], a: 0, ex: "Hicri takvim güneş yılından ~11 gün kısadır." },
      { q: "Nazar boncuğu ne için takılır?", o: ["Şans oyunlarında kazanmak için", "Kötü bakıştan korunmak için", "Süs için, anlamı yoktur"], a: 1, ex: "Nazara karşı." },
    ],
    stamp: { id: "kultur", label: "Kültür", e: "🧿" },
  },

  // ---------------- Final ----------------
  {
    id: "pasaport", music: null, part: "Final", title: "Pasaportun",
    lead: "Damgalarını topladın mı? Eksik kalanlar için bölüm sonlarındaki quizlere dönebilirsin.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    widgets: [{ type: "passport" }],
    body: ["Bir sonraki rehberde görüşmek üzere: Yukarıdaki sekmelerden başka bir ülkeye geçebilirsin."],
  },
  {
    id: "kaynaklar", music: null, part: "Final", title: "Kaynaklar ve görseller",
    lead: "Bu rehberdeki bilgiler; TÜİK, MGM, AFAD, UNESCO, Kültür ve Turizm Bakanlığı ve ansiklopedik kaynaklardan derlendi. Sayılar yuvarlanmıştır.",
    camera: { center: [35.2, 39], zoom: 4.9 },
    widgets: [{ type: "credits" }],
  },
);
