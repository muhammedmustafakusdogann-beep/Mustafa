import { Jost_400Regular } from '@expo-google-fonts/jost/400Regular';
import { Jost_500Medium } from '@expo-google-fonts/jost/500Medium';
import { Jost_600SemiBold } from '@expo-google-fonts/jost/600SemiBold';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { DepoSaglayici } from '@/lib/depo';
import { R } from '@/lib/marka';

SplashScreen.preventAutoHideAsync();

export default function Kok() {
  const [yuklendi, hata] = useFonts({ Jost_400Regular, Jost_500Medium, Jost_600SemiBold, ...Ionicons.font });
  const hazir = yuklendi || !!hata;
  useEffect(() => {
    if (!hazir) return;
    SplashScreen.hideAsync();
    if (Platform.OS === 'web') document.documentElement.classList.add('hazir');
  }, [hazir]);
  if (!hazir && Platform.OS !== 'web') return null;
  return (
    <DepoSaglayici>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: R.zemin }, animation: Platform.OS === 'web' ? 'none' : 'default' }}>
        {['index', 'ilanlar/index', 'favoriler', 'hesapla', 'iletisim'].map((n) => (
          <Stack.Screen key={n} name={n} options={{ animation: 'none' }} />
        ))}
      </Stack>
    </DepoSaglayici>
  );
}
