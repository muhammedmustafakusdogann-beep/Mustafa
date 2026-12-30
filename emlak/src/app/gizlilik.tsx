import { View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { T } from '@/components/ui';
import { OFIS } from '@/lib/marka';
import { supabase } from '@/lib/supabase';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('Gizlilik ve KVKK', 'Kişisel verilerin işlenmesine ilişkin aydınlatma metni.');

const MADDELER: [string, string][] = [
  ['Veri sorumlusu', `${OFIS.ad}, ${OFIS.bolge}. Telefon: ${OFIS.telefon}. Taşınmaz Ticareti Yetki Belgesi No: ${OFIS.yetkiBelgesi}.`],
  ['Hangi bilgileri alıyoruz', 'Formlara yazdığınız adınız, telefonunuz, mesajınız ve değerleme için verdiğiniz mülk bilgileri. Kimlik numarası ya da ödeme bilgisi istemiyoruz.'],
  ['Neden alıyoruz', 'Talebinize dönmek, randevu ayarlamak ve mülkünüzü değerlendirmek için. Dayanağı, sizin talebiniz üzerine bir sözleşmenin kurulması ve açık rızanızdır (KVKK madde 5).'],
  ['Nerede duruyor, kiminle paylaşılıyor', supabase
    ? 'Talepler, yalnızca ofis yetkililerinin girebildiği bir bulut veritabanında saklanır. Veritabanı sunucusu yurt dışında olabilir. Bilgileriniz reklam için üçüncü kişilere verilmez.'
    : 'Formu gönderdiğinizde mesaj sizin WhatsApp hesabınızdan bize iletilir; site bu bilgileri ayrıca saklamaz. WhatsApp’ın kendi gizlilik koşulları geçerlidir. Bilgileriniz reklam için üçüncü kişilere verilmez.'],
  ['Favoriler', 'Beğendiğiniz ilanlar yalnızca kendi cihazınızda tutulur, bize gelmez. Site izleme ya da reklam çerezi kullanmaz.'],
  ['Haklarınız', `Bilgilerinize erişmek, düzeltilmesini ya da silinmesini istemek ve rızanızı geri çekmek için ${OFIS.telefon} numarasından bize ulaşabilirsiniz (KVKK madde 11). Yanıtımızdan memnun kalmazsanız Kişisel Verileri Koruma Kurulu’na başvurabilirsiniz.`],
];

export default function Gizlilik() {
  return (
    <Sayfa geri="/">
      <Baslik baslik="Gizlilik ve KVKK aydınlatma metni" />
      <Ic dar style={{ paddingVertical: 36, gap: 26 }}>
        {MADDELER.map(([b, m]) => <View key={b} style={{ gap: 4 }}><T b="b3" seviye={2}>{b}</T><T>{m}</T></View>)}
      </Ic>
    </Sayfa>
  );
}
