import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Ikon, T, useGenis } from './ui';
import { useDepo } from '@/lib/depo';
import { ISLEM, fiyatYaz, ozellikler, type Ilan } from '@/lib/ilanlar';
import { F, R } from '@/lib/marka';

export function Kalp({ id, renk = '#fff', style }: { id: string; renk?: string; style?: object }) {
  const { favoriler, favoriDegistir } = useDepo();
  const v = favoriler.includes(id);
  return (
    <Pressable role="button" aria-pressed={v} aria-label={v ? 'Favorilerden çıkar' : 'Favorilere ekle'}
      onPress={() => favoriDegistir(id)} style={[s.kalp, style]}>
      <Ikon name={v ? 'heart' : 'heart-outline'} size={24} color={v ? R.altin : renk} />
    </Pressable>
  );
}

export function IlanKart({ i }: { i: Ilan }) {
  return (
    <View style={s.kart}>
      <Link href={`/ilanlar/${i.slug}`} asChild>
        <Pressable role="link" aria-label={`${i.baslik}, ${fiyatYaz(i)}`} style={{ flex: 1 }}>
          <Image source={i.fotolar[0]} loading="lazy" style={{ width: '100%', aspectRatio: 1.45, backgroundColor: R.cizgi }} contentFit="cover" transition={150} />
          <View style={s.etiket}><T b="kucuk" renk={R.gece} style={{ fontFamily: F.k }}>{ISLEM[i.islem]}</T></View>
          <View style={{ padding: 16, gap: 4, flex: 1 }}>
            <T b="b3" renk={R.lacivert}>{fiyatYaz(i)}</T>
            <T b="kalin" style={{ fontFamily: F.o }}>{i.baslik}</T>
            <T b="kucuk" renk={R.soluk}>{[`${i.bolge}, ${i.ilce}`, ...ozellikler(i).slice(0, 2).map(([a, d]) => (['Oda', 'Alan', 'İmar', 'Durum', 'Tür'].includes(a) ? d : `${d} ${a.toLocaleLowerCase('tr')}`))].join(' · ')}</T>
          </View>
        </Pressable>
      </Link>
      <Kalp id={i.id} style={s.kartKalp} />
    </View>
  );
}

export function IlanIzgara({ ilanlar }: { ilanlar: Ilan[] }) {
  const uc = useGenis(1000), iki = useGenis(620);
  const n = uc ? 3 : iki ? 2 : 1;
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', margin: -10 }}>
      {ilanlar.map((i) => (
        <View key={i.id} style={{ width: `${100 / n}%`, padding: 10 }}><IlanKart i={i} /></View>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  kart: { flex: 1, borderRadius: 10, overflow: 'hidden', backgroundColor: '#fff', borderWidth: 1, borderColor: R.cizgi },
  etiket: { position: 'absolute', left: 12, top: 12, backgroundColor: R.altin, borderRadius: 5, paddingHorizontal: 10, paddingVertical: 3 },
  kalp: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  kartKalp: { position: 'absolute', right: 10, top: 10, backgroundColor: 'rgba(7,22,56,.62)' },
});
