import { Link } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { Alan, Dugme, Ikon, Onay, T } from './ui';
import { useDepo, type Talep } from '@/lib/depo';
import { R, whatsapp } from '@/lib/marka';
import { supabase } from '@/lib/supabase';

/** Veritabanı bağlıysa talep ofis ekranına düşer; değilse WhatsApp'ta hazır mesaj açılır. */
export function TalepFormu({ tur, konu, ek, mesajEtiketi = 'Mesajınız (isteğe bağlı)', dugme = 'Gönder' }: {
  tur: Talep['tur']; konu: string; ek?: string; mesajEtiketi?: string; dugme?: string;
}) {
  const { talepGonder } = useDepo();
  const [ad, setAd] = useState('');
  const [telefon, setTelefon] = useState('');
  const [mesaj, setMesaj] = useState('');
  const [onay, setOnay] = useState(false);
  const [hata, setHata] = useState<{ ad?: string; telefon?: string; onay?: string; genel?: string }>({});
  const [durum, setDurum] = useState<'bos' | 'gidiyor' | 'tamam'>('bos');

  const gonder = async () => {
    const h: typeof hata = {};
    if (ad.trim().length < 2) h.ad = 'Adınızı yazın.';
    const rakamlar = telefon.replace(/\D/g, '').replace(/^(90|0)/, '');
    if (rakamlar.length !== 10) h.telefon = 'Telefonu 05xx xxx xx xx biçiminde yazın.';
    if (!onay) h.onay = 'Sizi arayabilmemiz için onay gerekiyor.';
    setHata(h);
    if (Object.keys(h).length) return;
    const tam = [konu, ek, mesaj.trim()].filter(Boolean).join('\n');
    setDurum('gidiyor');
    try {
      if (supabase) await talepGonder({ tur, ad: ad.trim(), telefon: `0${rakamlar}`, mesaj: tam });
      else await whatsapp(`Merhaba, ben ${ad.trim()} (0${rakamlar}).\n${tam}`);
      setDurum('tamam');
    } catch (e) {
      setHata({ genel: supabase ? (e as Error).message : 'WhatsApp açılamadı. Bizi telefonla arayabilirsiniz.' });
      setDurum('bos');
    }
  };

  if (durum === 'tamam')
    return (
      <View role="status" style={{ gap: 12, alignItems: 'flex-start' }}>
        <Ikon name="checkmark-circle" size={40} color={R.basari} />
        <T b="b3">{supabase ? 'Talebiniz bize ulaştı' : 'Mesajınız WhatsApp’ta hazır'}</T>
        <T renk={R.soluk}>{supabase ? 'En kısa sürede sizi arayacağız.' : 'Bize ulaşması için WhatsApp’ta gönder düğmesine basın.'}</T>
        <Dugme tip="cizgi" onPress={() => { setMesaj(''); setDurum('bos'); }}>Forma dön</Dugme>
      </View>
    );
  return (
    <View style={{ gap: 16 }}>
      <Alan etiket="Adınız" value={ad} onChangeText={setAd} hata={hata.ad} autoComplete="name" maxLength={80} />
      <Alan etiket="Telefonunuz" value={telefon} onChangeText={setTelefon} hata={hata.telefon} keyboardType="phone-pad" autoComplete="tel" placeholder="05xx xxx xx xx" maxLength={20} />
      <Alan etiket={mesajEtiketi} value={mesaj} onChangeText={setMesaj} multiline maxLength={1000} />
      <View>
        <Onay secili={onay} degistir={() => setOnay(!onay)}>
          Bilgilerimin bu talep için kullanılmasını ve aranmayı kabul ediyorum. <Link href="/gizlilik" style={{ textDecorationLine: 'underline', color: R.lacivert }}>Aydınlatma metni</Link>
        </Onay>
        {hata.onay ? <T b="kucuk" renk={R.hata}>{hata.onay}</T> : null}
      </View>
      {hata.genel ? <T b="kucuk" renk={R.hata}>{hata.genel}</T> : null}
      <Dugme tip="lacivert" ikon={supabase ? 'send' : 'logo-whatsapp'} onPress={gonder} devreDisi={durum === 'gidiyor'}>
        {durum === 'gidiyor' ? 'Gönderiliyor' : supabase ? dugme : 'WhatsApp’tan gönder'}
      </Dugme>
    </View>
  );
}
