import { View } from 'react-native';

import { IlanIzgara } from '@/components/ilan-kart';
import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Dugme, T } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { OFIS, R, whatsapp } from '@/lib/marka';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('Favorilerim', 'Beğendiğiniz ilanlar.', true);

export default function Favoriler() {
  const { ilanlar, favoriler } = useDepo();
  const liste = ilanlar.filter((i) => i.yayinda && favoriler.includes(i.id));
  return (
    <Sayfa>
      <Baslik baslik="Favorilerim" metin="Beğendiğiniz ilanlar bu cihazda saklanır, üyelik gerekmez." />
      <Ic style={{ paddingVertical: 32, gap: 24, minHeight: 320 }}>
        {liste.length ? (
          <>
            <IlanIzgara ilanlar={liste} />
            <Dugme ikon="logo-whatsapp" tip="lacivert" style={{ alignSelf: 'flex-start' }}
              onPress={() => whatsapp(`Merhaba, şu ilanları görmek istiyorum:\n${liste.map((i) => `• ${i.baslik}`).join('\n')}`)}>
              {`Hepsini ${OFIS.danisman} ile görüş`}
            </Dugme>
          </>
        ) : (
          <View style={{ gap: 14, alignItems: 'flex-start' }}>
            <T b="b2">Henüz favoriniz yok</T>
            <T renk={R.soluk}>Bir ilandaki kalbe dokunun, burada biriksin.</T>
            <Dugme href="/ilanlar" tip="lacivert">İlanlara bak</Dugme>
          </View>
        )}
      </Ic>
    </Sayfa>
  );
}
