import type { ImageSource } from 'expo-image';

export type Islem = 'satilik' | 'kiralik' | 'devren' | 'kat-karsiligi';
export type Tur = 'konut' | 'isyeri' | 'arsa';

export type Ilan = {
  id: string;
  slug: string;
  baslik: string;
  islem: Islem;
  tur: Tur;
  /** TL. Boşsa "Fiyat için arayın" yazılır. */
  fiyat: number | null;
  ilce: string;
  bolge: string;
  brut: number | null;
  net: number | null;
  oda: string | null;
  kat: string | null;
  binaYasi: number | null;
  /** Isıtma, balkon, asansör gibi ek bilgiler */
  ek?: [string, string][];
  /** İlan sitesindeki numara; aynı ilan iki kez aktarılmasın diye tutulur */
  ilanNo?: string | null;
  aciklama: string;
  /** Uygulamayla gelen görsel ya da yüklenen fotoğrafın adresi */
  fotolar: (string | number | ImageSource)[];
  /** Görsel gerçek yeri değil, fikir vermek için kullanılıyorsa */
  temsili?: boolean;
  /** EİDS doğrulaması yapılmış ilanın bağlantısı */
  dogrulama: string | null;
  /** EİDS bilgisi taşımayan ilanın sahibinden adresi */
  kaynak?: string;
  yayinda: boolean;
  oneCikan: boolean;
};

export const ISLEM: Record<Islem, string> = {
  satilik: 'Satılık',
  kiralik: 'Kiralık',
  devren: 'Devren',
  'kat-karsiligi': 'Kat karşılığı',
};
export const TUR: Record<Tur, string> = { konut: 'Konut', isyeri: 'İş yeri', arsa: 'Arsa' };

const bos = {
  islem: 'satilik', tur: 'konut', brut: null, net: null, oda: null, kat: null, binaYasi: null,
  dogrulama: null, yayinda: true, oneCikan: false,
} as const;

/** Emir Ekici'nin sahibinden.com'daki 36 ilanı, 30 Aralık 2026. Veritabanı bağlanınca oradaki kayıtlar kullanılır. */
export const ORNEKLER: Ilan[] = [
  {
    ...bos, id: 's1310754080', ilanNo: '1310754080', slug: 'yarimcahan-58-donum-tarla', baslik: 'Yarımcahan’da 58 dönüm tarla', fiyat: 28420000, tur: 'arsa',
    ilce: 'Battalgazi', bolge: 'Yarımcahan Mah.', brut: 58000,
    ek: [['İmar', 'Tarla'], ['Ada', '121'], ['Parsel', '2'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Yeni kuzey çevre yolunun yakınında, iki cepheden asfalt yola bakan düz ve kare biçimli tarla. Elektrik, su, telefon ve resmî yolu var; araçla parsele kadar gidiliyor. Eski Malatya yoluna 4 km, kuzey yoluna 5 km, şehir merkezine 18 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldweel-banker-safir-den-yarimcahan-da-58-donum-satilik-tarla-1310754080/detay',
    fotolar: [require('@/assets/ilan/1310754080-1.jpg'), require('@/assets/ilan/1310754080-2.jpg'), require('@/assets/ilan/1310754080-3.jpg'), require('@/assets/ilan/1310754080-4.jpg')],
  },
  {
    ...bos, id: 's1318931100', ilanNo: '1318931100', slug: 'yildiztepe-505-m2-villa-arsasi', baslik: 'Yıldıztepe’de villa imarlı 505 m² arsa', fiyat: 4500000, tur: 'arsa',
    ilce: 'Battalgazi', bolge: 'Yıldıztepe Mah.', brut: 505,
    ek: [['İmar', 'Villa'], ['Ada', '1266'], ['Parsel', '11'], ['Krediye uygun', 'Evet']],
    aciklama: 'Villalar bölgesinde, Malatya City AVM’ye 500 metre, çevre yoluna 220 metre mesafede villa imarlı arsa. Dikdörtgen ve eğimli; elektrik, su, doğal gaz, telefon ve resmî yolu var. Hemen bitişiğinde aynı büyüklükte bir arsa daha satılık, ikisi birlikte ya da ayrı ayrı alınabilir.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldweel-banker-dn-yildiztepe-de-villa-imarli-505m2-satilik-arsa-1318931100/detay',
    fotolar: [require('@/assets/ilan/1318931100-1.jpg'), require('@/assets/ilan/1318931100-2.jpg'), require('@/assets/ilan/1318931100-3.jpg'), require('@/assets/ilan/1318931100-4.jpg')],
  },
  {
    ...bos, id: 's1313172080', ilanNo: '1313172080', slug: 'konak-5775-m2-bahce', baslik: 'Konak’ta şehir manzaralı 5.775 m² bahçe', fiyat: 7000000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Konak, Horata Mah.', brut: 5775,
    ek: [['İmar', 'Bağ ve bahçe'], ['Parsel', '1862'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Horata üstü mevkiinde, kadastro yoluna 40 metre cepheli, hafif eğimli bahçe. Elektrik, telefon ve resmî yolu var; araçla parsele kadar gidiliyor. Horata mesire alanına 1 km, Konak merkeze 2 km, şehir merkezine 5 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-dn-konak-da-sehir-manzarali-5775m2-satilik-bahce-1313172080/detay',
    fotolar: [require('@/assets/ilan/1313172080-1.jpg'), require('@/assets/ilan/1313172080-2.jpg'), require('@/assets/ilan/1313172080-3.jpg'), require('@/assets/ilan/1313172080-4.jpg')],
  },
  {
    ...bos, id: 's1313709981', ilanNo: '1313709981', slug: 'hatunsuyu-luks-villa', baslik: 'Hatunsuyu’nda lüks villa', fiyat: 13500000,
    ilce: 'Battalgazi', bolge: 'Hatunsuyu, Kıraç Mah.', brut: 235, net: 220, oda: '4+1', oneCikan: true,
    ek: [['Açık alan', '1.000 m²'], ['Durum', 'Yapım aşamasında'], ['Kat sayısı', '2'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Yeni kuzey çevre yoluna 500 metre mesafede, 1.000 m² arsa payı üzerinde sıfır dubleks villa. Giriş katında salon, oturma odası, mutfak, kiler, vestiyer ve lavabo; üst katta yatak odası, iki çocuk odası, banyo, gömme dolap ve balkon var. Ön ve arka bahçesine meyve ağacı dikilebilir, çevresi taş duvar ve ferforjeyle kapalı.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-hatunsuyu-nda-satilik-luks-villa-1313709981/detay',
    fotolar: [require('@/assets/ilan/1313709981-1.jpg'), require('@/assets/ilan/1313709981-2.jpg'), require('@/assets/ilan/1313709981-3.jpg'), require('@/assets/ilan/1313709981-4.jpg')],
  },
  {
    ...bos, id: 's1347385538', ilanNo: '1347385538', slug: 'cosnuk-toki-3-1-kiralik-daire', baslik: 'Çöşnük TOKİ’de kiralık 3+1 daire', fiyat: 19500, islem: 'kiralik',
    ilce: 'Battalgazi', bolge: 'Çöşnük Mah.', brut: 115, net: 105, oda: '3+1', kat: '5 / 5',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Merkezi'], ['Banyo', '1'], ['Asansör', 'Var'], ['Otopark', 'Açık']],
    aciklama: 'Çöşnük TOKİ konutlarında 3+1 kiralık daire. Mutfak dolapları, kiler ve duşakabin var. Sitede çocuk parkı, yeşil alan, açık otopark, görüntülü diyafon ve elektrikli araç şarj istasyonu bulunuyor. Otobüs durağına, markete ve okula yakın.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-kiralik-coldwell-banker-den-cosnuk-toki-konutlari-nda-3-plus1-kiralik-daire-1347385538/detay',
    fotolar: [require('@/assets/ilan/1347385538-1.jpg'), require('@/assets/ilan/1347385538-2.jpg'), require('@/assets/ilan/1347385538-3.jpg'), require('@/assets/ilan/1347385538-4.jpg')],
  },
  {
    ...bos, id: 's1317743063', ilanNo: '1317743063', slug: 'boran-gol-manzarali-500-m2-arsa', baslik: 'Boran’da göl manzaralı 500 m² arsa', fiyat: 3250000, tur: 'arsa',
    ilce: 'Battalgazi', bolge: 'Boran Mah.', brut: 500,
    ek: [['İmar', 'Villa'], ['Ada', '168'], ['Parsel', '8'], ['Krediye uygun', 'Evet']],
    aciklama: 'Kırkgöz Sahil Parkı’nın karşısında, 20 metrelik asfalt yola cepheli villa imarlı arsa. Kare ve düz; elektrik, su ve resmî yolu var. Sahil parkına yürüme mesafesinde, şehir merkezine 15 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-gol-manzarali-500-m2-satilik-arsa-1317743063/detay',
    fotolar: [require('@/assets/ilan/1317743063-1.jpg'), require('@/assets/ilan/1317743063-2.jpg'), require('@/assets/ilan/1317743063-3.jpg'), require('@/assets/ilan/1317743063-4.jpg')],
  },
  {
    ...bos, id: 's1300794581', ilanNo: '1300794581', slug: 'turgut-temelli-iki-katli-dukkan', baslik: 'Turgut Temelli’de iki katlı dükkân', fiyat: 5200000, tur: 'isyeri',
    ilce: 'Yeşilyurt', bolge: 'Salköprü Mah.', brut: 80, oneCikan: true,
    ek: [['Bölüm', '3'], ['Bina yaşı', '5-10 arası'], ['Isıtma', 'Kombi'], ['Krediye uygun', 'Evet']],
    aciklama: 'Turgut Temelli Caddesi’nde, asma katıyla birlikte 80 m² kapalı alanı olan dükkân. Geniş ön cephesi, mutfağı, lavabosu ve baca çıkışı var; birçok iş koluna uygun.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-is-yeri-satilik-coldwell-banker-den-turgut-temelli-de-satilik-iki-katli-dukkan-1300794581/detay',
    fotolar: [require('@/assets/ilan/1300794581-1.jpg'), require('@/assets/ilan/1300794581-2.jpg'), require('@/assets/ilan/1300794581-3.jpg'), require('@/assets/ilan/1300794581-4.jpg')],
  },
  {
    ...bos, id: 's1352039122', ilanNo: '1352039122', slug: 'koyunoglu-133-m2-depolu-dukkan', baslik: 'Koyunoğlu’nda depolu dükkân, 133 m²', fiyat: 9000000, tur: 'isyeri',
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu, Çukurdere Mah.', brut: 133,
    ek: [['Durum', 'Sıfır'], ['Isıtma', 'Kombi'], ['Krediye uygun', 'Evet']],
    aciklama: 'Koyunoğlu’nda araç ve yaya trafiğinin yoğun olduğu bölgede sıfır dükkân. 77 m² düzayak, 56 m² bodrum depo. Alçı, boya ve ince işçiliği tamamlanıp kullanıma hazır teslim edilecek. Abdullah Gül Parkı’na komşu, Malatya Park AVM’ye yürüme mesafesinde.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-is-yeri-satilik-coldwell-banker-safir-den-koyunoglu-mah.de-satilik-depolu-isyeri-1352039122/detay',
    fotolar: [require('@/assets/ilan/1352039122-1.jpg'), require('@/assets/ilan/1352039122-2.jpg'), require('@/assets/ilan/1352039122-3.jpg'), require('@/assets/ilan/1352039122-4.jpg')],
  },
  {
    ...bos, id: 's1352041059', ilanNo: '1352041059', slug: 'koyunoglu-1-1-daireler', baslik: 'Koyunoğlu’nda 1+1 daireler', fiyat: 2750000,
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu, Çukurdere Mah.', brut: 55, net: 45, oda: '1+1', kat: 'Zemin / 4',
    ek: [['Durum', 'Yapım aşamasında'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Mutfak', 'Açık'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Hangül İnşaat’ın yerinde dönüşüm projesinde 1+1 daireler. Daireler içi eksiksiz tamamlanıp anahtar teslim verilecek. Farklı kat ve büyüklükte seçenekler var. Abdullah Gül Parkı’na komşu, Malatya Park AVM’ye yürüme mesafesinde.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-koyunoglu-mah-de-1-plus1-satilik-daireler-1352041059/detay',
    fotolar: [require('@/assets/ilan/1352041059-1.jpg'), require('@/assets/ilan/1352041059-2.jpg'), require('@/assets/ilan/1352041059-3.jpg'), require('@/assets/ilan/1352041059-4.jpg')],
  },
  {
    ...bos, id: 's1351944045', ilanNo: '1351944045', slug: 'koyunoglu-2-1-daireler', baslik: 'Koyunoğlu’nda 2+1 daireler', fiyat: 4000000,
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu, Çukurdere Mah.', brut: 85, net: 73, oda: '2+1', kat: '1 / 4',
    ek: [['Durum', 'Yapım aşamasında'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Mutfak', 'Açık'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Hangül İnşaat’ın yerinde dönüşüm projesinde 2+1 daireler. Daireler içi eksiksiz tamamlanıp anahtar teslim verilecek. Farklı kat ve büyüklükte seçenekler var. Abdullah Gül Parkı’na komşu, Malatya Park AVM’ye yürüme mesafesinde.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-koyunoglu-mah-de-2-plus1-satilik-daireler-1351944045/detay',
    fotolar: [require('@/assets/ilan/1351944045-1.jpg'), require('@/assets/ilan/1351944045-2.jpg'), require('@/assets/ilan/1351944045-3.jpg'), require('@/assets/ilan/1351944045-4.jpg')],
  },
  {
    ...bos, id: 's1351945349', ilanNo: '1351945349', slug: 'koyunoglu-188-m2-depolu-dukkan', baslik: 'Koyunoğlu’nda depolu dükkân, 188 m²', fiyat: 12000000, tur: 'isyeri',
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu, Çukurdere Mah.', brut: 188,
    ek: [['Durum', 'Sıfır'], ['Isıtma', 'Kombi'], ['Krediye uygun', 'Evet']],
    aciklama: 'Koyunoğlu’nda araç ve yaya trafiğinin yoğun olduğu bölgede sıfır dükkân. 108 m² düzayak, 80 m² bodrum depo. Alçı, boya ve ince işçiliği tamamlanıp kullanıma hazır teslim edilecek. Abdullah Gül Parkı’na komşu, Malatya Park AVM’ye yürüme mesafesinde.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-is-yeri-satilik-coldwell-banker-safir-den-koyunoglu-mah.de-satilik-depolu-isyeri-1351945349/detay',
    fotolar: [require('@/assets/ilan/1351945349-1.jpg'), require('@/assets/ilan/1351945349-2.jpg'), require('@/assets/ilan/1351945349-3.jpg'), require('@/assets/ilan/1351945349-4.jpg')],
  },
  {
    ...bos, id: 's1345954846', ilanNo: '1345954846', slug: 'kaynarca-toki-3-1-kiralik-daire', baslik: 'Kaynarca TOKİ’de kiralık 3+1 daire', fiyat: 15000, islem: 'kiralik',
    ilce: 'Yeşilyurt', bolge: 'Melekbaba Mah.', brut: 115, net: 105, oda: '3+1', kat: '5 / 5',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Merkezi, pay ölçerli'], ['Banyo', '1'], ['Asansör', 'Var'], ['Otopark', 'Açık']],
    aciklama: 'Melekbaba 30. Bölge TOKİ konutları 1. etapta 3+1 kiralık daire. Mutfak dolapları, kiler ve duşakabin var. Sitede çocuk parkı, yeşil alan, açık otopark, görüntülü diyafon ve elektrikli araç şarj istasyonu bulunuyor.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-kiralik-cb-safir-den-kaynarca-toki-konutlari-nda-kiralik-daire-1345954846/detay',
    fotolar: [require('@/assets/ilan/1345954846-1.jpg'), require('@/assets/ilan/1345954846-2.jpg'), require('@/assets/ilan/1345954846-3.jpg'), require('@/assets/ilan/1345954846-4.jpg')],
  },
  {
    ...bos, id: 's1356845196', ilanNo: '1356845196', slug: 'cosnuk-3-1-daire', baslik: 'Çöşnük’te 3+1 daire', fiyat: 2400000,
    ilce: 'Battalgazi', bolge: 'Çöşnük Mah.', brut: 130, net: 120, oda: '3+1', kat: 'Yüksek giriş / 3',
    ek: [['Bina yaşı', '11-15 arası'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Yok'], ['Otopark', 'Açık'], ['Krediye uygun', 'Hayır']],
    aciklama: 'Çöşnük’te boş, 3+1 daire. Vestiyer, mutfak dolapları, davlumbaz, duşakabin, yüklük ve gömme dolap var. Bahçesinde yeşil alan ve çardak bulunuyor. Malatya City AVM’ye, yürüyüş yoluna, markete ve okula yakın.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-cosnuk-de-3-plus1-satilik-daire-1356845196/detay',
    fotolar: [require('@/assets/ilan/1356845196-1.jpg'), require('@/assets/ilan/1356845196-2.jpg'), require('@/assets/ilan/1356845196-3.jpg'), require('@/assets/ilan/1356845196-4.jpg')],
  },
  {
    ...bos, id: 's1293597393', ilanNo: '1293597393', slug: 'sehir-merkezi-esyali-daire', baslik: 'Şehir merkezinde eşyalı 2+1 daire', fiyat: 2650000,
    ilce: 'Battalgazi', bolge: 'Cevherizade Mah.', brut: 144, net: 120, oda: '2+1', kat: 'Giriş / 4',
    ek: [['Eşya', 'Eşyalı'], ['Bina yaşı', '6-10 arası'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Yok'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Cevherizade’de eşyasıyla satılık 2+1 daire. Ankastre set, buzdolabı, bulaşık makinesi, televizyon, oturma grubu, yemek masası, iki çift kişilik yatak, halı ve perdeler dahil. Cam balkonu var. İstenirse kiraya da verilebilir.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-sehir-merkezi-nde-satilik-esyali-daire-1293597393/detay',
    fotolar: [require('@/assets/ilan/1293597393-1.jpg'), require('@/assets/ilan/1293597393-2.jpg'), require('@/assets/ilan/1293597393-3.jpg'), require('@/assets/ilan/1293597393-4.jpg')],
  },
  {
    ...bos, id: 's1322582895', ilanNo: '1322582895', slug: 'mullakasim-521-m2-villa-arsasi', baslik: 'Mullakasım’da villa imarlı 521 m² arsa', fiyat: 3750000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Mullakasım Mah.', brut: 521,
    ek: [['İmar', 'Villa'], ['Ada', '403'], ['Parsel', '8'], ['Krediye uygun', 'Evet']],
    aciklama: 'Villalar bölgesinde iki kata villa imarlı, kare ve düz arsa. Elektrik, su, telefon ve asfalt yolu var. Gündüzbey’e 2,5 km, şehir merkezine 3,5 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-mullakasim-da-521m2-satilik-arsa-1322582895/detay',
    fotolar: [require('@/assets/ilan/1322582895-1.jpg'), require('@/assets/ilan/1322582895-2.jpg'), require('@/assets/ilan/1322582895-3.jpg'), require('@/assets/ilan/1322582895-4.jpg')],
  },
  {
    ...bos, id: 's1237638081', ilanNo: '1237638081', slug: 'tecde-618-m2-villa-arsasi', baslik: 'Tecde’de şehir manzaralı 618 m² arsa', fiyat: 3150000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Tecde Mah.', brut: 618,
    ek: [['İmar', 'Villa'], ['Ada', '1446'], ['Parsel', '8'], ['Takas', 'Olur']],
    aciklama: 'Tecde villalar bölgesinde iki kata villa imarlı, kare ve hafif eğimli arsa. Doğal gaz, elektrik, kanalizasyon, su, telefon ve asfalt yolu var. Tecde ana caddeye 400 metre. Araç ve daire takasına açık.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-den-panoramik-sehir-manzarali-618m2-satilik-arsa-1237638081/detay',
    fotolar: [require('@/assets/ilan/1237638081-1.jpg'), require('@/assets/ilan/1237638081-2.jpg'), require('@/assets/ilan/1237638081-3.jpg'), require('@/assets/ilan/1237638081-4.jpg')],
  },
  {
    ...bos, id: 's1350913939', ilanNo: '1350913939', slug: 'zaviye-3-1-daire', baslik: 'Zaviye’de sıfır 3+1 daire', fiyat: 4750000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.', brut: 136, net: 100, oda: '3+1', kat: '4 / 4',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Zaviye’de oturuma hazır, sıfır 3+1 daire. Tasarım tavan, LED aydınlatma, vestiyer, geniş mutfak dolapları, gömme dolap ve duşakabin var. Bina güvenlik kamerasıyla izleniyor. Hastane, eczane, market ve okula yakın.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-zaviye-mah-de-3-plus1-satilik-daire-1350913939/detay',
    fotolar: [require('@/assets/ilan/1350913939-1.jpg'), require('@/assets/ilan/1350913939-2.jpg'), require('@/assets/ilan/1350913939-3.jpg'), require('@/assets/ilan/1350913939-4.jpg')],
  },
  {
    ...bos, id: 's1350739756', ilanNo: '1350739756', slug: 'hasanbey-komple-bina', baslik: 'Hasanbey’de satılık komple bina', fiyat: 29000000,
    ilce: 'Yeşilyurt', bolge: 'Hasanbey, Şeyh Bayram Mah.',
    ek: [['Daire sayısı', '11'], ['Kat sayısı', '3'], ['Durum', 'Yapım aşamasında'], ['Isıtma', 'Kombi'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Hasanbey’de yapımı süren, 11 daireli bina bütün olarak satılık. Her biri 45 m² net 10 adet 1+1 ve 65 m² net 1 adet 2+1 daireden oluşuyor. İlk görsel projenin çizimidir. Okul, hastane, eczane ve markete yakın.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-bina-satilik-coldwell-banker-safir-den-hasanbey-de-satilik-komple-bina-1350739756/detay',
    fotolar: [require('@/assets/ilan/1350739756-1.jpg'), require('@/assets/ilan/1350739756-2.jpg'), require('@/assets/ilan/1350739756-3.jpg'), require('@/assets/ilan/1350739756-4.jpg')],
  },
  {
    ...bos, id: 's1350754035', ilanNo: '1350754035', slug: 'gungor-caddesi-devren-pizza-salonu', baslik: 'Güngör Caddesi’nde devren pizza salonu', fiyat: 8500000, islem: 'devren', tur: 'isyeri',
    ilce: 'Yeşilyurt', bolge: 'Tecde Mah.', brut: 325,
    ek: [['Tür', 'Kafe, restoran'], ['Bina yaşı', '5-10 arası'], ['Isıtma', 'Kombi']],
    aciklama: 'Güngör Caddesi’nde kurulu düzeniyle devredilen pizza salonu. 300 m² kapalı alan, 25 m² pergola ve depo olarak kullanılan 100 m² asma kat. İçeride 120, dışarıda 10 kişilik oturma alanı var. Pizza fırını, soğutucular, içecek ve hamur makineleri, ruhsatlı baca ve kamera sistemi devre dahil. Kira süresi devam ediyor, 6 aylık kira ödenmiş.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-is-yeri-devren-kiralik-cb-safir-den-devren-kiralik-yuksek-ciroya-sahip-pizza-salonu-1350754035/detay',
    fotolar: [require('@/assets/ilan/1350754035-1.jpg'), require('@/assets/ilan/1350754035-2.jpg'), require('@/assets/ilan/1350754035-3.jpg'), require('@/assets/ilan/1350754035-4.jpg')],
  },
  {
    ...bos, id: 's1333857913', ilanNo: '1333857913', slug: 'cevatpasa-site-ici-luks-villa', baslik: 'Cevatpaşa’da site içinde lüks villa', fiyat: 10900000,
    ilce: 'Yeşilyurt', bolge: 'Cevatpaşa Mah.', brut: 170, net: 140, oda: '3+1', oneCikan: true,
    ek: [['Açık alan', '200 m²'], ['Durum', 'Yapım aşamasında'], ['Kat sayısı', '2'], ['Isıtma', 'Kombi'], ['Banyo', '2'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: '36 villalık sitede ikiz villa. Giriş katında salon, mutfak ve lavabo; üst katta ebeveyn banyolu yatak odası, iki çocuk odası ve her odanın balkonu var. 30 m² veranda, otomatik sulamalı 200 m² bahçe. Site taş duvarla çevrili, güvenlikli girişi ve kamera sistemi var. Araç takasına açık.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-cb-safir-den-cevatpasa-da-site-icerisi-nde-satilik-luks-villa-1333857913/detay',
    fotolar: [require('@/assets/ilan/1333857913-1.jpg'), require('@/assets/ilan/1333857913-2.jpg'), require('@/assets/ilan/1333857913-3.jpg'), require('@/assets/ilan/1333857913-4.jpg')],
  },
  {
    ...bos, id: 's1327107137', ilanNo: '1327107137', slug: 'colakoglu-500-m2-hobi-bahcesi', baslik: 'Battalgazi’de 500 m² hobi bahçesi', fiyat: 450000, tur: 'arsa',
    ilce: 'Battalgazi', bolge: 'Çolakoğlu Mah.', brut: 500,
    ek: [['İmar', 'Tarla'], ['Ada', '141'], ['Parsel', '1'], ['Tapu', 'Kooperatif hisseli'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Çolakoğlu mevkiinde, 40 dönümlük arazide ortalama 500 m² paylı hobi bahçesi. Düz ve yola cepheli; elektrik, su, telefon ve asfalt yolu var. Tapusu kooperatif hisseli. Şehir merkezine 19 km.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-battalgazi-de-satilik-hobi-bahcesi-1327107137/detay',
    fotolar: [require('@/assets/ilan/1327107137-1.jpg'), require('@/assets/ilan/1327107137-2.jpg'), require('@/assets/ilan/1327107137-3.jpg'), require('@/assets/ilan/1327107137-4.jpg')],
  },
  {
    ...bos, id: 's1321696161', ilanNo: '1321696161', slug: 'livadi-konutlari-daire', baslik: 'Livadi Konutları’nda 4+1 daire', fiyat: 4500000,
    ilce: 'Yeşilyurt', bolge: 'Karakavak Mah.', brut: 225, net: 200, oda: '4+1', kat: '7 / 10',
    ek: [['Bina yaşı', '11-15 arası'], ['Isıtma', 'Merkezi'], ['Banyo', '2'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Karakavak’ta Livadi Konutları’nda geniş 4+1 daire. Ankastre set, cam balkon, klima, kiler, gömme dolap ve ebeveyn banyosu var. Sitede 24 saat güvenlik, çift asansör, çocuk parkı ve basketbol sahası bulunuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-den-livadi-konutlari-nda-satilik-firsat-daire-1321696161/detay',
    fotolar: [require('@/assets/ilan/1321696161-1.jpg'), require('@/assets/ilan/1321696161-2.jpg'), require('@/assets/ilan/1321696161-3.jpg'), require('@/assets/ilan/1321696161-4.jpg')],
  },
  {
    ...bos, id: 's1344852506', ilanNo: '1344852506', slug: 'zaviye-2-1-daireler', baslik: 'Zaviye’de 2+1 daireler', fiyat: 3250000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.', brut: 110, net: 90, oda: '2+1', kat: 'Yüksek giriş / 3',
    ek: [['Durum', 'Yapım aşamasında'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Hayır']],
    aciklama: 'Zaviye’de inşaatı başlayan yerinde dönüşüm projesinde 2+1 daireler. Daireler içi eksiksiz tamamlanıp anahtar teslim verilecek. Kat seçeneği var. Çarşı merkezine yürüme mesafesinde.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-zaviye-mah-de-2-plus1-satilik-daireler-1344852506/detay',
    fotolar: [require('@/assets/ilan/1344852506-1.jpg'), require('@/assets/ilan/1344852506-2.jpg'), require('@/assets/ilan/1344852506-3.jpg'), require('@/assets/ilan/1344852506-4.jpg')],
  },
  {
    ...bos, id: 's1350757771', ilanNo: '1350757771', slug: 'gozde-vizyon-evleri-daire', baslik: 'Gözde Vizyon Evleri’nde 4+1 daire', fiyat: 5100000,
    ilce: 'Yeşilyurt', bolge: 'Çilesiz Mah.', brut: 185, net: 170, oda: '4+1', kat: '3 / 11', oneCikan: true,
    ek: [['Bina yaşı', '6-10 arası'], ['Isıtma', 'Merkezi, pay ölçerli'], ['Banyo', '2'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık ve kapalı'], ['Krediye uygun', 'Evet']],
    aciklama: 'Fahri Kayahan bölgesinde, Gözde Vizyon Evleri’nde 4+1 daire. Ankastre set, vestiyer, gömme dolap, çamaşır odası ve ebeveyn banyosu var. Sitede açık ve kapalı havuz, sauna, hamam, spor salonu, futbol ve basketbol sahası ile 24 saat güvenlik bulunuyor. Dairede kiracı oturuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-gozde-vizyon-evleri-nde-satilik-daire-1350757771/detay',
    fotolar: [require('@/assets/ilan/1350757771-1.jpg'), require('@/assets/ilan/1350757771-2.jpg'), require('@/assets/ilan/1350757771-3.jpg'), require('@/assets/ilan/1350757771-4.jpg')],
  },
  {
    ...bos, id: 's1344329923', ilanNo: '1344329923', slug: 'firat-mahallesi-3-1-daire', baslik: 'Fırat Mahallesi’nde 3+1 daire', fiyat: 3400000,
    ilce: 'Battalgazi', bolge: 'Fırat Mah.', brut: 160, net: 140, oda: '3+1', kat: 'Yüksek giriş / 4',
    ek: [['Bina yaşı', '16-20 arası'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Yok'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Çamlıdağ Evleri’nde 3+1 daire. Vestiyer, mutfak dolapları, ankastre set ve jakuzi var. Sitede kamera sistemi ve açık otopark bulunuyor. Malatya City AVM’ye, yürüyüş yoluna, markete ve okula yakın. Dairede kiracı oturuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-firat-mahallesi-nde-3-plus1-satilik-daire-1344329923/detay',
    fotolar: [require('@/assets/ilan/1344329923-1.jpg'), require('@/assets/ilan/1344329923-2.jpg'), require('@/assets/ilan/1344329923-3.jpg'), require('@/assets/ilan/1344329923-4.jpg')],
  },
  {
    ...bos, id: 's1344249417', ilanNo: '1344249417', slug: 'mahmutlu-gol-manzarali-tarla', baslik: 'Mahmutlu’da göl manzaralı 23.554 m² tarla', fiyat: 17000000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Mahmutlu Mah.', brut: 23554,
    ek: [['İmar', 'Tarla'], ['Ada', '126'], ['Parsel', '7'], ['Krediye uygun', 'Evet']],
    aciklama: 'Göl ve doğa manzaralı, iki cepheden yola bakan köşe parsel. İçinde kayısı ve erik ağaçları, kullanılabilir bir ev, islim damı ve ahır var; kuyu suyuyla fıskiyeli sulama kurulu. Elektrik, su, telefon ve resmî yolu var. Karakaya Barajı’na 4 km, şehir merkezine 15 dakika.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-gol-manzarali-satilik-tarla-1344249417/detay',
    fotolar: [require('@/assets/ilan/1344249417-1.jpg'), require('@/assets/ilan/1344249417-2.jpg'), require('@/assets/ilan/1344249417-3.jpg'), require('@/assets/ilan/1344249417-4.jpg')],
  },
  {
    ...bos, id: 's1344337979', ilanNo: '1344337979', slug: 'tecde-4-5-1-luks-daire', baslik: 'Tecde’de full yapılı 4,5+1 lüks daire', fiyat: 5450000,
    ilce: 'Yeşilyurt', bolge: 'Tecde Mah.', brut: 225, net: 200, oda: '4,5+1', kat: '1 / 8', oneCikan: true,
    ek: [['Bina yaşı', '5'], ['Isıtma', 'Merkezi, pay ölçerli'], ['Banyo', '2'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Trend Platin Konutları’nda full yapılı 4,5+1 daire. Özel tasarım mutfak dolapları, ankastre set, ebeveyn banyosu, giyinme dolapları, cam balkon ve LED aydınlatmalı tasarım tavan var. Sitede çocuk parkı, basketbol sahası ve kamelyalar bulunuyor. Tecde ana caddeye 200 metre. Dairede kiracı oturuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-cb-safir-den-tecde-de-satilik-full-yapili-4,5-plus1-luks-daire-1344337979/detay',
    fotolar: [require('@/assets/ilan/1344337979-1.jpg'), require('@/assets/ilan/1344337979-2.jpg'), require('@/assets/ilan/1344337979-3.jpg'), require('@/assets/ilan/1344337979-4.jpg')],
  },
  {
    ...bos, id: 's1349951849', ilanNo: '1349951849', slug: 'bahcebasi-toki-3-1-daire', baslik: 'Bahçebaşı TOKİ’de 3+1 daire', fiyat: 3500000,
    ilce: 'Battalgazi', bolge: 'Orduzu Mah.', brut: 115, net: 105, oda: '3+1', kat: 'Yüksek giriş / 5',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Merkezi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Bahçebaşı TOKİ konutlarında 3+1 daire. Vestiyer, geniş mutfak dolapları, cam balkon, kiler ve duşakabin var. Sitede çocuk parkı, yeşil alan, açık otopark, görüntülü diyafon ve elektrikli araç şarj istasyonu bulunuyor.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-cb-safir-den-bahcebasi-toki-konutlari-nda-3-plus1-satilik-daire-1349951849/detay',
    fotolar: [require('@/assets/ilan/1349951849-1.jpg'), require('@/assets/ilan/1349951849-2.jpg'), require('@/assets/ilan/1349951849-3.jpg'), require('@/assets/ilan/1349951849-4.jpg')],
  },
  {
    ...bos, id: 's1327589103', ilanNo: '1327589103', slug: 'bostanbasi-toki-3-1-kiralik-daire', baslik: 'Bostanbaşı TOKİ’de kiralık 3+1 daire', fiyat: 22000, islem: 'kiralik',
    ilce: 'Yeşilyurt', bolge: 'Bostanbaşı Mah.', brut: 130, net: 105, oda: '3+1', kat: '4 / 5',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Merkezi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık']],
    aciklama: 'Bostanbaşı TOKİ’de 3+1 kiralık daire. Mutfak dolapları, duşakabin ve kiler var. Sitede kamelyalar, yeşil alan, çocuk parkı, açık otopark ve kamera sistemi bulunuyor.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-kiralik-coldwell-banker-safir-den-bostanbasi-toki-de-3-plus1-kiralik-daire-1327589103/detay',
    fotolar: [require('@/assets/ilan/1327589103-1.jpg'), require('@/assets/ilan/1327589103-2.jpg'), require('@/assets/ilan/1327589103-3.jpg'), require('@/assets/ilan/1327589103-4.jpg')],
  },
  {
    ...bos, id: 's1355814957', ilanNo: '1355814957', slug: 'bostanbasi-toki-3-1-daire', baslik: 'Bostanbaşı TOKİ’de 3+1 daire', fiyat: 4500000,
    ilce: 'Yeşilyurt', bolge: 'Bostanbaşı Mah.', brut: 130, net: 105, oda: '3+1', kat: '4 / 5',
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Merkezi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Bostanbaşı TOKİ’de TOKİ borcu ödenmiş 3+1 daire. Mutfak dolapları, duşakabin ve kiler var. Sitede kamelyalar, yeşil alan, çocuk parkı, açık otopark ve kamera sistemi bulunuyor.',
    kaynak: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-bostanbasi-toki-de-3-plus1-satilik-daire-1355814957/detay',
    fotolar: [require('@/assets/ilan/1355814957-1.jpg'), require('@/assets/ilan/1355814957-2.jpg'), require('@/assets/ilan/1355814957-3.jpg'), require('@/assets/ilan/1355814957-4.jpg')],
  },
  {
    ...bos, id: 's1298428532', ilanNo: '1298428532', slug: 'ugrak-32658-m2-kayisi-bahcesi', baslik: 'Uğrak’ta 32.658 m² kayısı bahçesi', fiyat: 24750000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Dilek Mah.', brut: 32658,
    ek: [['İmar', 'Bağ ve bahçe'], ['Ada', '357'], ['Parsel', '3'], ['Krediye uygun', 'Evet'], ['Takas', 'Olur']],
    aciklama: 'Uğrak Büyük Yazı mevkiinde, göl manzaralı, yola 320 metre cepheli düz bahçe. İçinde 400 genç kayısı ağacı var, sulaması DSİ kanalından yapılıyor. Elektrik, su ve resmî yolu var. Malatya-Sivas yoluna 2 km, şehir merkezine 20 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-ugrak-da-32.658-m2-satilik-bahce-1298428532/detay',
    fotolar: [require('@/assets/ilan/1298428532-1.jpg'), require('@/assets/ilan/1298428532-2.jpg'), require('@/assets/ilan/1298428532-3.jpg'), require('@/assets/ilan/1298428532-4.jpg')],
  },
  {
    ...bos, id: 's1332516050', ilanNo: '1332516050', slug: 'zaviye-dubleks-daire', baslik: 'Zaviye’de 5+1 dubleks daire', fiyat: 5000000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.', brut: 360, net: 300, oda: '5+1', kat: '3 / 3',
    ek: [['Bina yaşı', '16-20 arası'], ['Isıtma', 'Kombi'], ['Banyo', '2'], ['Balkon', 'Var'], ['Asansör', 'Yok'], ['Otopark', 'Açık'], ['Krediye uygun', 'Evet']],
    aciklama: 'Zaviye’de geniş 5+1 dubleks. Giriş katı salon, oturma odası, yatak odası, mutfak ve balkonlarla 3+1 düzeninde; üst katta çift cepheli teras, küçük mutfak, iki yatak odası ve banyo var. Ankastre set, giyinme odası ve ebeveyn banyosu bulunuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-satilik-coldwell-banker-safir-den-zaviye-mah-de-satilik-dubleks-daire-1332516050/detay',
    fotolar: [require('@/assets/ilan/1332516050-1.jpg'), require('@/assets/ilan/1332516050-2.jpg'), require('@/assets/ilan/1332516050-3.jpg'), require('@/assets/ilan/1332516050-4.jpg')],
  },
  {
    ...bos, id: 's1274282029', ilanNo: '1274282029', slug: 'bindal-264-m2-tarla', baslik: 'Bindal’da 264 m² tarla', fiyat: 1000000, tur: 'arsa',
    ilce: 'Yeşilyurt', bolge: 'Bindal Mah.', brut: 264,
    ek: [['İmar', 'Tarla'], ['Parsel', '227']],
    aciklama: 'Bindal köyünün içinde, kare ve düz tarla. Elektrik, su ve resmî yolu var; araçla parsele kadar gidiliyor. Şehir merkezine 17 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-bindal-da-264-m2-satilik-tarla-1274282029/detay',
    fotolar: [require('@/assets/ilan/1274282029-1.jpg'), require('@/assets/ilan/1274282029-2.jpg'), require('@/assets/ilan/1274282029-3.jpg'), require('@/assets/ilan/1274282029-4.jpg')],
  },
  {
    ...bos, id: 's1308940552', ilanNo: '1308940552', slug: 'firinci-20851-m2-tarla', baslik: 'Fırıncı’da 20.851 m² tarla', fiyat: 27000000, tur: 'arsa',
    ilce: 'Battalgazi', bolge: 'Fırıncı Mah.', brut: 20851,
    ek: [['İmar', 'Tarla'], ['Ada', '150'], ['Parsel', '5'], ['Krediye uygun', 'Evet']],
    aciklama: 'Malatya-Elazığ yolu üzerinde, yola 85 metre cepheli, düz ve dikdörtgen tarla. İki tapudan oluşuyor. Elektrik, su ve resmî yolu var. İnönü Üniversitesi’ne 3 km, şehir merkezine 10 km.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-arsa-satilik-coldwell-banker-safir-den-firinci-koyu-nde-satilik-tarla-1308940552/detay',
    fotolar: [require('@/assets/ilan/1308940552-1.jpg'), require('@/assets/ilan/1308940552-2.jpg'), require('@/assets/ilan/1308940552-3.jpg'), require('@/assets/ilan/1308940552-4.jpg')],
  },
  {
    ...bos, id: 's1343603506', ilanNo: '1343603506', slug: 'cosnuk-3-1-kiralik-daire', baslik: 'Çöşnük’te kiralık 3+1 daire', fiyat: 21000, islem: 'kiralik',
    ilce: 'Battalgazi', bolge: 'Çöşnük Mah.', brut: 130, net: 120, oda: '3+1', kat: 'Yüksek giriş / 3',
    ek: [['Bina yaşı', '11-15 arası'], ['Isıtma', 'Kombi'], ['Banyo', '1'], ['Balkon', 'Var'], ['Asansör', 'Yok'], ['Otopark', 'Açık']],
    aciklama: 'Çöşnük’te boş, 3+1 kiralık daire. Vestiyer, mutfak dolapları, davlumbaz, duşakabin, yüklük ve gömme dolap var. Bahçesinde yeşil alan ve çardak bulunuyor. Malatya City AVM’ye, markete ve okula yakın.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-kiralik-coldwell-banker-safir-den-cosnuk-de-3-plus1-kiralik-daire-1343603506/detay',
    fotolar: [require('@/assets/ilan/1343603506-1.jpg'), require('@/assets/ilan/1343603506-2.jpg'), require('@/assets/ilan/1343603506-3.jpg'), require('@/assets/ilan/1343603506-4.jpg')],
  },
  {
    ...bos, id: 's1343582227', ilanNo: '1343582227', slug: 'ardenya-konutlari-4-1-kiralik-daire', baslik: 'Ardenya Konutları’nda kiralık 4+1 daire', fiyat: 20000, islem: 'kiralik',
    ilce: 'Yeşilyurt', bolge: 'Bostanbaşı Mah.', brut: 221, net: 178, oda: '4+1', kat: '2 / 10', oneCikan: true,
    ek: [['Durum', 'Sıfır, oturuma hazır'], ['Isıtma', 'Kombi'], ['Banyo', '2'], ['Balkon', 'Var'], ['Asansör', 'Var'], ['Otopark', 'Açık ve kapalı']],
    aciklama: 'Bostanbaşı’nda Ardenya Konutları’nda sıfır 4+1 kiralık daire. Tasarım tavan, LED aydınlatma, geniş mutfak dolapları, giyinme odası ve ebeveyn banyosu var. Sitede güvenlik ve kamera sistemi, çocuk parkı ve kamelyalar bulunuyor.',
    dogrulama: 'https://www.sahibinden.com/ilan/emlak-konut-kiralik-coldwell-banker-safir-dn-ardenya-konutlari-nda-4-plus1-kiralik-daire-1343582227/detay',
    fotolar: [require('@/assets/ilan/1343582227-1.jpg'), require('@/assets/ilan/1343582227-2.jpg'), require('@/assets/ilan/1343582227-3.jpg'), require('@/assets/ilan/1343582227-4.jpg')],
  },
];

/** Yalnızca içinde ilan bulunan işlemler süzgeçte görünür */
export const varOlanIslemler = (l: Ilan[]) =>
  (Object.entries(ISLEM) as [Islem, string][]).filter(([k]) => l.some((i) => i.yayinda && i.islem === k));

export const sayi = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const tl = (n: number) => `${sayi(n)} TL`;
export const fiyatYaz = (i: Ilan) => (i.fiyat ? tl(i.fiyat) + (i.islem === 'kiralik' ? ' / ay' : '') : 'Fiyat için arayın');
export const rakam = (s: string) => Number(s.replace(/\D/g, '')) || 0;
/** "3,05" ve "3.05" yazımını kabul eder */
export const ondalik = (s: string) => Number(s.replace(',', '.').replace(/[^\d.]/g, '')) || 0;

export const sade = (s: string) =>
  s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => 'cgiosuaiu'['çğıöşüâîû'.indexOf(c)]);
export const slugYap = (s: string) => sade(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** "Isıtma: Kombi" biçimindeki satırları çevirir; iki noktası olmayan satırı atlar */
export const ekOku = (s: string) =>
  s.split('\n').flatMap((x): [string, string][] => {
    const n = x.indexOf(':');
    const a = x.slice(0, n).trim(), d = x.slice(n + 1).trim();
    return n > 0 && a && d ? [[a, d]] : [];
  });

export function ozellikler(i: Ilan): [string, string][] {
  const o: [string, string | null][] = [
    ['Oda', i.oda],
    [i.tur === 'konut' ? 'Brüt' : 'Alan', i.brut ? `${sayi(i.brut)} m²` : null],
    ['Net', i.net ? `${sayi(i.net)} m²` : null],
    ['Kat', i.kat],
    ['Bina yaşı', i.binaYasi === null ? null : String(i.binaYasi)],
  ];
  return [...o.filter((x): x is [string, string] => !!x[1]), ...(i.ek ?? [])];
}
