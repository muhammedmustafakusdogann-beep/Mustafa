import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Dugme, Ikon, Secim, T } from '@/components/ui';
import { useDepo, type Talep } from '@/lib/depo';
import { ISLEM, fiyatYaz } from '@/lib/ilanlar';
import { F, R } from '@/lib/marka';
import { supabase } from '@/lib/supabase';
import { ustveri } from '@/lib/ustveri';

export const generateMetadata = async () => ustveri('Ofis', 'Ofis ekranı', true);

export default function Yonetim() {
  const { ilanlar } = useDepo();
  const [sekme, setSekme] = useState<'ilanlar' | 'talepler'>('ilanlar');
  const [talepler, setTalepler] = useState<Talep[]>([]);
  const [hata, setHata] = useState(false);
  const cek = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase.from('talepler').select('*').order('tarih', { ascending: false }).limit(200);
    setHata(!!error);
    if (data) setTalepler(data as Talep[]);
  }, []);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void cek(); }, [cek]);
  const yeni = talepler.filter((t) => t.durum === 'yeni').length;
  const isaretle = async (t: Talep) => {
    await supabase!.from('talepler').update({ durum: t.durum === 'yeni' ? 'arandi' : 'yeni' }).eq('id', t.id);
    await cek();
  };

  return (
    <Sayfa geri="/" altBilgi={false}>
      <Baslik baslik="Ofis" metin={supabase ? undefined : 'Deneme modu: burada yaptığınız değişiklikleri yalnızca bu cihazda siz görürsünüz.'} />
      <Ic style={{ paddingVertical: 24, gap: 18 }}>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
          <Secim acik="Bölüm" deger={sekme} sec={setSekme} secenekler={[['ilanlar', `İlanlar (${ilanlar.length})`], ['talepler', `Talepler${yeni ? ` (${yeni} yeni)` : ''}`]]} />
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {supabase && <Dugme tip="cizgi" onPress={() => supabase!.auth.signOut()}>Çıkış</Dugme>}
            <Dugme href="/yonetim/yeni" ikon="add">Yeni ilan</Dugme>
          </View>
        </View>
        {sekme === 'ilanlar' ? (
          <View>
            {ilanlar.map((i) => (
              <Link key={i.id} href={`/yonetim/${i.id}`} asChild>
                <Pressable role="link" style={s.satir}>
                  <Image source={i.fotolar[0]} style={{ width: 84, height: 62, borderRadius: 6, backgroundColor: R.cizgi }} contentFit="cover" />
                  <View style={{ flex: 1, gap: 1 }}>
                    <T b="kalin">{i.baslik}</T>
                    <T b="kucuk" renk={R.soluk}>{ISLEM[i.islem]} · {fiyatYaz(i)}</T>
                    <T b="kucuk" renk={i.yayinda ? R.basari : R.soluk} style={{ fontFamily: F.o }}>{i.yayinda ? 'Yayında' : 'Taslak'}{i.dogrulama ? '' : ' · EİDS bağlantısı yok'}</T>
                  </View>
                  <Ikon name="create-outline" size={22} color={R.lacivert} />
                </Pressable>
              </Link>
            ))}
          </View>
        ) : !supabase ? (
          <T renk={R.soluk} style={{ maxWidth: 560 }}>Veritabanı bağlanana kadar talepler WhatsApp’ınıza mesaj olarak gelir. Bağlanınca burada listelenir.</T>
        ) : hata ? <T renk={R.hata}>Talepler yüklenemedi. Sayfayı yenileyin.</T>
          : talepler.length === 0 ? <T renk={R.soluk}>Henüz talep yok.</T>
            : talepler.map((t) => (
              <View key={t.id} style={[s.satir, { alignItems: 'flex-start', flexWrap: 'wrap' }]}>
                <View style={{ flex: 1, minWidth: 230, gap: 2 }}>
                  <T b="kalin">{t.ad} · {t.telefon}</T>
                  <T b="kucuk" renk={R.soluk}>{new Date(t.tarih).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })}</T>
                  <T b="kucuk">{t.mesaj}</T>
                </View>
                <Dugme ikon="call" tip={t.durum === 'yeni' ? 'altin' : 'cizgi'} onPress={() => Linking.openURL(`tel:${t.telefon}`)}>Ara</Dugme>
                <Dugme tip="cizgi" onPress={() => isaretle(t)}>{t.durum === 'yeni' ? 'Arandı olarak işaretle' : 'Yeniden aç'}</Dugme>
              </View>
            ))}
      </Ic>
    </Sayfa>
  );
}

const s = StyleSheet.create({
  satir: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderColor: R.cizgi },
});
