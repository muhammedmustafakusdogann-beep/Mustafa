import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { IlanIzgara } from '@/components/ilan-kart';
import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Alan, Dugme, Secim, T, useGenis } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { ISLEM, TUR, rakam, sade, sayi, varOlanIslemler, type Islem, type Tur } from '@/lib/ilanlar';
import { R, whatsapp } from '@/lib/marka';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('İlanlar', 'Malatya’da satılık, kiralık ve kat karşılığı güncel ilanlar.');

type Sira = 'yeni' | 'ucuz' | 'pahali';

export default function Ilanlar() {
  const genis = useGenis();
  const { ilanlar, yukleniyor, hata, yenile } = useDepo();
  const p = useLocalSearchParams<{ islem?: Islem; tur?: Tur; q?: string }>();
  const [enCok, setEnCok] = useState('');
  const [acik, setAcik] = useState(false);
  const [sira, setSira] = useState<Sira>('yeni');
  const sec = (d: Record<string, string | undefined>) => router.setParams(d);

  const aranan = sade(p.q ?? '').split(/\s+/).filter(Boolean);
  const sinir = rakam(enCok);
  const liste = ilanlar.filter((i) => {
    const metin = sade([i.baslik, i.ilce, i.bolge, i.oda, i.ilanNo, ISLEM[i.islem], TUR[i.tur]].join(' '));
    return i.yayinda && (!p.islem || i.islem === p.islem) && (!p.tur || i.tur === p.tur) &&
      (!sinir || (i.fiyat !== null && i.fiyat <= sinir)) && aranan.every((k) => metin.includes(k));
  });
  // Fiyatı yazılmayanlar sıralamada sona kalır
  if (sira !== 'yeni')
    liste.sort((a, b) => (a.fiyat === null ? 1 : b.fiyat === null ? -1 : sira === 'ucuz' ? a.fiyat - b.fiyat : b.fiyat - a.fiyat));
  const islemler = varOlanIslemler(ilanlar);
  const turler = (Object.entries(TUR) as [Tur, string][]).filter(([k]) => ilanlar.some((i) => i.yayinda && i.tur === k));
  const suzgec = !!(p.islem || p.tur || p.q || sinir);
  const temizle = () => { setEnCok(''); sec({ islem: undefined, tur: undefined, q: undefined }); };

  const ayrinti = genis || acik;

  return (
    <Sayfa>
      <Baslik baslik="İlanlar" />
      <View style={{ backgroundColor: R.panel }}>
        <Ic style={{ paddingVertical: 20, gap: 14 }}>
          <View style={{ flexDirection: genis ? 'row' : 'column', gap: 14 }}>
            <Alan etiket="Ara" value={p.q ?? ''} onChangeText={(q) => sec({ q: q || undefined })} placeholder="Mahalle, semt, oda sayısı" style={genis ? { flex: 2 } : undefined} />
            {ayrinti && <Alan etiket="En yüksek fiyat" value={enCok} onChangeText={(v) => setEnCok(rakam(v) ? sayi(rakam(v)) : '')} keyboardType="number-pad" placeholder="Sınır yok" ek="TL" style={genis ? { flex: 1 } : undefined} />}
          </View>
          {(islemler.length > 1 || p.islem) && <Secim acik="İşlem" deger={p.islem ?? 'hepsi'} sec={(k) => sec({ islem: k === 'hepsi' ? undefined : k })}
            secenekler={[['hepsi', 'Hepsi'], ...islemler]} />}
          {ayrinti && <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, justifyContent: 'space-between' }}>
            {(turler.length > 1 || p.tur) && <Secim acik="Tür" deger={p.tur ?? 'hepsi'} sec={(k) => sec({ tur: k === 'hepsi' ? undefined : k })}
              secenekler={[['hepsi', 'Her tür'], ...turler]} />}
            <Secim acik="Sıralama" deger={sira} sec={setSira} secenekler={[['yeni', 'En yeni'], ['ucuz', 'Önce ucuz'], ['pahali', 'Önce pahalı']]} />
          </View>}
          {!genis && <Dugme tip="cizgi" ikon={acik ? 'chevron-up' : 'options-outline'} onPress={() => setAcik(!acik)}>{acik ? 'Daha az seçenek' : `Fiyat ve sıralama${p.tur || sinir || sira !== 'yeni' ? ' (seçili)' : ''}`}</Dugme>}
        </Ic>
      </View>
      <Ic style={{ paddingVertical: 28, gap: 22, minHeight: 320 }}>
        {yukleniyor ? <T renk={R.soluk}>İlanlar yükleniyor…</T>
          : hata ? (
            <View style={{ gap: 14, alignItems: 'flex-start' }}><T>{hata}</T><Dugme tip="lacivert" onPress={yenile}>Yeniden dene</Dugme></View>
          ) : liste.length ? (
            <>
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 }}>
                <T b="kalin" role="status">{liste.length} ilan</T>
                {suzgec && <Dugme tip="cizgi" onPress={temizle}>Süzgeçleri temizle</Dugme>}
              </View>
              <IlanIzgara ilanlar={liste} />
            </>
          ) : (
            <View style={{ gap: 14, alignItems: 'flex-start', maxWidth: 560 }}>
              <T b="b2">Bu aramaya uyan ilan yok</T>
              <T renk={R.soluk}>Aradığınızı bize yazın, uygun bir yer çıkınca sizi arayalım.</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
                <Dugme ikon="logo-whatsapp" onPress={() => whatsapp(`Merhaba, şunu arıyorum: ${[p.islem && ISLEM[p.islem], p.tur && TUR[p.tur], p.q, sinir && `en çok ${sayi(sinir)} TL`].filter(Boolean).join(', ')}`)}>Aradığımı yaz</Dugme>
                <Dugme tip="cizgi" onPress={temizle}>Süzgeçleri temizle</Dugme>
              </View>
            </View>
          )}
      </Ic>
    </Sayfa>
  );
}
