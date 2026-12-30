/** Eşit taksitli kredi. Konut kredisinde KKDF ve BSMV alınmadığı için eklenmez. */
export function taksit(anapara: number, aylikFaizYuzde: number, ay: number) {
  if (anapara <= 0 || ay <= 0) return 0;
  const r = aylikFaizYuzde / 100;
  return r === 0 ? anapara / ay : (anapara * r) / (1 - (1 + r) ** -ay);
}

/** Tapu harcı: alıcı %2 + satıcı %2 */
export const TAPU_HARCI = 0.02;

export function kiraGetirisi(fiyat: number, kira: number) {
  if (fiyat <= 0 || kira <= 0) return null;
  return { yil: fiyat / (kira * 12), oran: ((kira * 12) / fiyat) * 100 };
}
