import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Alan, Secim, T, useGenis } from '@/components/ui';
import { TAPU_HARCI, kiraGetirisi, taksit } from '@/lib/hesap';
import { ondalik, rakam, sayi, tl } from '@/lib/ilanlar';
import { F, R } from '@/lib/marka';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('Kredi ve masraf hesaplama', 'Konut kredisi taksiti, tapu harcı ve kira getirisi hesaplama.');

const VADE = ['36', '60', '84', '120'] as const;

export default function Hesapla() {
  const genis = useGenis();
  const [fiyat, setFiyat] = useState('3.000.000');
  const [pesinat, setPesinat] = useState('1.500.000');
  const [faiz, setFaiz] = useState('');
  const [vade, setVade] = useState<(typeof VADE)[number]>('120');
  const [kira, setKira] = useState('');
  const para = (set: (s: string) => void) => (v: string) => set(rakam(v) ? sayi(rakam(v)) : '');

  const f = rakam(fiyat), kredi = Math.max(0, f - rakam(pesinat)), oran = ondalik(faiz), ay = Number(vade);
  const aylik = faiz.trim() ? taksit(kredi, oran, ay) : 0;
  const getiri = kiraGetirisi(f, rakam(kira));

  return (
    <Sayfa>
      <Baslik baslik="Hesaplama" metin="Mülkün fiyatını bir kez yazın; taksit, tapu harcı ve kira getirisi birlikte hesaplansın." />
      <Ic style={{ paddingVertical: 32, gap: genis ? 48 : 32, flexDirection: genis ? 'row' : 'column' }}>
        <View style={{ flex: genis ? 1 : undefined, gap: 18 }}>
          <Alan etiket="Mülkün fiyatı" value={fiyat} onChangeText={para(setFiyat)} keyboardType="number-pad" ek="TL" maxLength={14} />
          <Alan etiket="Peşinat" value={pesinat} onChangeText={para(setPesinat)} keyboardType="number-pad" ek="TL" maxLength={14}
            hata={f > 0 && rakam(pesinat) > f ? 'Peşinat fiyattan büyük olamaz.' : undefined} />
          <Alan etiket="Bankanın aylık faizi" value={faiz} onChangeText={setFaiz} keyboardType="decimal-pad" ek="%" placeholder="Bankanızdan aldığınız oran" maxLength={5} />
          <View style={{ gap: 8 }}>
            <T b="kucuk" style={{ fontFamily: F.o }}>Vade</T>
            <Secim acik="Vade" deger={vade} sec={setVade} secenekler={VADE.map((v) => [v, `${v} ay`])} />
          </View>
          <Alan etiket="Aylık kira (getiri hesabı için)" value={kira} onChangeText={para(setKira)} keyboardType="number-pad" ek="TL" maxLength={12} />
        </View>
        <View style={{ flex: genis ? 1.15 : undefined, gap: 0 }}>
          <View style={s.ana}>
            <T renk="#cfd8ec">Aylık taksit</T>
            <T b="dev" seviye={0} renk={R.altin} style={!genis && { fontSize: 38, lineHeight: 44 }}>{aylik ? tl(aylik) : 'Faiz oranını yazın'}</T>
            <View style={s.ikili}>
              <Deger ad="Kredi tutarı" d={tl(kredi)} acik />
              <Deger ad="Toplam geri ödeme" d={aylik ? tl(aylik * ay) : '–'} acik />
              <Deger ad="Toplam faiz" d={aylik ? tl(aylik * ay - kredi) : '–'} acik />
            </View>
          </View>
          <View style={s.bolum}>
            <T b="b3" seviye={2}>Tapu harcı</T>
            <View style={s.ikili}>
              <Deger ad="Alıcı öder (%2)" d={tl(f * TAPU_HARCI)} />
              <Deger ad="Satıcı öder (%2)" d={tl(f * TAPU_HARCI)} />
            </View>
          </View>
          <View style={s.bolum}>
            <T b="b3" seviye={2}>Kira getirisi</T>
            {getiri ? (
              <View style={s.ikili}>
                <Deger ad="Kendini ödeme süresi" d={`${getiri.yil.toFixed(1).replace('.', ',')} yıl`} />
                <Deger ad="Yıllık brüt getiri" d={`%${getiri.oran.toFixed(1).replace('.', ',')}`} />
              </View>
            ) : <T renk={R.soluk}>Aylık kirayı yazınca burada görünür.</T>}
          </View>
          <T b="kucuk" renk={R.soluk} style={{ paddingTop: 18 }}>
            Sonuçlar bilgi içindir. Dosya, ekspertiz ve sigorta giderleri ile tapu döner sermaye ücreti dahil değildir. Kesin tutar için bankanıza ve tapu müdürlüğüne danışın.
          </T>
        </View>
      </Ic>
    </Sayfa>
  );
}

function Deger({ ad, d, acik }: { ad: string; d: string; acik?: boolean }) {
  return (
    <View style={{ flexGrow: 1, minWidth: 130 }}>
      <T b="b3" renk={acik ? '#fff' : R.lacivert}>{d}</T>
      <T b="kucuk" renk={acik ? '#b9c4dd' : R.soluk}>{ad}</T>
    </View>
  );
}

const s = StyleSheet.create({
  ana: { backgroundColor: R.lacivert, borderRadius: 12, padding: 24, gap: 6 },
  ikili: { flexDirection: 'row', flexWrap: 'wrap', gap: 14, paddingTop: 10 },
  bolum: { paddingVertical: 22, borderBottomWidth: 1, borderColor: R.cizgi, gap: 4 },
});
