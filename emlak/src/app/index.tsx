import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { IlanIzgara } from '@/components/ilan-kart';
import { Ic, Sayfa } from '@/components/sayfa';
import { Alan, Dugme, Ikon, Secim, T, useGenis, type IkonAdi } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { varOlanIslemler, type Islem } from '@/lib/ilanlar';
import { OFIS, R, ara, whatsapp } from '@/lib/marka';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () =>
  ustveri('', 'Malatya Yeşilyurt ve Battalgazi’de satılık ve kiralık daire, villa, dükkân ve arsa ilanları. Evinizin değerini öğrenin, kredinizi hesaplayın.');

export default function AnaSayfa() {
  const genis = useGenis();
  const { ilanlar } = useDepo();
  const acik = ilanlar.filter((i) => i.yayinda);
  const [islem, setIslem] = useState<Islem>('satilik');
  const [q, setQ] = useState('');
  const islemler = varOlanIslemler(ilanlar);
  const bul = () => router.push({ pathname: '/ilanlar', params: { ...(islemler.length > 1 ? { islem } : {}), ...(q.trim() ? { q: q.trim() } : {}) } });

  return (
    <Sayfa>
      <View style={{ backgroundColor: R.lacivert, minHeight: genis ? 610 : 740, overflow: 'hidden' }}>
        <Image source={require('@/assets/images/malatya.svg')} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="bottom right" />
        <LinearGradient colors={['rgba(10,31,77,.92)', 'rgba(10,31,77,.5)', 'rgba(10,31,77,0)']} locations={[0, 0.5, 0.8]} style={StyleSheet.absoluteFill} />
        <Ic style={{ paddingTop: genis ? 64 : 34, gap: genis ? 32 : 24 }}>
          <View style={{ gap: 14, maxWidth: 640 }}>
            <T b={genis ? 'dev' : 'b1'} renk="#fff">Malatya’da doğru yatırım, güvenli gelecek</T>
            <T renk="#e3e9f6" style={{ maxWidth: 500 }}>Yeşilyurt ve Battalgazi’de satılık ve kiralık daireler, villalar, dükkânlar ve arsalar. Aradığınızı {OFIS.danisman} ile yerinde görün.</T>
          </View>
          <View style={[s.arama, genis && { maxWidth: 720 }]}>
            {islemler.length > 1 && <Secim acik="İşlem" deger={islem} sec={setIslem} secenekler={islemler} />}
            <View style={{ flexDirection: genis ? 'row' : 'column', gap: 12, alignItems: genis ? 'flex-end' : 'stretch' }}>
              <Alan etiket="Mahalle, semt ya da oda sayısı" value={q} onChangeText={setQ} onSubmitEditing={bul} returnKeyType="search" placeholder="Zaviye, 3+1, villa…" style={genis ? { flex: 1 } : undefined} />
              <Dugme ikon="search" tip="lacivert" onPress={bul} style={{ minHeight: 50 }}>İlanları göster</Dugme>
            </View>
          </View>
        </Ic>
      </View>

      <Ic style={{ paddingVertical: genis ? 64 : 40, gap: 26 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <T b="b2">Öne çıkan ilanlar</T>
          <Dugme href="/ilanlar" tip="cizgi">{`Tüm ilanlar${acik.length ? ` (${acik.length})` : ''}`}</Dugme>
        </View>
        <IlanIzgara ilanlar={[...acik.filter((i) => i.oneCikan), ...acik.filter((i) => !i.oneCikan)].slice(0, 6)} />
      </Ic>

      <View style={{ backgroundColor: R.altin }}>
        <Ic style={{ paddingVertical: genis ? 56 : 40, gap: 28, flexDirection: genis ? 'row' : 'column', alignItems: genis ? 'center' : 'stretch' }}>
          <View style={{ flex: genis ? 1.2 : undefined, gap: 12 }}>
            <T b="b1" seviye={2} renk={R.gece}>Eviniz bugün ne kadar eder?</T>
            <T renk={R.gece} style={{ maxWidth: 520 }}>Adresi ve metrekareyi yazın. Mülkü yerinde görüp bölgedeki satışlarla karşılaştıralım, size gerçekçi bir satış fiyatı söyleyelim.</T>
          </View>
          <Dugme href="/degerleme" tip="lacivert" ikon="home">Evimi değerlendir</Dugme>
        </Ic>
      </View>

      <Ic style={{ paddingVertical: genis ? 64 : 40, gap: 24 }}>
        <T b="b2">Karar vermeden önce hesabını yapın</T>
        <View style={{ flexDirection: genis ? 'row' : 'column', borderTopWidth: 2, borderColor: R.lacivert }}>
          {([
            ['cash-outline', 'Kredi taksiti', 'Bankanızın verdiği faizle aylık ödemeyi görün.'],
            ['document-text-outline', 'Tapu harcı', 'Alıcı ve satıcının ödeyeceği harcı öğrenin.'],
            ['trending-up-outline', 'Kira getirisi', 'Mülkün kendini kaç yılda ödediğini hesaplayın.'],
          ] as [IkonAdi, string, string][]).map(([ikon, ad, m], n) => (
            <Link key={ad} href="/hesapla" asChild>
              <Pressable role="link" style={StyleSheet.flatten([s.arac, genis ? { flex: 1, borderLeftWidth: n ? 1 : 0, paddingLeft: n ? 24 : 0 } : { borderBottomWidth: 1 }])}>
                <Ikon name={ikon} size={30} color={R.lacivert} />
                <View style={{ flex: 1, gap: 2 }}>
                  <T b="b3">{ad}</T>
                  <T b="kucuk" renk={R.soluk}>{m}</T>
                </View>
                <Ikon name="chevron-forward" size={20} color={R.soluk} />
              </Pressable>
            </Link>
          ))}
        </View>
      </Ic>

      <View style={{ backgroundColor: R.lacivert }}>
        <Ic style={{ paddingVertical: genis ? 60 : 40, gap: 26, flexDirection: genis ? 'row' : 'column', justifyContent: 'space-between', alignItems: genis ? 'center' : 'stretch' }}>
          <View style={{ gap: 8, flexShrink: 1 }}>
            <T b="b2" renk="#fff">Yerinde görmek için arayın</T>
            <T b="dev" seviye={0} renk={R.altin} style={!genis && { fontSize: 38, lineHeight: 44 }} selectable>{OFIS.telefon}</T>
            <T renk="#cfd8ec">{OFIS.danisman}, {OFIS.kisa}</T>
          </View>
          <View style={{ gap: 12, minWidth: 240 }}>
            <Dugme ikon="call" onPress={ara}>Hemen ara</Dugme>
            <Dugme ikon="logo-whatsapp" tip="cizgiAcik" onPress={() => whatsapp('Merhaba, ilanlarınız hakkında bilgi almak istiyorum.')}>WhatsApp’tan yaz</Dugme>
          </View>
        </Ic>
      </View>
    </Sayfa>
  );
}

const s = StyleSheet.create({
  arama: { backgroundColor: '#fff', borderRadius: 12, padding: 18, gap: 16 },
  arac: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 22, paddingRight: 16, borderColor: R.cizgi },
});
