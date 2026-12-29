import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_KEY;
const sunucu = Platform.OS === 'web' && typeof window === 'undefined';

/** Bağlantı bilgileri girilmemişse null: uygulama yerleşik ilanlarla çalışır. */
export const supabase =
  url && key
    ? createClient(url, key, {
        auth: { storage: sunucu ? undefined : AsyncStorage, persistSession: !sunucu, autoRefreshToken: !sunucu, detectSessionInUrl: false },
      })
    : null;
