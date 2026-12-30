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

const bos = { brut: null, net: null, oda: null, kat: null, binaYasi: null, dogrulama: null, yayinda: true, oneCikan: false };

/** Ofisin kendi reklamlarından alınan ilanlar. Veritabanı bağlanınca oradaki kayıtlar kullanılır. */
export const ORNEKLER: Ilan[] = [
  {
    ...bos, id: '1', slug: 'nikah-sarayi-karsisi-5-1-daire', baslik: 'Nikâh Sarayı karşısında geniş 5+1 daire',
    islem: 'satilik', tur: 'konut', fiyat: 6750000, ilce: 'Malatya', bolge: 'Nikâh Sarayı karşısı',
    brut: 300, net: 285, oda: '5+1', kat: '1. kat', binaYasi: 1, oneCikan: true,
    aciklama: 'Merkezi konumda, geniş ve ferah bir yaşam alanı. 285 m² net kullanım alanı ve 5+1 oda düzeniyle kalabalık aileler için uygun.',
    fotolar: [require('@/assets/ilan/nikah-1.jpg')],
  },
  {
    ...bos, id: '2', slug: 'sapphire-plaza-2-1-ofis', baslik: 'Sapphire Plaza’da 2+1 ofis',
    islem: 'satilik', tur: 'isyeri', fiyat: null, ilce: 'Malatya', bolge: 'Sapphire Plaza', oda: '2+1', oneCikan: true,
    aciklama: 'Sapphire Plaza’da satılık 2+1 ofis. Binada resepsiyon, zemin katta mağazalar var.',
    fotolar: [require('@/assets/ilan/sapphire-1.jpg'), require('@/assets/ilan/sapphire-3.jpg'), require('@/assets/ilan/sapphire-2.jpg')],
  },
  {
    ...bos, id: '3', slug: 'bostanbasi-7778-m2-arsa', baslik: 'Bostanbaşı’nda konut imarlı 7.778 m² arsa',
    islem: 'kat-karsiligi', tur: 'arsa', fiyat: null, ilce: 'Yeşilyurt', bolge: 'Bostanbaşı', brut: 7778, oneCikan: true,
    aciklama: 'Merkez kanala yürüme mesafesinde, Bostanbaşı Yolu’na yakın, konut imarlı arsa. Kat karşılığı anlaşmaya uygun.',
    fotolar: [require('@/assets/ilan/bostanbasi-1.jpg')],
  },
  {
    ...bos, id: '4', slug: 'sitmapinari-230-m2-depolu-dukkan', baslik: 'Sıtmapınarı’nda 230 m² depolu dükkân',
    islem: 'kiralik', tur: 'isyeri', fiyat: null, ilce: 'Malatya', bolge: 'Sıtmapınarı', brut: 230,
    aciklama: 'Sıtmapınarı’nda cadde üzerinde, deposuyla birlikte kiralık dükkân.',
    fotolar: [require('@/assets/ilan/sitmapinari-1.jpg')],
  },
  {
    ...bos, id: '5', slug: 'devren-franchise-kafe', baslik: 'Devren franchise kafe',
    islem: 'devren', tur: 'isyeri', fiyat: 35000000, ilce: 'Malatya', bolge: 'Konum için arayın', temsili: true,
    aciklama: 'Kurulu düzeniyle devredilecek franchise kafe. Yazılı tutar devir bedelidir. Ayrıntılar için arayın.',
    fotolar: [require('@/assets/ilan/kafe-1.jpg')],
  },
  {
    ...bos, id: '6', slug: 'merkez-yesilyurt-kat-karsiligi-arsalar', baslik: 'Merkez ve Yeşilyurt’ta kat karşılığı arsalar',
    islem: 'kat-karsiligi', tur: 'arsa', fiyat: null, ilce: 'Yeşilyurt', bolge: 'Merkez ve Yeşilyurt', temsili: true,
    aciklama: 'Farklı metrekarelerde, ticari ve konut imarlı, imzaya hazır arsalar. Size uygun parseli konuşmak için arayın.',
    fotolar: [require('@/assets/ilan/arsalar-1.jpg')],
  },
];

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
