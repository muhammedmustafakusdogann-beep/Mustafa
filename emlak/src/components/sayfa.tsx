import { Image } from 'expo-image';
import { Link, usePathname, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Dugme, Ikon, T, useGenis, type IkonAdi } from './ui';
import { F, OFIS, R, ara, whatsapp } from '@/lib/marka';

const MENU: { href: Href; ad: string; ikon: IkonAdi; dolu: IkonAdi }[] = [
  { href: '/', ad: 'Ana sayfa', ikon: 'home-outline', dolu: 'home' },
  { href: '/ilanlar', ad: 'İlanlar', ikon: 'search-outline', dolu: 'search' },
  { href: '/favoriler', ad: 'Favoriler', ikon: 'heart-outline', dolu: 'heart' },
  { href: '/hesapla', ad: 'Hesapla', ikon: 'calculator-outline', dolu: 'calculator' },
  { href: '/iletisim', ad: 'İletişim', ikon: 'call-outline', dolu: 'call' },
];
const secili = (yol: string, href: Href) => (href === '/' ? yol === '/' : yol.startsWith(String(href)));

/** Bütün sayfaların çerçevesi: geniş ekranda üst menü ve alt bilgi, telefonda uygulama gibi alt sekmeler. */
export function Sayfa({ children, geri, altCubuk, altBilgi = true }: {
  children: ReactNode; geri?: Href; altCubuk?: ReactNode; altBilgi?: boolean;
}) {
  const genis = useGenis();
  const k = useSafeAreaInsets();
  const yol = usePathname();
  return (
    <View style={{ flex: 1, backgroundColor: R.zemin }}>
      <View style={[s.ust, { paddingTop: k.top }]}>
        <Ic style={s.ustIc}>
          {!genis && geri ? (
            <Link href={geri} dismissTo asChild>
              <Pressable role="link" aria-label="Geri" style={s.geri}><Ikon name="arrow-back" size={24} color="#fff" /></Pressable>
            </Link>
          ) : null}
          <Link href="/" asChild>
            <Pressable role="link" aria-label={`${OFIS.ad}, ana sayfa`} style={{ paddingVertical: 8 }}>
              <Image source={require('@/assets/images/logo-yatay-beyaz.svg')} style={{ width: genis ? 215 : 178, height: genis ? 44 : 36 }} contentFit="contain" />
            </Pressable>
          </Link>
          <View style={{ flex: 1 }} />
          {genis ? (
            <View role="navigation" style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
              {MENU.slice(1).map((m) => (
                <Link key={m.ad} href={m.href} asChild>
                  <Pressable role="link" aria-current={secili(yol, m.href) ? 'page' : undefined} style={s.menu}>
                    <T b="kucuk" renk={secili(yol, m.href) ? R.altin : '#fff'} style={{ fontFamily: F.o, fontSize: 16 }}>{m.ad}</T>
                  </Pressable>
                </Link>
              ))}
              <Dugme href="/degerleme" style={{ marginLeft: 12, minHeight: 44 }}>Evimi değerlendir</Dugme>
            </View>
          ) : (
            <Pressable role="button" aria-label={`Ara: ${OFIS.telefon}`} onPress={ara} style={s.geri}><Ikon name="call" size={22} color={R.altin} /></Pressable>
          )}
        </Ic>
      </View>
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View role="main" style={{ flexGrow: 1 }}>{children}</View>
        {altBilgi && <AltBilgi genis={genis} />}
      </ScrollView>
      {!genis && altCubuk}
      {!genis && !altCubuk && (
        <View role="navigation" style={[s.sekmeler, { paddingBottom: k.bottom }]}>
          {MENU.map((m) => {
            const a = secili(yol, m.href);
            return (
              <Link key={m.ad} href={m.href} asChild>
                <Pressable role="link" aria-current={a ? 'page' : undefined} style={s.sekme}>
                  <Ikon name={a ? m.dolu : m.ikon} size={23} color={a ? R.lacivert : R.soluk} />
                  <T renk={a ? R.lacivert : R.soluk} style={{ fontFamily: F.o, fontSize: 13, lineHeight: 16 }}>{m.ad}</T>
                </Pressable>
              </Link>
            );
          })}
        </View>
      )}
    </View>
  );
}

export function Ic({ children, style, dar }: { children: ReactNode; style?: StyleProp<ViewStyle>; dar?: boolean }) {
  return <View style={[{ width: '100%', maxWidth: dar ? 800 : 1200, alignSelf: 'center', paddingHorizontal: 20 }, style]}>{children}</View>;
}

export function Baslik({ baslik, metin }: { baslik: string; metin?: string }) {
  return (
    <View style={{ backgroundColor: R.lacivert }}>
      <Ic style={{ paddingTop: 26, paddingBottom: 34, gap: 8 }}>
        <T b="b1" renk="#fff">{baslik}</T>
        {metin && <T renk="#cfd8ec" style={{ maxWidth: 620 }}>{metin}</T>}
      </Ic>
    </View>
  );
}

function AltBilgi({ genis }: { genis: boolean }) {
  return (
    <View role="contentinfo" style={{ backgroundColor: R.gece }}>
      <Ic style={{ paddingVertical: 40, gap: 28, flexDirection: genis ? 'row' : 'column', justifyContent: 'space-between' }}>
        <View style={{ gap: 14, maxWidth: 380 }}>
          <Image source={require('@/assets/images/logo-yatay-beyaz.svg')} style={{ width: 215, height: 44 }} contentFit="contain" />
          <T b="kucuk" renk="#b9c4dd">Taşınmaz Ticareti Yetki Belgesi No: {OFIS.yetkiBelgesi}{'\n'}{OFIS.bolge}</T>
        </View>
        <View style={{ gap: 2 }}>
          {([['/ilanlar', 'İlanlar'], ['/degerleme', 'Evimi değerlendir'], ['/hesapla', 'Kredi ve masraf hesaplama'], ['/gizlilik', 'Gizlilik ve KVKK'], ['/yonetim', 'Ofis girişi']] as [Href, string][]).map(([h, ad]) => (
            <Link key={ad} href={h} asChild>
              <Pressable role="link" style={{ minHeight: 40, justifyContent: 'center' }}><T b="kucuk" renk="#fff">{ad}</T></Pressable>
            </Link>
          ))}
        </View>
        <View style={{ gap: 10 }}>
          <T b="kucuk" renk="#b9c4dd">{OFIS.danisman}</T>
          <T b="b3" renk="#fff" selectable>{OFIS.telefon}</T>
          <Dugme ikon="logo-whatsapp" tip="cizgiAcik" onPress={() => whatsapp('Merhaba, sitenizden yazıyorum.')}>WhatsApp’tan yazın</Dugme>
        </View>
      </Ic>
    </View>
  );
}

const s = StyleSheet.create({
  ust: { backgroundColor: R.lacivert, zIndex: 2 },
  ustIc: { flexDirection: 'row', alignItems: 'center', minHeight: 64 },
  geri: { width: 44, height: 44, marginLeft: -10, alignItems: 'center', justifyContent: 'center' },
  menu: { minHeight: 44, paddingHorizontal: 14, justifyContent: 'center' },
  sekmeler: { flexDirection: 'row', backgroundColor: '#fff', borderTopWidth: 1, borderColor: R.cizgi },
  sekme: { flex: 1, minHeight: 58, alignItems: 'center', justifyContent: 'center', gap: 3 },
});
