import { Linking } from 'react-native';

import { OFIS } from './marka-sade';

export { OFIS };

export const R = {
  lacivert: '#0a1f4d',
  gece: '#071638',
  mavi: '#23407f',
  altin: '#d3ac57',
  altinAcik: '#f6e6c0',
  altinKoyu: '#7a5a12',
  yazi: '#111b36',
  soluk: '#55607c',
  cizgi: '#dde2ee',
  zemin: '#ffffff',
  panel: '#f1f4fa',
  hata: '#b3261e',
  basari: '#1d6b43',
};

export const F = { n: 'Jost_400Regular', o: 'Jost_500Medium', k: 'Jost_600SemiBold' };

export const ara = () => Linking.openURL(`tel:+${OFIS.telefonUluslararasi}`);

export const whatsapp = (mesaj: string) =>
  Linking.openURL(`https://wa.me/${OFIS.telefonUluslararasi}?text=${encodeURIComponent(mesaj)}`);
