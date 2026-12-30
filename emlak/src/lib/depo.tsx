import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';

import { ORNEKLER, type Ilan } from './ilanlar';
import { supabase } from './supabase';

export type Talep = {
  id: string;
  tarih: string;
  tur: 'degerleme' | 'ilan' | 'iletisim';
  ad: string;
  telefon: string;
  mesaj: string;
  durum: 'yeni' | 'arandi';
};
export type YeniTalep = Pick<Talep, 'tur' | 'ad' | 'telefon' | 'mesaj'>;

type Satir = Record<string, unknown>;
const satirdan = (s: Satir): Ilan => ({
  id: String(s.id), slug: String(s.slug), baslik: String(s.baslik),
  islem: s.islem as Ilan['islem'], tur: s.tur as Ilan['tur'],
  fiyat: s.fiyat === null ? null : Number(s.fiyat), ilce: String(s.ilce), bolge: String(s.bolge),
  brut: s.brut as number | null, net: s.net as number | null, oda: s.oda as string | null,
  kat: s.kat as string | null, binaYasi: s.bina_yasi as number | null,
  ek: (s.ek as [string, string][] | null) ?? [], ilanNo: s.ilan_no as string | null,
  aciklama: String(s.aciklama), fotolar: (s.fotolar as string[]) ?? [], temsili: !!s.temsili,
  dogrulama: s.dogrulama as string | null, yayinda: !!s.yayinda, oneCikan: !!s.one_cikan,
});
const satira = ({ id, binaYasi, oneCikan, temsili, ilanNo, ek, kaynak: _kaynak, ...i }: Ilan) => ({
  ...i, ...(id ? { id } : {}), bina_yasi: binaYasi, one_cikan: oneCikan, temsili: !!temsili,
  ilan_no: ilanNo || null, ek: ek ?? [],
});

const ILAN_ANAHTARI = 'safir-deneme-ilanlar-3';
const FAV_ANAHTARI = 'safir-favoriler';

type Depo = {
  ilanlar: Ilan[];
  yukleniyor: boolean;
  hata: string | null;
  yenile: () => Promise<void>;
  kaydet: (i: Ilan) => Promise<void>;
  sil: (id: string) => Promise<void>;
  talepGonder: (t: YeniTalep) => Promise<void>;
  favoriler: string[];
  favoriDegistir: (id: string) => void;
};
const Baglam = createContext<Depo | null>(null);

export function useDepo() {
  const d = use(Baglam);
  if (!d) throw new Error('DepoSaglayici eksik');
  return d;
}

export function DepoSaglayici({ children }: { children: ReactNode }) {
  const [ilanlar, setIlanlar] = useState<Ilan[]>(supabase ? [] : ORNEKLER);
  const [yukleniyor, setYukleniyor] = useState(!!supabase);
  const [hata, setHata] = useState<string | null>(null);
  const [favoriler, setFavoriler] = useState<string[]>([]);

  const yenile = useCallback(async () => {
    try {
      if (supabase) {
        // Güvenlik kuralı ziyaretçiye yalnızca yayındakileri, yöneticiye hepsini döndürür
        const { data, error } = await supabase.from('ilanlar').select('*').order('olusturma', { ascending: false });
        if (error) throw error;
        setIlanlar(data.map(satirdan));
      } else {
        const ek = await AsyncStorage.getItem(ILAN_ANAHTARI);
        if (ek) setIlanlar(denemeleriBirlestir(JSON.parse(ek)));
      }
      setHata(null);
    } catch {
      setHata('İlanlar yüklenemedi. İnternet bağlantınızı kontrol edip yeniden deneyin.');
    } finally {
      setYukleniyor(false);
    }
  }, []);

  useEffect(() => {
    // Cihazdaki kayıtlar yalnızca ilk çizimden sonra okunabilir
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void yenile();
    AsyncStorage.getItem(FAV_ANAHTARI).then((v) => v && setFavoriler(JSON.parse(v)), () => {});
  }, [yenile]);

  const deger = useMemo<Depo>(() => {
    const yaz = async (liste: Ilan[]) => {
      setIlanlar(liste);
      await AsyncStorage.setItem(ILAN_ANAHTARI, JSON.stringify(liste));
    };
    return {
      ilanlar, yukleniyor, hata, yenile, favoriler,
      async kaydet(i) {
        if (supabase) {
          const { error } = await supabase.from('ilanlar').upsert(satira(i));
          if (error) throw new Error(error.code === '23505' ? 'Bu ilan zaten kayıtlı. İlan numarasını ve başlığı kontrol edin.' : 'Kaydedilemedi. Bağlantınızı kontrol edip yeniden deneyin.');
          await yenile();
        } else if (i.id) await yaz(ilanlar.map((x) => (x.id === i.id ? i : x)));
        else await yaz([{ ...i, id: `d${Date.now()}` }, ...ilanlar]);
      },
      async sil(id) {
        if (supabase) {
          const { error } = await supabase.from('ilanlar').delete().eq('id', id);
          if (error) throw new Error('Silinemedi. Bağlantınızı kontrol edip yeniden deneyin.');
          await yenile();
        } else await yaz(ilanlar.filter((x) => x.id !== id));
      },
      async talepGonder(t) {
        if (!supabase) return;
        const { error } = await supabase.from('talepler').insert(t);
        if (error) throw new Error('Gönderilemedi. Yeniden deneyin ya da bizi arayın.');
      },
      favoriDegistir(id) {
        const y = favoriler.includes(id) ? favoriler.filter((x) => x !== id) : [...favoriler, id];
        setFavoriler(y);
        AsyncStorage.setItem(FAV_ANAHTARI, JSON.stringify(y)).catch(() => {});
      },
    };
  }, [ilanlar, yukleniyor, hata, yenile, favoriler]);

  return <Baglam value={deger}>{children}</Baglam>;
}

/** Yerleşik görsellerin numarası her derlemede değişebildiği için cihazdaki kayıttan değil, koddan alınır. */
function denemeleriBirlestir(kayitli: Ilan[]) {
  return kayitli.map((k) => {
    const o = ORNEKLER.find((x) => x.id === k.id);
    const yuklenen = k.fotolar.filter((f) => typeof f === 'string' && !f.includes('/assets/'));
    return { ...k, fotolar: o ? [...o.fotolar, ...yuklenen] : k.fotolar };
  });
}
