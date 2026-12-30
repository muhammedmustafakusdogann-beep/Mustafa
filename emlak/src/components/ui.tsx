import Ionicons from '@expo/vector-icons/Ionicons';
import { Link, type Href } from 'expo-router';
import { useEffect, useState, type ComponentProps, type ReactNode } from 'react';
import {
  Platform, Pressable, StyleSheet, Text, TextInput, useWindowDimensions, View,
  type StyleProp, type TextInputProps, type TextProps, type TextStyle, type ViewStyle,
} from 'react-native';

import { F, R } from '@/lib/marka';

export type IkonAdi = ComponentProps<typeof Ionicons>['name'];
export const Ikon = Ionicons;

/** Sunucudan gelen ilk sayfa telefon düzenindedir; genişlik ancak tarayıcıda bilinir. */
export function useGenis(esik = 900) {
  const { width } = useWindowDimensions();
  const [hazir, setHazir] = useState(Platform.OS !== 'web');
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setHazir(true);
  }, []);
  return hazir && width >= esik;
}

const boy = {
  dev: { fontFamily: F.k, fontSize: 54, lineHeight: 58, letterSpacing: -0.8 },
  b1: { fontFamily: F.k, fontSize: 36, lineHeight: 41, letterSpacing: -0.4 },
  b2: { fontFamily: F.k, fontSize: 28, lineHeight: 34 },
  b3: { fontFamily: F.k, fontSize: 20, lineHeight: 26 },
  metin: { fontFamily: F.n, fontSize: 17, lineHeight: 27 },
  kalin: { fontFamily: F.k, fontSize: 16, lineHeight: 23 },
  kucuk: { fontFamily: F.n, fontSize: 15, lineHeight: 21 },
} satisfies Record<string, TextStyle>;

export function T({ b = 'metin', renk = R.yazi, seviye = b === 'dev' || b === 'b1' ? 1 : b === 'b2' ? 2 : 0, style, ...p }: TextProps & {
  b?: keyof typeof boy; renk?: string; /** Başlık düzeyi; 0 düz yazı */ seviye?: number;
}) {
  return (
    <Text
      {...(seviye ? ({ role: 'heading', 'aria-level': seviye } as object) : null)}
      {...p}
      style={[boy[b], { color: renk }, style]}
    />
  );
}

type DugmeProps = {
  children: string;
  ikon?: IkonAdi;
  tip?: 'altin' | 'lacivert' | 'cizgi' | 'cizgiAcik';
  href?: Href;
  onPress?: () => void;
  devreDisi?: boolean;
  style?: StyleProp<ViewStyle>;
};
export function Dugme({ children, ikon, tip = 'altin', href, onPress, devreDisi, style }: DugmeProps) {
  const zemin = { altin: R.altin, lacivert: R.lacivert, cizgi: 'transparent', cizgiAcik: 'transparent' }[tip];
  const renk = { altin: R.gece, lacivert: '#fff', cizgi: R.lacivert, cizgiAcik: '#fff' }[tip];
  const kenar = { altin: R.altin, lacivert: R.lacivert, cizgi: '#a9b4cd', cizgiAcik: 'rgba(255,255,255,.55)' }[tip];
  const govde = (
    <Pressable
      role={href ? 'link' : 'button'}
      disabled={devreDisi}
      onPress={href ? undefined : onPress}
      style={StyleSheet.flatten([s.dugme, { backgroundColor: zemin, borderColor: kenar, opacity: devreDisi ? 0.5 : 1 }, style])}>
      {ikon && <Ikon name={ikon} size={20} color={renk} />}
      <Text style={[boy.kalin, { color: renk }]}>{children}</Text>
    </Pressable>
  );
  return href ? <Link href={href} asChild>{govde}</Link> : govde;
}

export function Secim<K extends string>({ secenekler, deger, sec, acik }: {
  secenekler: [K, string][]; deger: K; sec: (k: K) => void; acik?: string;
}) {
  return (
    <View role="radiogroup" aria-label={acik} style={s.secim}>
      {secenekler.map(([k, ad]) => (
        <Pressable key={k} role="radio" aria-checked={k === deger} onPress={() => sec(k)}
          style={[s.hap, k === deger && { backgroundColor: R.lacivert, borderColor: R.lacivert }]}>
          <Text style={[boy.kucuk, { fontFamily: F.o, color: k === deger ? '#fff' : R.yazi }]}>{ad}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function Alan({ etiket, hata, ek, style, ...p }: TextInputProps & { etiket: string; hata?: string; ek?: string }) {
  const [odak, setOdak] = useState(false);
  return (
    <View style={[{ gap: 6 }, style as StyleProp<ViewStyle>]}>
      <T b="kucuk" style={{ fontFamily: F.o }}>{etiket}</T>
      <View style={[s.alan, odak && { borderColor: R.lacivert }, hata ? { borderColor: R.hata } : null, p.multiline && { minHeight: 110 }]}>
        <TextInput
          aria-label={etiket}
          placeholderTextColor="#717b95"
          {...p}
          onFocus={(e) => { setOdak(true); p.onFocus?.(e); }}
          onBlur={(e) => { setOdak(false); p.onBlur?.(e); }}
          style={[s.giris, p.multiline && { paddingTop: 12, minHeight: 108, textAlignVertical: 'top' }]}
        />
        {ek && <T b="kucuk" renk={R.soluk} style={{ paddingRight: 14 }}>{ek}</T>}
      </View>
      {hata ? <T b="kucuk" renk={R.hata}>{hata}</T> : null}
    </View>
  );
}

export function Onay({ secili, degistir, children }: { secili: boolean; degistir: () => void; children: ReactNode }) {
  return (
    <Pressable role="checkbox" aria-checked={secili} onPress={degistir} style={s.onay}>
      <Ikon name={secili ? 'checkbox' : 'square-outline'} size={24} color={R.lacivert} />
      <T b="kucuk" style={{ flex: 1 }}>{children}</T>
    </Pressable>
  );
}

const s = StyleSheet.create({
  dugme: { minHeight: 48, borderRadius: 8, borderWidth: 1, paddingHorizontal: 20, paddingVertical: 10, flexDirection: 'row', gap: 9, alignItems: 'center', justifyContent: 'center' },
  secim: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hap: { minHeight: 44, paddingHorizontal: 16, borderRadius: 8, borderWidth: 1, borderColor: '#c3cbde', backgroundColor: '#fff', justifyContent: 'center' },
  alan: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: '#a9b4cd', borderRadius: 8, backgroundColor: '#fff' },
  giris: { flex: 1, minWidth: 0, minHeight: 48, paddingHorizontal: 14, fontFamily: F.n, fontSize: 17, color: R.yazi, ...(Platform.OS === 'web' ? { outlineStyle: 'none' } as object : null) },
  onay: { flexDirection: 'row', gap: 10, alignItems: 'flex-start', minHeight: 44, paddingVertical: 8 },
});
