import express from 'express';
import cors from 'cors';
import { readFileSync } from 'node:fs';
const read = (name) =>
  JSON.parse(
    readFileSync(new URL('./data/' + name + '.json', import.meta.url)),
  );
const app = express(),
  products = read('products').map(describe),
  navigation = read('navigation'),
  campaigns = read('campaigns');
app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
const norm = (s) =>
  String(s)
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
const price = (p) => (p.price * (100 - p.discount)) / 100;
// Yerel katalogdaki taş ve ürün özellikleri. Aynı modelin kaplama seçenekleri bu bilgileri paylaşır.
function describe(p) {
  const stoneGroups = [
    ['İnci', 'Beyaz', [4, 6, 68, 72, 82, 126, 139]],
    ['Oniks', 'Siyah', [42, 48, 53, 78]],
    ['Kaplan Gözü', 'Kahverengi', [79]],
    ['Turkuaz', 'Mavi', [99, 112, 122]],
    ['Zümrüt', 'Yeşil', [76, 104, 116, 133]],
    ['Safir', 'Mavi', [103, 127, 134]],
    ['Yakut', 'Kırmızı', [102, 124, 128]],
    ['Ay Taşı', 'Beyaz', [130]],
    ['Mozanit', 'Beyaz', [9]],
    [
      'Zirkon',
      'Beyaz',
      [
        3, 7, 8, 10, 11, 12, 15, 55, 63, 66, 70, 75, 81, 85, 94, 100, 107, 110,
        121, 125, 129, 140,
      ],
    ],
  ];
  const [stone, stoneColor] =
    p.category === 'pirlanta'
      ? ['Laboratuvar Pırlantası', 'Beyaz']
      : stoneGroups.find(([, , ids]) => ids.includes(p.img)) || ['Taşsız', ''];
  const kind =
    [
      'Kolye',
      'Bileklik',
      'Yüzük',
      'Küpe',
      'Tesbih',
      'Kol Düğmesi',
      'Takı Seti',
      'Broş',
      'Saat',
      'Charm',
      'Anahtarlık',
      'Piercing',
      'Vücut Zinciri',
    ].find((t) => p.name.includes(t)) || 'Mücevher Kutusu';
  const gender =
    p.category === 'erkek'
      ? 'Erkek'
      : p.img === 86
        ? 'Çocuk'
        : [80, 84, 20, 21, 22].includes(p.img)
          ? 'Unisex'
          : 'Kadın';
  return {
    ...p,
    kind,
    gender,
    stone,
    stoneColor,
    theme: p.model.includes(kind) ? p.model : p.model + ' ' + kind,
    length: kind === 'Kolye' ? p.sizes.filter((s) => s !== 'Standart') : [],
  };
}
function inSection(p, query) {
  return (
    !query.tur ||
    navigation[p.category]?.some(
      (g) => g.label === query.tur && g.images.includes(p.img),
    )
  );
}
app.get('/studio', (_, res) =>
  res.json(
    [87, 88, 89, 90, 91, 92].map((img) => products.find((p) => p.img === img)),
  ),
);
const attributes = [
  'category',
  'gender',
  'occasion',
  'recipient',
  'collection',
  'length',
  'material',
  'tone',
  'stone',
  'stoneColor',
  'theme',
  'kind',
  'model',
  'brand',
  'size',
];
function values(p, k) {
  const v = k === 'size' ? p.sizes : p[k];
  return Array.isArray(v) ? v : [v];
}
function matching(query) {
  const { q = '', campaign, min = 0, max = 1e7 } = query;
  const terms = attributes
    .filter((k) => query[k])
    .map((k) => [k, String(query[k]).split('|')]);
  const phrase = norm(q).trim();
  return products.filter(
    (p) =>
      inSection(p, query) &&
      norm(p.name + ' ' + p.material + ' ' + p.collection).includes(phrase) &&
      terms.every(([k, wanted]) =>
        values(p, k).some((v) => wanted.includes(v)),
      ) &&
      (!query.sale || p.discount > 0) &&
      (!campaign ||
        (campaign === 'online-ozel'
          ? p.discount
          : campaigns.includes(campaign) &&
            (p.id + campaigns.indexOf(campaign)) % 5 === 0)) &&
      price(p) >= +min &&
      price(p) <= +max,
  );
}
function list(req, res) {
  const { sort, page = '1', limit = '12', min = 0, max = 1e7 } = req.query;
  if (
    ![page, limit].every((v) => /^[0-9]+$/.test(v) && +v > 0) ||
    limit > 200 ||
    !(+max >= +min)
  )
    return res.status(400).json({ error: 'Aralık veya sayfa geçersiz' });
  const rows = matching(req.query);
  if (sort === 'asc' || sort === 'desc')
    rows.sort((a, b) => (price(a) - price(b)) * (sort === 'asc' ? 1 : -1));
  if (sort === 'new') rows.reverse();
  if (sort === 'rating') rows.sort((a, b) => b.rating - a.rating);
  res.json({
    items: rows.slice((page - 1) * limit, page * limit),
    total: rows.length,
  });
}
const missing = (_, res) => res.status(404).json({ error: 'Kayıt bulunamadı' });
app.get('/facets', (req, res) => {
  const rows = matching(req.query);
  res.json(
    Object.fromEntries(
      attributes.map((k) => [
        k,
        [...new Set(rows.flatMap((p) => values(p, k)).filter(Boolean))].sort(
          (a, b) => a.localeCompare(b, 'tr', { numeric: true }),
        ),
      ]),
    ),
  );
});
app.get('/products', list);
app.get('/search', list);
app.get('/suggestions', (req, res) =>
  res.json(
    products
      .filter((p) => norm(p.name).includes(norm(req.query.q || '')))
      .slice(0, 5),
  ),
);
app.get('/products/:id', (req, res) => {
  const p = products.find((x) => x.id === +req.params.id);
  return p ? res.json(p) : missing(req, res);
});
app.get('/products/:id/similar', (req, res) => {
  const p = products.find((x) => x.id === +req.params.id);
  return p
    ? res.json(
        products
          .filter((x) => x.category === p.category && x !== p)
          .slice(0, 4),
      )
    : missing(req, res);
});
for (const table of [
  'categories',
  'brands',
  'campaigns',
  'banners',
  'shops',
  'collections',
])
  app.get('/' + table, (_, res) => res.json(read(table)));
app.get('/shops/:id', (req, res) => {
  const shop = read('shops').find((x) => x.id === +req.params.id);
  return shop ? res.json(shop) : missing(req, res);
});
app.get('/menu', (_, res) =>
  res.json({
    categories: read('categories'),
    brands: read('brands'),
    collections: read('collections'),
    campaigns,
  }),
);
app.use(missing);
app.listen(3001, '127.0.0.1', () =>
  console.log('Katalog http://127.0.0.1:3001'),
);
