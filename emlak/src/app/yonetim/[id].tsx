import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Alan, Dugme, Ikon, Onay, Secim, T, useGenis } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { ISLEM, TUR, ekOku, rakam, sayi, slugYap, type Ilan, type Islem, type Tur } from '@/lib/ilanlar';
import { F, R } from '@/lib/marka';
import { supabase } from '@/lib/supabase';

const YENI: Ilan = {
  id: '', slug: '', baslik: '', islem: 'satilik', tur: 'konut', fiyat: null, ilce: 'Yeşilyurt', bolge: '', brut: null, net: null,
  oda: null, kat: null, binaYasi: null, aciklama: '', fotolar: [], dogrulama: null, yayinda: false, oneCikan: false,
};

export default function IlanDuzenle() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { ilanlar, yukleniyor } = useDepo();
  const ilan = id === 'yeni' ? YENI : ilanlar.find((i) => i.id === id);
  return (
    <Sayfa geri="/yonetim" altBilgi={false}>
      <Baslik baslik={id === 'yeni' ? 'Yeni ilan' : 'İlanı düzenle'} />
      <Ic dar style={{ paddingVertical: 28 }}>
        {ilan ? <Form key={ilan.id} ilk={ilan} /> : <T>{yukleniyor ? 'Yükleniyor…' : 'Bu ilan bulunamadı.'}</T>}
      </Ic>
    </Sayfa>
  );
}

function Form({ ilk }: { ilk: Ilan }) {
  const genis = useGenis(620);
  const { kaydet, sil } = useDepo();
  const [i, setI] = useState(ilk);
  const [hata, setHata] = useState<{ baslik?: string; bolge?: string; dogrulama?: string; genel?: string }>({});
  const [mesgul, setMesgul] = useState('');
  const [silSor, setSilSor] = useState(false);
  const [ek, setEk] = useState((ilk.ek ?? []).map((x) => x.join(': ')).join('\n'));
  const ver = (d: Partial<Ilan>) => setI((o) => ({ ...o, ...d }));
  const metin = (v: string) => v || null;
  const say = (v: string) => rakam(v) || null;
  const sira = { flexDirection: genis ? 'row' : 'column', gap: 14 } as const;
  const es = genis ? { flex: 1 } : undefined;

  const fotoEkle = async () => {
    const s = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], allowsMultipleSelection: true, quality: 0.8, selectionLimit: 20, base64: !supabase });
    if (s.canceled) return;
    setHata({});
    setMesgul('Fotoğraflar yükleniyor');
    try {
      for (const f of s.assets) {
        let adres = f.uri;
        if (supabase) {
          const uzanti = f.mimeType === 'image/png' ? 'png' : f.mimeType === 'image/webp' ? 'webp' : 'jpg';
          const ad = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${uzanti}`;
          const veri = await (await fetch(f.uri)).arrayBuffer();
          const { error } = await supabase.storage.from('fotolar').upload(ad, veri, { contentType: f.mimeType ?? 'image/jpeg' });
          if (error) throw error;
          adres = supabase.storage.from('fotolar').getPublicUrl(ad).data.publicUrl;
        } else if (f.base64) adres = `data:${f.mimeType ?? 'image/jpeg'};base64,${f.base64}`;
        setI((o) => ({ ...o, fotolar: [...o.fotolar, adres] }));
      }
    } catch { setHata({ genel: 'Bazı fotoğraflar yüklenemedi. Yeniden deneyin.' }); }
    setMesgul('');
  };

  const gonder = async () => {
    const h: typeof hata = {};
    if (i.baslik.trim().length < 5) h.baslik = 'Kısa bir başlık yazın.';
    if (!i.bolge.trim()) h.bolge = 'Mahalle ya da semti yazın.';
    if (i.dogrulama && !/^https:\/\/\S+\.\S+/.test(i.dogrulama)) h.dogrulama = 'Bağlantı https:// ile başlamalı.';
    setHata(h);
    if (Object.keys(h).length) return;
    setMesgul('Kaydediliyor');
    try {
      await kaydet({ ...i, ek: ekOku(ek), baslik: i.baslik.trim(), bolge: i.bolge.trim(), slug: i.slug || `${slugYap(i.baslik)}-${Date.now().toString(36).slice(-4)}` });
      router.dismissTo('/yonetim');
    } catch (e) {
      setHata({ genel: supabase ? (e as Error).message : 'Bu cihazda yer kalmadı. Daha az ya da daha küçük fotoğraf ekleyin.' });
      setMesgul('');
    }
  };

  return (
    <View style={{ gap: 18 }}>
      <Alan etiket="Başlık" value={i.baslik} onChangeText={(baslik) => ver({ baslik })} hata={hata.baslik} maxLength={90} placeholder="Bostanbaşı’nda bahçeli 3+1 daire" />
      <Secim acik="İşlem" deger={i.islem} sec={(islem) => ver({ islem })} secenekler={Object.entries(ISLEM) as [Islem, string][]} />
      <Secim acik="Tür" deger={i.tur} sec={(tur) => ver({ tur })} secenekler={Object.entries(TUR) as [Tur, string][]} />
      <Alan etiket="Fiyat (boş bırakırsanız “Fiyat için arayın” yazar)" value={i.fiyat ? sayi(i.fiyat) : ''} onChangeText={(v) => ver({ fiyat: say(v) })} keyboardType="number-pad" ek="TL" maxLength={14} />
      <View style={sira}>
        <Alan etiket="İlçe" value={i.ilce} onChangeText={(ilce) => ver({ ilce })} maxLength={40} style={es} />
        <Alan etiket="Mahalle ya da semt" value={i.bolge} onChangeText={(bolge) => ver({ bolge })} hata={hata.bolge} maxLength={60} style={es} />
      </View>
      <View style={sira}>
        <Alan etiket={i.tur === 'arsa' ? 'Alan' : 'Brüt alan'} value={i.brut ? sayi(i.brut) : ''} onChangeText={(v) => ver({ brut: say(v) })} keyboardType="number-pad" ek="m²" maxLength={9} style={es} />
        {i.tur !== 'arsa' && <Alan etiket="Net alan" value={i.net ? sayi(i.net) : ''} onChangeText={(v) => ver({ net: say(v) })} keyboardType="number-pad" ek="m²" maxLength={9} style={es} />}
      </View>
      {i.tur !== 'arsa' && (
        <View style={sira}>
          <Alan etiket="Oda sayısı" value={i.oda ?? ''} onChangeText={(v) => ver({ oda: metin(v) })} placeholder="3+1" maxLength={8} style={es} />
          <Alan etiket="Bulunduğu kat" value={i.kat ?? ''} onChangeText={(v) => ver({ kat: metin(v) })} placeholder="2. kat" maxLength={20} style={es} />
          <Alan etiket="Bina yaşı" value={i.binaYasi === null ? '' : String(i.binaYasi)} onChangeText={(v) => ver({ binaYasi: v.trim() ? rakam(v) : null })} keyboardType="number-pad" maxLength={3} style={es} />
        </View>
      )}
      <Alan etiket="Diğer bilgiler (her satıra bir tane)" value={ek} onChangeText={setEk} multiline placeholder={'Isıtma: Kombi\nBalkon: Var'} maxLength={1000} />
      <Alan etiket="Açıklama" value={i.aciklama} onChangeText={(aciklama) => ver({ aciklama })} multiline maxLength={3000} />

      <View style={{ gap: 10 }}>
        <T b="kucuk" style={{ fontFamily: F.o }}>Fotoğraflar (ilki kapak olur)</T>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
          {i.fotolar.map((f, n) => (
            <View key={n} style={{ width: 132, gap: 4 }}>
              <Image source={f} alt={`Fotoğraf ${n + 1}`} style={{ width: 132, height: 96, borderRadius: 8, backgroundColor: R.cizgi }} contentFit="cover" />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Pressable role="button" aria-label={`Fotoğraf ${n + 1} kapak olsun`} disabled={n === 0} onPress={() => ver({ fotolar: [f, ...i.fotolar.filter((_, x) => x !== n)] })} style={{ minHeight: 44, justifyContent: 'center' }}>
                  <T b="kucuk" renk={n ? R.lacivert : R.soluk}>{n ? 'Kapak yap' : 'Kapak'}</T>
                </Pressable>
                <Pressable role="button" aria-label={`Fotoğraf ${n + 1} silinsin`} onPress={() => ver({ fotolar: i.fotolar.filter((_, x) => x !== n) })} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
                  <Ikon name="trash-outline" size={20} color={R.hata} />
                </Pressable>
              </View>
            </View>
          ))}
        </View>
        <Dugme tip="cizgi" ikon="images-outline" onPress={fotoEkle} devreDisi={!!mesgul} style={{ alignSelf: 'flex-start' }}>Fotoğraf ekle</Dugme>
        <Onay secili={!!i.temsili} degistir={() => ver({ temsili: !i.temsili })}>Görseller temsili (mülkün kendi fotoğrafı değil)</Onay>
      </View>

      <Alan etiket="İlan numarası" value={i.ilanNo ?? ''} onChangeText={(v) => ver({ ilanNo: metin(v.replace(/\D/g, '')) })} keyboardType="number-pad" maxLength={15} />
      <Alan etiket="EİDS doğrulamalı ilanın bağlantısı" value={i.dogrulama ?? ''} onChangeText={(v) => ver({ dogrulama: metin(v.trim()) })} hata={hata.dogrulama} placeholder="https://" autoCapitalize="none" keyboardType="url" maxLength={300} />
      <View>
        <Onay secili={i.yayinda} degistir={() => ver({ yayinda: !i.yayinda })}>Yayında</Onay>
        {i.yayinda && !i.dogrulama && <T b="kucuk" renk={R.altinKoyu}>Bu ilanda doğrulama bağlantısı yok. Yayımlamadan önce mal sahibinin e-Devlet yetkisini aldığınızdan emin olun.</T>}
        <Onay secili={i.oneCikan} degistir={() => ver({ oneCikan: !i.oneCikan })}>Ana sayfada öne çıkar</Onay>
      </View>

      {hata.genel ? <T renk={R.hata}>{hata.genel}</T> : null}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        <Dugme tip="lacivert" onPress={gonder} devreDisi={!!mesgul}>{mesgul || 'Kaydet'}</Dugme>
        {ilk.id ? silSor ? (
          <>
            <Dugme tip="cizgi" onPress={async () => { try { await sil(ilk.id); router.dismissTo('/yonetim'); } catch (e) { setHata({ genel: (e as Error).message }); } }}>Evet, ilanı sil</Dugme>
            <Dugme tip="cizgi" onPress={() => setSilSor(false)}>Vazgeç</Dugme>
          </>
        ) : <Dugme tip="cizgi" onPress={() => setSilSor(true)}>İlanı sil</Dugme> : null}
      </View>
    </View>
  );
}
