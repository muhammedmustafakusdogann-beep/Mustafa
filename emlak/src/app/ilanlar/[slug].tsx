import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useRef, useState } from 'react';
import { Linking, Platform, Pressable, ScrollView, Share, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IlanIzgara, Kalp } from '@/components/ilan-kart';
import { Ic, Sayfa } from '@/components/sayfa';
import { TalepFormu } from '@/components/talep-formu';
import { Dugme, Ikon, T, useGenis } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { ISLEM, ORNEKLER, TUR, fiyatYaz, ozellikler, type Ilan } from '@/lib/ilanlar';
import { F, OFIS, R, ara, whatsapp } from '@/lib/marka';
import { supabase } from '@/lib/supabase';
import { ustveri } from '@/lib/ustveri';

export async function generateMetadata(_: unknown, params: Record<string, string | string[]>) {
  const slug = String(params.slug);
  const i = supabase
    ? (await supabase.from('ilanlar').select('baslik,aciklama').eq('slug', slug).maybeSingle()).data
    : ORNEKLER.find((x) => x.slug === slug);
  return i ? ustveri(i.baslik, i.aciklama) : ustveri('İlan', 'Malatya’da satılık ve kiralık ilanlar.', true);
}

const adres = (slug: string) =>
  `${process.env.EXPO_PUBLIC_SITE_URL || (Platform.OS === 'web' && typeof window !== 'undefined' ? window.location.origin : '')}/ilanlar/${slug}`;

export default function IlanDetay() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { ilanlar, yukleniyor } = useDepo();
  const genis = useGenis();
  const k = useSafeAreaInsets();
  const [paylasildi, setPaylasildi] = useState(false);
  const i = ilanlar.find((x) => x.slug === slug && x.yayinda);

  if (!i)
    return (
      <Sayfa geri="/ilanlar">
        <Ic style={{ paddingVertical: 60, gap: 16, alignItems: 'flex-start' }}>
          <T b="b2">{yukleniyor ? 'İlan yükleniyor…' : 'Bu ilan yayında değil'}</T>
          {!yukleniyor && <><T renk={R.soluk}>Satılmış ya da kaldırılmış olabilir.</T><Dugme href="/ilanlar" tip="lacivert">Diğer ilanlara bak</Dugme></>}
        </Ic>
      </Sayfa>
    );

  const soru = `Merhaba, "${i.baslik}" ilanınızı görmek istiyorum.\n${adres(i.slug)}`;
  const paylas = async () => {
    const url = adres(i.slug);
    try {
      if (Platform.OS === 'web' && !navigator.share) {
        await navigator.clipboard.writeText(url);
        setPaylasildi(true);
        setTimeout(() => setPaylasildi(false), 2500);
      } else await Share.share({ title: i.baslik, message: Platform.OS === 'web' ? i.baslik : `${i.baslik}\n${url}`, url });
    } catch { /* kişi paylaşmaktan vazgeçti */ }
  };
  const benzer = ilanlar.filter((x) => x.yayinda && x.id !== i.id).sort((a, b) => +(b.tur === i.tur) - +(a.tur === i.tur)).slice(0, 3);

  const iletisim = (
    <View style={s.kutu}>
      <T b="b2" seviye={0} renk={R.lacivert}>{fiyatYaz(i)}</T>
      {i.islem === 'devren' && i.fiyat ? <T b="kucuk" renk={R.soluk}>Devir bedeli</T> : null}
      <T b="kucuk" renk={R.soluk}>{OFIS.danisman}, {OFIS.kisa}{'\n'}Yetki Belgesi No: {OFIS.yetkiBelgesi}{i.ilanNo ? `\nİlan No: ${i.ilanNo}` : ''}</T>
      {genis && <>
        <Dugme ikon="call" onPress={ara}>{OFIS.telefon}</Dugme>
        <Dugme ikon="logo-whatsapp" tip="lacivert" onPress={() => whatsapp(soru)}>WhatsApp’tan sor</Dugme>
      </>}
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Dugme ikon="share-outline" tip="cizgi" onPress={paylas} style={{ flex: 1 }}>{paylasildi ? 'Bağlantı kopyalandı' : 'Paylaş'}</Dugme>
        <Kalp id={i.id} renk={R.lacivert} style={{ borderWidth: 1, borderColor: '#a9b4cd', borderRadius: 8, width: 48, height: 48 }} />
      </View>
    </View>
  );

  return (
    <Sayfa geri="/ilanlar" altCubuk={
      <View style={[s.cubuk, { paddingBottom: k.bottom + 10 }]}>
        <Dugme ikon="call" onPress={ara} style={{ flex: 1, paddingHorizontal: 10 }}>Ara</Dugme>
        <Dugme ikon="logo-whatsapp" tip="lacivert" onPress={() => whatsapp(soru)} style={{ flex: 1, paddingHorizontal: 10 }}>WhatsApp</Dugme>
      </View>
    }>
      <Ic style={{ paddingTop: genis ? 28 : 0, paddingBottom: 48, paddingHorizontal: genis ? 20 : 0, flexDirection: genis ? 'row' : 'column', gap: genis ? 36 : 22 }}>
        <View style={{ flex: genis ? 1.9 : undefined, minWidth: 0, gap: 24 }}>
          <Galeri key={i.id} i={i} genis={genis} />
          <View style={{ paddingHorizontal: genis ? 0 : 20, gap: 24 }}>
            <View style={{ gap: 6 }}>
              <T b="kucuk" renk={R.altinKoyu} style={{ fontFamily: F.k }}>{ISLEM[i.islem]} · {TUR[i.tur]}</T>
              <T b="b1" style={!genis && { fontSize: 29, lineHeight: 34 }}>{i.baslik}</T>
              <T renk={R.soluk}>{[i.bolge, i.ilce === 'Malatya' ? 'Malatya' : `${i.ilce}, Malatya`].join(' · ')}</T>
            </View>
            {!genis && iletisim}
            {ozellikler(i).length > 0 && (
              <View style={s.ozellikler}>
                {ozellikler(i).map(([ad, d]) => (
                  <View key={ad} style={{ minWidth: 96, flexGrow: 1, gap: 2 }}>
                    <T b="b3" renk={R.lacivert}>{d}</T><T b="kucuk" renk={R.soluk}>{ad}</T>
                  </View>
                ))}
              </View>
            )}
            <T style={{ maxWidth: 680 }}>{i.aciklama}</T>
            {i.dogrulama ? <Dugme tip="cizgi" ikon="shield-checkmark-outline" onPress={() => Linking.openURL(i.dogrulama!)} style={{ alignSelf: 'flex-start' }}>Doğrulanmış ilanı aç</Dugme>
              : <Dugme tip="cizgi" ikon="open-outline" onPress={() => Linking.openURL(i.kaynak ?? OFIS.magaza)} style={{ alignSelf: 'flex-start' }}>{i.kaynak ? 'İlanı sahibinden’de aç' : 'sahibinden mağazamızda gör'}</Dugme>}
          </View>
        </View>
        <View style={{ flex: genis ? 1 : undefined, gap: 28, paddingHorizontal: genis ? 0 : 20 }}>
          {genis && iletisim}
          <View style={{ gap: 14 }}>
            <T b="b3" seviye={2}>Yerinde görmek için randevu isteyin</T>
            <TalepFormu tur="ilan" konu={`İlan: ${i.baslik}`} ek={supabase ? undefined : adres(i.slug)} mesajEtiketi="Size uyan gün ve saat (isteğe bağlı)" dugme="Randevu iste" />
          </View>
        </View>
      </Ic>
      {benzer.length > 0 && (
        <View style={{ backgroundColor: R.panel }}>
          <Ic style={{ paddingVertical: 40, gap: 22 }}><T b="b2">Diğer ilanlar</T><IlanIzgara ilanlar={benzer} /></Ic>
        </View>
      )}
    </Sayfa>
  );
}

function Galeri({ i, genis }: { i: Ilan; genis: boolean }) {
  const [en, setEn] = useState(0);
  const [n, setN] = useState(0);
  const kaydirici = useRef<ScrollViewInstance>(null);
  const git = (y: number) => {
    const h = Math.max(0, Math.min(i.fotolar.length - 1, y));
    kaydirici.current?.scrollTo({ x: h * en, animated: true });
    setN(h);
  };
  const cok = i.fotolar.length > 1;
  return (
    <View style={{ gap: 8 }}>
      <View onLayout={(e) => setEn(e.nativeEvent.layout.width)} style={{ aspectRatio: genis ? 1.6 : 1.35, backgroundColor: R.gece, borderRadius: genis ? 12 : 0, overflow: 'hidden' }}>
        <ScrollView ref={kaydirici} horizontal pagingEnabled showsHorizontalScrollIndicator={false} scrollEventThrottle={64}
          onScroll={(e) => en && setN(Math.round(e.nativeEvent.contentOffset.x / en))}>
          {en > 0 && i.fotolar.map((f, x) => (
            <Image key={x} source={f} loading={x ? 'lazy' : 'eager'} alt={`${i.baslik}, fotoğraf ${x + 1}`} style={{ width: en, height: '100%' }} contentFit="cover" />
          ))}
        </ScrollView>
        {cok && <>
          <Pressable role="button" aria-label="Önceki fotoğraf" disabled={n === 0} onPress={() => git(n - 1)} style={[s.ok, { left: 12, opacity: n === 0 ? 0.35 : 1 }]}><Ikon name="chevron-back" size={24} color="#fff" /></Pressable>
          <Pressable role="button" aria-label="Sonraki fotoğraf" disabled={n === i.fotolar.length - 1} onPress={() => git(n + 1)} style={[s.ok, { right: 12, opacity: n === i.fotolar.length - 1 ? 0.35 : 1 }]}><Ikon name="chevron-forward" size={24} color="#fff" /></Pressable>
          <View style={s.sayac}><T b="kucuk" renk="#fff">{n + 1} / {i.fotolar.length}</T></View>
        </>}
      </View>
      {i.temsili && <T b="kucuk" renk={R.soluk} style={{ paddingHorizontal: genis ? 0 : 20 }}>Görsel temsilidir, mülkün kendi fotoğrafı değildir.</T>}
    </View>
  );
}

const s = StyleSheet.create({
  kutu: { borderWidth: 1, borderColor: R.cizgi, borderRadius: 12, padding: 20, gap: 12, backgroundColor: '#fff' },
  ozellikler: { flexDirection: 'row', flexWrap: 'wrap', gap: 16, borderTopWidth: 2, borderColor: R.lacivert, paddingTop: 16 },
  ok: { position: 'absolute', top: '50%', marginTop: -22, width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(7,22,56,.65)', alignItems: 'center', justifyContent: 'center' },
  sayac: { position: 'absolute', right: 12, bottom: 12, backgroundColor: 'rgba(7,22,56,.7)', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 3 },
  cubuk: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, paddingTop: 10, backgroundColor: '#fff', borderTopWidth: 1, borderColor: R.cizgi },
});
