import { useState } from 'react';
import { View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { TalepFormu } from '@/components/talep-formu';
import { Alan, Secim, T, useGenis } from '@/components/ui';
import { F, OFIS, R } from '@/lib/marka';
import { TUR, type Tur } from '@/lib/ilanlar';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('Evimi değerlendir', 'Malatya’daki evinizin, iş yerinizin ya da arsanızın değerini öğrenin.');

const ADIMLAR = [
  ['Bilgileri gönderin', 'Adres, metrekare ve oda sayısı yeterli.'],
  ['Yerinde görelim', `${OFIS.danisman} sizi arar, uygun saatte mülkü görmeye gelir.`],
  ['Fiyatı konuşalım', 'Bölgedeki benzer mülklerle karşılaştırıp gerçekçi bir satış ya da kira fiyatı söyleriz.'],
];

export default function Degerleme() {
  const genis = useGenis();
  const [amac, setAmac] = useState<'Satmak' | 'Kiralamak' | 'Merak ediyorum'>('Satmak');
  const [tur, setTur] = useState<Tur>('konut');
  const [adres, setAdres] = useState('');
  const [m2, setM2] = useState('');
  const [oda, setOda] = useState('');
  const ek = [`Amaç: ${amac}`, `Tür: ${TUR[tur]}`, adres && `Yer: ${adres}`, m2 && `Alan: ${m2} m²`, tur !== 'arsa' && oda && `Oda: ${oda}`].filter(Boolean).join('\n');
  return (
    <Sayfa geri="/">
      <Baslik baslik="Evimi değerlendir" metin="Mülkünüzü tanıtın, değerini birlikte belirleyelim." />
      <Ic style={{ paddingVertical: 36, gap: genis ? 56 : 36, flexDirection: genis ? 'row' : 'column' }}>
        <View style={{ flex: genis ? 1.3 : undefined, gap: 18 }}>
          <View style={{ gap: 8 }}><T b="kucuk" style={{ fontFamily: F.o }}>Ne yapmak istiyorsunuz?</T>
            <Secim acik="Amaç" deger={amac} sec={setAmac} secenekler={[['Satmak', 'Satmak'], ['Kiralamak', 'Kiraya vermek'], ['Merak ediyorum', 'Değerini merak ediyorum']]} /></View>
          <View style={{ gap: 8 }}><T b="kucuk" style={{ fontFamily: F.o }}>Mülk türü</T>
            <Secim acik="Mülk türü" deger={tur} sec={setTur} secenekler={Object.entries(TUR) as [Tur, string][]} /></View>
          <Alan etiket="Mahalle ve sokak" value={adres} onChangeText={setAdres} placeholder="Örneğin Tecde, Yeşilyurt" maxLength={160} />
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <Alan etiket="Alan" value={m2} onChangeText={(v) => setM2(v.replace(/\D/g, ''))} keyboardType="number-pad" ek="m²" maxLength={6} style={{ flex: 1 }} />
            {tur !== 'arsa' && <Alan etiket="Oda sayısı" value={oda} onChangeText={setOda} placeholder="3+1" maxLength={6} style={{ flex: 1 }} />}
          </View>
          <TalepFormu tur="degerleme" konu="Mülkümün değerini öğrenmek istiyorum." ek={ek} mesajEtiketi="Eklemek istedikleriniz (isteğe bağlı)" dugme="Değerleme iste" />
        </View>
        <View style={{ flex: genis ? 1 : undefined, gap: 4 }}>
          <T b="b2" style={{ paddingBottom: 10 }}>Nasıl ilerliyoruz</T>
          {ADIMLAR.map(([b, m], n) => (
            <View key={b} style={{ flexDirection: 'row', gap: 18, paddingVertical: 18, borderTopWidth: 1, borderColor: R.cizgi }}>
              <T b="b1" seviye={0} renk={R.altinKoyu} style={{ width: 32 }}>{n + 1}</T>
              <View style={{ flex: 1, gap: 2 }}><T b="b3">{b}</T><T renk={R.soluk}>{m}</T></View>
            </View>
          ))}
        </View>
      </Ic>
    </Sayfa>
  );
}
