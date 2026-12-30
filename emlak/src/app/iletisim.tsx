import { Linking, View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { TalepFormu } from '@/components/talep-formu';
import { Dugme, T, useGenis } from '@/components/ui';
import { OFIS, R, ara, whatsapp } from '@/lib/marka';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('İletişim', `${OFIS.danisman}, ${OFIS.ad}. Telefon: ${OFIS.telefon}`);

export default function Iletisim() {
  const genis = useGenis();
  return (
    <Sayfa>
      <Baslik baslik="İletişim" />
      <Ic style={{ paddingVertical: 36, gap: genis ? 64 : 36, flexDirection: genis ? 'row' : 'column' }}>
        <View style={{ flex: genis ? 1 : undefined, gap: 18 }}>
          <View style={{ gap: 2 }}>
            <T b="b1" seviye={0} renk={R.lacivert} selectable>{OFIS.telefon}</T>
            <T b="b3">{OFIS.danisman}</T>
            <T renk={R.soluk}>{OFIS.ad}</T>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            <Dugme ikon="call" onPress={ara}>Ara</Dugme>
            <Dugme ikon="logo-whatsapp" tip="lacivert" onPress={() => whatsapp('Merhaba, bilgi almak istiyorum.')}>WhatsApp</Dugme>
            <Dugme ikon="navigate-outline" tip="cizgi" onPress={() => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${OFIS.ad} Malatya`)}`)}>Haritada bul</Dugme>
            <Dugme ikon="open-outline" tip="cizgi" onPress={() => Linking.openURL(OFIS.magaza)}>sahibinden mağazamız</Dugme>
          </View>
          <View style={{ borderTopWidth: 2, borderColor: R.lacivert, paddingTop: 16, gap: 12 }}>
            <View><T b="kucuk" renk={R.soluk}>Ofis</T><T>{OFIS.bolge}</T></View>
            <View><T b="kucuk" renk={R.soluk}>Taşınmaz Ticareti Yetki Belgesi</T><T>No: {OFIS.yetkiBelgesi}</T></View>
          </View>
        </View>
        <View style={{ flex: genis ? 1.2 : undefined, gap: 16 }}>
          <T b="b2">Sizi arayalım</T>
          <TalepFormu tur="iletisim" konu="Beni arar mısınız?" />
        </View>
      </Ic>
    </Sayfa>
  );
}
