import type { Metadata } from 'expo-router/server';

import { OFIS } from './marka-sade';

const adres = process.env.EXPO_PUBLIC_SITE_URL ?? '';
/** Onaylı yayına kadar arama motorlarına kapalı: EXPO_PUBLIC_YAYIN=1 ile açılır. */
const yayin = process.env.EXPO_PUBLIC_YAYIN === '1';

/** Sayfa başlığı, Google açıklaması ve WhatsApp önizlemesi */
export function ustveri(baslik: string, aciklama: string, gizli = false): Metadata {
  const title = baslik ? `${baslik} | ${OFIS.kisa}` : `${OFIS.ad} | Malatya`;
  return {
    title,
    description: aciklama,
    robots: yayin && !gizli ? undefined : { index: false, follow: false },
    openGraph: {
      title, description: aciklama, siteName: OFIS.ad, locale: 'tr_TR', type: 'website',
      images: { url: `${adres}/paylas.jpg`, width: 1200, height: 630 },
    },
    twitter: { card: 'summary_large_image' },
  };
}
