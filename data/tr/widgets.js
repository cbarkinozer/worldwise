// Türkiye widget verileri: iklim, iller, plaka oyunu, bayram takvimi, spor sezonları, flip kartlar.
window.WDATA = {
  // approximate monthly average high / low, °C (MGM 1991-2020 normals, rounded)
  climate: {
    'İstanbul': { hi: [9, 9, 12, 16, 21, 26, 28, 29, 25, 20, 15, 11], lo: [3, 3, 5, 8, 13, 18, 21, 21, 18, 14, 9, 5] },
    'Ankara': { hi: [4, 7, 12, 17, 22, 27, 31, 31, 26, 20, 12, 6], lo: [-4, -3, 0, 5, 9, 13, 16, 16, 12, 7, 1, -2] },
    'İzmir': { hi: [13, 14, 17, 21, 26, 31, 33, 33, 29, 24, 19, 14], lo: [6, 6, 8, 11, 15, 20, 22, 22, 19, 15, 10, 7] },
    'Antalya': { hi: [15, 16, 18, 21, 25, 30, 34, 34, 31, 27, 21, 16], lo: [6, 7, 9, 12, 16, 20, 23, 23, 20, 16, 11, 8] },
    'Kapadokya (Nevşehir)': { hi: [3, 5, 10, 16, 21, 26, 29, 29, 25, 19, 11, 5], lo: [-5, -4, -1, 4, 8, 12, 15, 15, 11, 6, 1, -3] },
    'Diyarbakır': { hi: [7, 10, 15, 21, 28, 35, 40, 39, 34, 26, 17, 10], lo: [-2, -1, 3, 8, 13, 19, 24, 23, 18, 11, 4, 0] },
    'Van': { hi: [1, 2, 7, 13, 19, 25, 29, 29, 25, 18, 10, 4], lo: [-8, -7, -2, 4, 8, 13, 17, 17, 12, 6, 0, -5] },
    'Erzurum': { hi: [-5, -3, 3, 11, 16, 22, 27, 27, 23, 15, 6, -2], lo: [-16, -15, -8, 0, 4, 8, 12, 12, 7, 2, -5, -12] },
    'Trabzon': { hi: [11, 11, 13, 16, 20, 24, 27, 28, 25, 21, 16, 13], lo: [4, 4, 6, 9, 14, 18, 21, 21, 18, 14, 9, 6] },
  },
  climateRef: 'İstanbul', climateDefault: 'Antalya', climateSource: 'MGM 1991-2020 normalleri',

  // key provinces: [geo name, label, nickname, plate, region, population (2024), text, center, zoom]
  statesTitle: 'Bir ile dokun',
  stateLabels: ['plaka', 'bölge', 'nüfus (2024)'],
  states: [
    ['İstanbul', 'İstanbul', 'Dersaadet, “Mutluluk Kapısı”', '34', 'Marmara', '~15,7 mn', 'Türkiye nüfusunun beşte biri burada yaşar. İki kıtaya yayılan, 1.600 yıl boyunca iki imparatorluğa başkentlik etmiş dünya şehri.', [28.98, 41.05], 7.6],
    ['Ankara', 'Ankara', 'Başkent', '06', 'İç Anadolu', '~5,9 mn', "13 Ekim 1923'ten beri başkent. Meclis, bakanlıklar, elçilikler ve Anıtkabir burada.", [32.85, 39.75], 6.6],
    ['İzmir', 'İzmir', 'Ege\'nin incisi', '35', 'Ege', '~4,5 mn', "Türkiye'nin en büyük üçüncü şehri ve Ege'nin limanı. Rahat, denize dönük ve sabah boyozuyla güne başlayan bir şehir.", [27.3, 38.45], 7],
    ['Bursa', 'Bursa', 'Yeşil Bursa', '16', 'Marmara', '~3,2 mn', "Osmanlı'nın ilk büyük başkenti. İpek, kaplıcalar, Uludağ ve İskender kebabın şehri; bugün otomotiv sanayisinin de merkezi.", [29.1, 40.0], 7],
    ['Antalya', 'Antalya', 'Turizmin başkenti', '07', 'Akdeniz', '~2,7 mn', "Toroslar ile Akdeniz arasında, yılda 15 milyonu aşkın yabancı ziyaretçiyi ağırlayan şehir. Antik kentler, plajlar ve narenciye.", [31.0, 36.9], 6.8],
    ['Konya', 'Konya', 'Mevlana şehri', '42', 'İç Anadolu', '~2,3 mn', "Yüzölçümü en büyük il. Selçukluların başkenti, Mevlana'nın şehri ve Türkiye'nin tahıl ambarı.", [32.5, 37.9], 6.2],
    ['Şanlıurfa', 'Şanlıurfa', 'Peygamberler şehri', '63', 'Güneydoğu Anadolu', '~2,2 mn', 'Göbeklitepe, Harran ve Balıklıgöl. Kurtuluş Savaşı direnişi için 1984\'te “Şanlı” unvanı verildi.', [38.8, 37.3], 6.8],
    ['Gaziantep', 'Gaziantep', 'Baklava ve fıstığın başkenti', '27', 'Güneydoğu Anadolu', '~2,2 mn', '1920-21\'deki direnişinden ötürü “Gazi” unvanı aldı. UNESCO gastronomi şehri, sanayisi de çok güçlü.', [37.4, 37.0], 7.2],
    ['Diyarbakır', 'Diyarbakır', 'Surların şehri', '21', 'Güneydoğu Anadolu', '~1,8 mn', 'Dicle kıyısındaki dev bazalt surlarıyla ünlü, binlerce yıllık bir şehir. Kürt kültürünün önemli merkezlerinden.', [40.2, 38.0], 7],
    ['Hatay', 'Hatay', 'Medeniyetler sofrası', '31', 'Akdeniz', '~1,5 mn', "1939'da Türkiye'ye katılan son il. Antakya'da camiler, kiliseler ve sinagog yan yana. 2023 depreminde en ağır yaralanan illerden.", [36.2, 36.4], 7.4],
    ['Kayseri', 'Kayseri', 'Mantının ve ticaretin şehri', '38', 'İç Anadolu', '~1,5 mn', 'Erciyes Dağı\'nın eteğinde. Pastırması, mantısı ve girişimci tüccarlarıyla ünlü.', [35.5, 38.7], 7],
    ['Trabzon', 'Trabzon', 'Karadeniz\'in incisi', '61', 'Karadeniz', '~0,8 mn', 'Sümela, Uzungöl ve hamsi. Kanuni Sultan Süleyman burada doğdu, Trabzonspor burada kuruldu.', [39.7, 40.85], 7.4],
    ['Erzurum', 'Erzurum', 'Dadaşlar diyarı', '25', 'Doğu Anadolu', '~0,75 mn', "Türkiye'nin en soğuk büyük şehirlerinden; kışın −30 °C görülür. Selçuklu eserleri, cağ kebabı ve Palandöken.", [41.3, 40.0], 6.8],
    ['Van', 'Van', 'Göller ve kediler', '65', 'Doğu Anadolu', '~1,1 mn', "Türkiye'nin en büyük gölünün kıyısında. Urartu kalesi, Akdamar Kilisesi, ünlü kahvaltısı ve iki ayrı renk gözlü kedileri.", [43.4, 38.6], 7],
    ['Muğla', 'Muğla', 'Mavi yolculuğun yurdu', '48', 'Ege', '~1,05 mn', 'Bodrum, Marmaris, Fethiye, Dalyan, Datça: Türkiye\'nin en uzun kıyı şeridine sahip il.', [28.4, 37.0], 7.2],
    ['Nevşehir', 'Nevşehir', 'Kapadokya', '50', 'İç Anadolu', '~0,3 mn', 'Peribacaları, yeraltı şehirleri ve sıcak hava balonları. Küçük bir il ama dünyanın her yerinden turist gelir.', [34.7, 38.65], 7.6],
    ['Rize', 'Rize', 'Çayın başkenti', '53', 'Karadeniz', '~0,35 mn', "Türkiye'nin çayı büyük ölçüde Rize yamaçlarından gelir. Kaçkarlar, yaylalar ve Ayder.", [40.9, 40.9], 7.8],
    ['Çanakkale', 'Çanakkale', 'Geçilmez', '17', 'Marmara', '~0,56 mn', 'Truva ve Gelibolu yarımadası. İki kıtaya yayılan il; 2022\'de açılan köprüsüyle de rekor sahibi.', [26.6, 40.1], 7.4],
  ],
  statePool: [['İstanbul', 'İstanbul'], ['Ankara', 'Ankara'], ['İzmir', 'İzmir'], ['Antalya', 'Antalya'], ['Konya', 'Konya'], ['Trabzon', 'Trabzon'],
    ['Erzurum', 'Erzurum'], ['Van', 'Van'], ['Gaziantep', 'Gaziantep'], ['Diyarbakır', 'Diyarbakır'], ['Muğla', 'Muğla (Bodrum)'], ['Nevşehir', 'Nevşehir (Kapadokya)'],
    ['Bursa', 'Bursa'], ['Hatay', 'Hatay'], ['Mardin', 'Mardin'], ['Rize', 'Rize'], ['Çanakkale', 'Çanakkale'], ['Eskişehir', 'Eskişehir'], ['Kars', 'Kars'], ['Sinop', 'Sinop']],
  gameTitle: 'İli bul', gamePrompt: 'Haritada şu ile tıkla:',

  // plate codes for the plate quiz (alphabetical order of 1960s Turkey + later provinces)
  plates: [['01', 'Adana'], ['06', 'Ankara'], ['07', 'Antalya'], ['09', 'Aydın'], ['16', 'Bursa'], ['17', 'Çanakkale'], ['21', 'Diyarbakır'], ['22', 'Edirne'], ['25', 'Erzurum'],
    ['26', 'Eskişehir'], ['27', 'Gaziantep'], ['31', 'Hatay'], ['33', 'Mersin'], ['34', 'İstanbul'], ['35', 'İzmir'], ['36', 'Kars'], ['38', 'Kayseri'], ['41', 'Kocaeli'],
    ['42', 'Konya'], ['47', 'Mardin'], ['48', 'Muğla'], ['50', 'Nevşehir'], ['53', 'Rize'], ['55', 'Samsun'], ['61', 'Trabzon'], ['63', 'Şanlıurfa'], ['65', 'Van'],
    ['68', 'Aksaray'], ['72', 'Batman'], ['77', 'Yalova'], ['81', 'Düzce']],

  calendar: {
    title: 'Türkiye\'de bir yıl', note: '🏛 = resmî tatil: okullar ve devlet daireleri kapalı. Dinî bayramlar her yıl yaklaşık 11 gün öne kayar (Hicri takvim).',
    on: 'resmî tatil', off: 'resmî tatil değil', first: 'Cumhuriyet Bayramı',
  },
  holidays: [
    { fed: 1, m: 'Ocak', d: '1 Ocak', n: 'Yılbaşı', img: null, t: 'Süslü “yılbaşı ağacı”, hindi ya da tavuk, milli piyango bileti ve aileyle ya da arkadaşlarla bir gece. Noel kutlanmaz ama Noel Baba figürü yılbaşının simgesidir. Asıl Noel Baba, yani Aziz Nikolaos, Antalya\'nın Demre ilçesinde piskoposluk yapmıştı.' },
    { m: 'Mart', d: '21 Mart', n: 'Nevruz', img: null, t: 'Baharın gelişi. Özellikle Doğu ve Güneydoğu\'da, Orta Asya kökenli topluluklarda ve Kürtler arasında ateş üzerinden atlanarak coşkuyla kutlanır.' },
    { fed: 1, m: 'Değişken', d: 'Ramazan sonu, 3,5 gün', n: 'Ramazan Bayramı', img: 'baklava', t: 'Bir ay süren oruçtan sonra gelir; halk arasında “Şeker Bayramı” da denir. Sabah bayram namazı, büyüklerin elini öpüp harçlık ya da şeker almak, akraba ziyaretleri ve tatlılar.' },
    { fed: 1, m: 'Nisan', d: '23 Nisan', n: 'Ulusal Egemenlik ve Çocuk Bayramı', img: 'tbmm', t: '1920\'de Ankara\'da Türkiye Büyük Millet Meclisi açıldı. Atatürk bu günü çocuklara armağan etti. Dünyadan çocuklar Türkiye\'ye gelip ailelerin yanında kalır.' },
    { fed: 1, m: 'Mayıs', d: '1 Mayıs', n: 'Emek ve Dayanışma Günü', img: null, t: 'İşçi bayramı. 2009\'dan beri yeniden resmî tatil. Büyük şehirlerde yürüyüşler ve mitingler yapılır.' },
    { m: 'Mayıs', d: '6 Mayıs', n: 'Hıdrellez', img: null, t: 'Hızır ile İlyas\'ın buluştuğu gün olarak bilinen bahar şenliği. Dilekler bir kâğıda yazılıp gül ağacına asılır, ateşten atlanır. Edirne\'de Romanların kutlaması çok ünlüdür.' },
    { fed: 1, m: 'Mayıs', d: '19 Mayıs', n: 'Atatürk\'ü Anma, Gençlik ve Spor Bayramı', img: 'samsun', t: 'Mustafa Kemal 19 Mayıs 1919\'da Samsun\'a çıktı ve Kurtuluş Savaşı başladı. Stadyumlarda gençlerin gösterileri yapılır.' },
    { fed: 1, m: 'Temmuz', d: '15 Temmuz', n: 'Demokrasi ve Milli Birlik Günü', img: null, t: '2016\'daki darbe girişiminde hayatını kaybedenler anılır. 2017\'den beri resmî tatil.' },
    { fed: 1, m: 'Değişken', d: 'Ramazan Bayramı\'ndan ~70 gün sonra, 4,5 gün', n: 'Kurban Bayramı', img: null, t: 'Yılın en uzun tatili. Kurban kesilir, eti komşulara ve ihtiyaç sahiplerine dağıtılır. Milyonlarca kişi memleketine gider, otobüs ve uçak biletleri haftalar önce tükenir.' },
    { fed: 1, m: 'Ağustos', d: '30 Ağustos', n: 'Zafer Bayramı', img: 'dumlupinar', t: '1922\'deki Büyük Taarruz\'un zaferle sonuçlanmasını kutlar. Askerî törenler yapılır.' },
    { fed: 1, m: 'Ekim', d: '29 Ekim', n: 'Cumhuriyet Bayramı', img: 'cumhuriyet', t: '1923\'te Cumhuriyet ilan edildi. Evler ve sokaklar bayraklarla donanır. Akşam fener alayları yapılır, havai fişekler atılır. 28 Ekim öğleden sonra da tatildir.' },
    { m: 'Kasım', d: '10 Kasım, 09.05', n: 'Atatürk\'ü anma', img: 'anitkabir', t: 'Atatürk 10 Kasım 1938\'de saat 09.05\'te öldü. Her yıl o saatte sirenler çalar, trafik durur ve bütün ülke iki dakika saygı duruşunda bulunur. Tatil değildir.' },
    { m: 'Kasım', d: '24 Kasım', n: 'Öğretmenler Günü', img: null, t: 'Öğrenciler öğretmenlerine çiçek ve hediye getirir. Atatürk\'ün 1928\'de Millet Mektepleri Başöğretmenliği\'ni kabul ettiği gün temel alındı.' },
  ],

  leagues: [
    ['⚽ Süper Lig', [8, 9, 10, 11, 12, 1, 2, 3, 4, 5], 'Futbol: ağustostan mayısa; ocakta kısa bir ara'],
    ['🏀 Basketbol Süper Ligi', [10, 11, 12, 1, 2, 3, 4, 5, 6], 'Haziranda final serisi; EuroLeague aynı dönemde'],
    ['🏐 Voleybol Sultanlar Ligi', [10, 11, 12, 1, 2, 3, 4], 'Kadın voleybolu: dünyanın en güçlü liglerinden'],
    ['🤼 Kırkpınar', [7], 'Edirne\'de yağlı güreş: her yaz bir hafta'],
    ['🏃 İstanbul Maratonu', [11], 'Kasım: koşucular Asya\'dan Avrupa\'ya köprüden geçer'],
  ],
  seasonNote: 'Ağustostan mayısa hafta sonları futbolsuz geçmez.',

  flips: { front: 'Türkiye\'de', frontFlag: '🇹🇷', back: 'Yabancı gözüyle', backFlag: '👀' },
  creditsAudio: "Kamu malı ve özgür lisanslı kayıtlar (Wikimedia Commons; Kevin MacLeod / incompetech.com, CC BY 4.0). Diğer ses efektleri tarayıcıda sentezlenir. Şehir yürüyüşü videoları YouTube'dan gömülüdür. İl sınırları: OpenStreetMap katkıcıları (ODbL), github.com/cihadturhan/tr-geojson.",
};
