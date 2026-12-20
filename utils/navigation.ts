import links from '~/server-api/data/navigation.json';
export const categoryLinks: Record<
  string,
  { label: string; images: number[] }[]
> = links;
export function sectionUrl(category: string, label: string) {
  return '/kategori/' + category + '?tur=' + encodeURIComponent(label);
}
export const menuPhotos: Record<string, number[]> = {
  kolye: [101],
  bileklik: [60, 27],
  kupe: [28, 70],
  yuzuk: [61, 29],
  erkek: [57, 56],
  altin: [59, 60, 28, 61],
  pirlanta: [61, 59, 60, 70],
  'taki-seti': [81, 82],
  aksesuar: [84, 86],
};
export const menSections = [0, 5, 8, 11, 12, 13];
export const profileLinks = [
  ['Truck', 'Siparişlerim', '/hesap/siparisler'],
  ['Heart', 'Favorilerim', '/favoriler'],
  ['MapPin', 'Adreslerim', '/hesap/adresler'],
  ['UserRound', 'Bilgilerim', '/hesap'],
  ['LockKeyhole', 'Şifre Değiştir', '/hesap/sifre'],
  ['Star', 'Yorumlarım', '/hesap/yorumlar'],
] as const;
