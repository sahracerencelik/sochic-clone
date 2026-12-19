import type { Product } from '~/types'
export const money = (n: number) =>
  n.toLocaleString('tr-TR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }) + ' TL'
export const cost = (p: Product) => (p.price * (100 - p.discount)) / 100
export const label = (s: string) =>
  s.replaceAll('-', ' ').replace(/(^| )\w/g, (x) => x.toUpperCase())
export const img = (id: string | number) => '/img/' + id + '.webp'
