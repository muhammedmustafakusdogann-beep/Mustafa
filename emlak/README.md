# CB Safir: internet sitesi ve uygulama

Coldwell Banker Safir Gayrimenkul'ün (Malatya) sitesi ve telefon uygulaması aynı koddan çıkar: Expo (React Native) + Expo Router, isteğe bağlı Supabase veritabanı.

## Çalıştırma

```
npm install
npx expo start --web        # bilgisayarda aç
npx tsc --noEmit            # tür denetimi
```

## Yayınlama (Expo Hosting, `mkfitness` hesabı, `cb-safir-emirekici` projesi)

Site adresi sunucuda çalışırken okunur, bu yüzden komut satırına değil `.env.local` dosyasına yazılır:

```
EXPO_PUBLIC_SITE_URL=https://cb-safir-emirekici--onizleme.expo.app
```

```
npx expo export --platform web
npx eas-cli@latest deploy --alias onizleme   # önizleme: bağlantıyı bilen açar, Google'a kapalı
```

Asıl yayında `.env.local` içindeki adres `https://cb-safir-emirekici.expo.app` olur, `EXPO_PUBLIC_YAYIN=1` eklenir ve `deploy --prod` kullanılır.

## Ayarlar

| Ne | Nerede |
| --- | --- |
| Telefon, adres, yetki belgesi | `src/lib/marka-sade.ts` |
| Yerleşik ilanlar | `src/lib/ilanlar.ts` (veritabanı bağlanınca kullanılmaz) |
| Veritabanı kurulumu | `supabase/kurulum.sql` |
| Veritabanı bağlantısı | `.env.local`: `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY` (yalnızca "publishable/anon" anahtar) |

Veritabanı bağlı değilken formlar WhatsApp'ta hazır mesaj açar, ofis ekranındaki değişiklikler yalnızca o cihazda kalır.
