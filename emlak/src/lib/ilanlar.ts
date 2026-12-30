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

/** Emir Ekici'nin sahibinden.com mağaza listesinden, 30 Aralık 2026. Veritabanı bağlanınca oradaki kayıtlar kullanılır. */
export const ORNEKLER: Ilan[] = [
  {
    ...bos, id: 's1', slug: 'hatunsuyu-luks-villa', baslik: 'Hatunsuyu’nda lüks villa', fiyat: 13500000,
    ilce: 'Battalgazi', bolge: 'Hatunsuyu', oneCikan: true,
    aciklama: 'Hatunsuyu’nda satılık lüks villa.',
    fotolar: [require('@/assets/ilan/hatunsuyu-villa.jpg')],
  },
  {
    ...bos, id: 's2', slug: 'koyunoglu-1-1-daireler', baslik: 'Koyunoğlu Mahallesi’nde 1+1 daireler', fiyat: 2750000,
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu Mah.', oda: '1+1',
    aciklama: 'Koyunoğlu Mahallesi’nde satılık 1+1 daireler. Mahallede 2+1 ilanımız da var.',
    fotolar: [require('@/assets/ilan/koyunoglu-1-1.jpg')],
  },
  {
    ...bos, id: 's3', slug: 'koyunoglu-2-1-daireler', baslik: 'Koyunoğlu Mahallesi’nde 2+1 daireler', fiyat: 4000000,
    ilce: 'Yeşilyurt', bolge: 'Koyunoğlu Mah.', oda: '2+1',
    aciklama: 'Koyunoğlu Mahallesi’nde satılık 2+1 daireler. Mahallede 1+1 ilanımız da var.',
    fotolar: [require('@/assets/ilan/koyunoglu-2-1.jpg')],
  },
  {
    ...bos, id: 's4', slug: 'cosnuk-3-1-daire', baslik: 'Çöşnük’te 3+1 daire', fiyat: 2400000,
    ilce: 'Battalgazi', bolge: 'Çöşnük', oda: '3+1',
    aciklama: 'Çöşnük’te satılık 3+1 daire.',
    fotolar: [require('@/assets/ilan/cosnuk-3-1.jpg')],
  },
  {
    ...bos, id: 's5', slug: 'sehir-merkezi-esyali-daire', baslik: 'Şehir merkezinde eşyalı daire', fiyat: 2650000,
    ilce: 'Battalgazi', bolge: 'Şehir merkezi',
    aciklama: 'Şehir merkezinde, eşyasıyla birlikte satılık daire.',
    fotolar: [require('@/assets/ilan/merkez-esyali.jpg')],
  },
  {
    ...bos, id: 's6', slug: 'zaviye-3-1-daire', baslik: 'Zaviye Mahallesi’nde 3+1 daire', fiyat: 4750000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.', oda: '3+1',
    aciklama: 'Zaviye Mahallesi’nde satılık 3+1 daire.',
    fotolar: [require('@/assets/ilan/zaviye-3-1.jpg')],
  },
  {
    ...bos, id: 's7', slug: 'cevatpasa-site-ici-luks-villa', baslik: 'Cevatpaşa’da site içinde lüks villa', fiyat: 10900000,
    ilce: 'Yeşilyurt', bolge: 'Cevatpaşa', oneCikan: true,
    aciklama: 'Cevatpaşa’da, site içinde satılık lüks villa.',
    fotolar: [require('@/assets/ilan/cevatpasa-villa.jpg')],
  },
  {
    ...bos, id: 's8', slug: 'livadi-konutlari-daire', baslik: 'Livadi Konutları’nda satılık daire', fiyat: 4500000,
    ilce: 'Yeşilyurt', bolge: 'Livadi Konutları',
    aciklama: 'Livadi Konutları’nda satılık daire.',
    fotolar: [require('@/assets/ilan/livadi.jpg')],
  },
  {
    ...bos, id: 's9', slug: 'zaviye-2-1-daireler', baslik: 'Zaviye Mahallesi’nde 2+1 daireler', fiyat: 3250000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.', oda: '2+1',
    aciklama: 'Zaviye Mahallesi’nde satılık 2+1 daireler.',
    fotolar: [require('@/assets/ilan/zaviye-2-1.jpg')],
  },
  {
    ...bos, id: 's10', slug: 'gozde-vizyon-evleri-daire', baslik: 'Gözde Vizyon Evleri’nde satılık daire', fiyat: 5100000,
    ilce: 'Yeşilyurt', bolge: 'Gözde Vizyon Evleri',
    aciklama: 'Gözde Vizyon Evleri’nde satılık daire.',
    fotolar: [require('@/assets/ilan/gozde-vizyon.jpg')],
  },
  {
    ...bos, id: 's11', slug: 'firat-mahallesi-3-1-daire', baslik: 'Fırat Mahallesi’nde 3+1 daire', fiyat: 3400000,
    ilce: 'Battalgazi', bolge: 'Fırat Mah.', oda: '3+1',
    aciklama: 'Fırat Mahallesi’nde satılık 3+1 daire.',
    fotolar: [require('@/assets/ilan/firat-3-1.jpg')],
  },
  {
    ...bos, id: 's12', slug: 'tecde-4-5-1-luks-daire', baslik: 'Tecde’de full yapılı 4,5+1 lüks daire', fiyat: 5450000,
    ilce: 'Yeşilyurt', bolge: 'Tecde', oda: '4,5+1', oneCikan: true,
    aciklama: 'Tecde’de satılık, full yapılı 4,5+1 lüks daire.',
    fotolar: [require('@/assets/ilan/tecde-4-5-1.jpg')],
  },
  {
    ...bos, id: 's13', slug: 'bahcebasi-toki-3-1-daire', baslik: 'Bahçebaşı TOKİ Konutları’nda 3+1 daire', fiyat: 3500000,
    ilce: 'Battalgazi', bolge: 'Bahçebaşı TOKİ', oda: '3+1',
    aciklama: 'Bahçebaşı TOKİ Konutları’nda satılık 3+1 daire.',
    fotolar: [require('@/assets/ilan/bahcebasi-toki.jpg')],
  },
  {
    ...bos, id: 's14', slug: 'bostanbasi-toki-3-1-daire', baslik: 'Bostanbaşı TOKİ’de 3+1 daire', fiyat: 4500000,
    ilce: 'Yeşilyurt', bolge: 'Bostanbaşı TOKİ', oda: '3+1',
    aciklama: 'Bostanbaşı TOKİ’de satılık 3+1 daire.',
    fotolar: [require('@/assets/ilan/bostanbasi-toki.jpg')],
  },
  {
    ...bos, id: 's15', slug: 'zaviye-dubleks-daire', baslik: 'Zaviye Mahallesi’nde dubleks daire', fiyat: 5000000,
    ilce: 'Yeşilyurt', bolge: 'Zaviye Mah.',
    aciklama: 'Zaviye Mahallesi’nde satılık dubleks daire.',
    fotolar: [require('@/assets/ilan/zaviye-dubleks.jpg')],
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
    [i.tur === 'arsa' ? 'Alan' : 'Brüt', i.brut ? `${sayi(i.brut)} m²` : null],
    ['Net', i.net ? `${sayi(i.net)} m²` : null],
    ['Kat', i.kat],
    ['Bina yaşı', i.binaYasi === null ? null : String(i.binaYasi)],
  ];
  return [...o.filter((x): x is [string, string] => !!x[1]), ...(i.ek ?? [])];
}
