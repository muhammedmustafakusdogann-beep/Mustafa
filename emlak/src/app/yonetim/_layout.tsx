import type { Session } from '@supabase/supabase-js';
import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { View } from 'react-native';

import { Baslik, Ic, Sayfa } from '@/components/sayfa';
import { Alan, Dugme, T } from '@/components/ui';
import { useDepo } from '@/lib/depo';
import { R } from '@/lib/marka';
import { supabase } from '@/lib/supabase';

/** Ofis ekranları: veritabanı bağlıysa giriş ister. Asıl koruma veritabanındaki güvenlik kurallarındadır. */
export default function YonetimKapisi() {
  const { yenile } = useDepo();
  const [oturum, setOturum] = useState<Session | null | undefined>(supabase ? undefined : null);
  const [yonetici, setYonetici] = useState<boolean | null>(null);
  const kimlik = oturum?.user.id;

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setOturum(data.session));
    const { data } = supabase.auth.onAuthStateChange((_, o) => setOturum(o));
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!supabase || !kimlik) return;
    supabase.rpc('yonetici_mi').then(({ data }) => { setYonetici(!!data); void yenile(); });
  }, [kimlik, yenile]);

  if (!supabase || (oturum && yonetici)) return <Stack screenOptions={{ headerShown: false, animation: 'none' }} />;
  return (
    <Sayfa geri="/" altBilgi={false}>
      <Baslik baslik="Ofis girişi" />
      <Ic dar style={{ paddingVertical: 36 }}>
        {oturum === undefined || (oturum && yonetici === null) ? <T renk={R.soluk}>Kontrol ediliyor…</T>
          : oturum ? (
            <View style={{ gap: 14, alignItems: 'flex-start' }}>
              <T>Bu hesabın ofis yetkisi yok.</T>
              <Dugme tip="cizgi" onPress={() => { setYonetici(null); void supabase!.auth.signOut(); }}>Çıkış yap</Dugme>
            </View>
          ) : <Giris />}
      </Ic>
    </Sayfa>
  );
}

function Giris() {
  const [eposta, setEposta] = useState('');
  const [sifre, setSifre] = useState('');
  const [hata, setHata] = useState('');
  const [bekle, setBekle] = useState(false);
  const gir = async () => {
    setBekle(true);
    const { error } = await supabase!.auth.signInWithPassword({ email: eposta.trim(), password: sifre });
    setBekle(false);
    setHata(error ? 'Giriş yapılamadı. E-posta ve şifreyi kontrol edin.' : '');
  };
  return (
    <View style={{ gap: 16, maxWidth: 420 }}>
      <Alan etiket="E-posta" value={eposta} onChangeText={setEposta} autoComplete="email" keyboardType="email-address" autoCapitalize="none" />
      <Alan etiket="Şifre" value={sifre} onChangeText={setSifre} secureTextEntry autoComplete="current-password" onSubmitEditing={gir} />
      {hata ? <T b="kucuk" renk={R.hata}>{hata}</T> : null}
      <Dugme tip="lacivert" onPress={gir} devreDisi={bekle || !eposta || !sifre}>Giriş yap</Dugme>
    </View>
  );
}
