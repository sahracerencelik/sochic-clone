import express from 'express';
import cors from 'cors';
import { readFileSync } from 'node:fs';
const read = (name) =>
  JSON.parse(
    readFileSync(new URL('./data/' + name + '.json', import.meta.url)),
  );
const app = express(),
  products = read('products'),
  navigation=read('navigation'),
  campaigns = read('campaigns');
app.use(cors({ origin: /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/ }));
const norm = (s) =>
  String(s)
    .toLocaleLowerCase('tr')
    .replaceAll('ı', 'i')
    .normalize('NFD')
    .replace(/\p{M}/gu, '');
const price = (p) => (p.price * (100 - p.discount)) / 100;
function inSection(p,query){
 return !query.tur || navigation[p.category]?.some(g=>g.label===query.tur&&g.images.includes(p.img))
}
app.get('/studio',(_,res)=>res.json([87,88,89,90,91,92].map(img=>products.find(p=>p.img===img))));
function list(req, res) {
  const {
    q = '',
    category,
    brand,
    material,
    collection,
    campaign,
    min = 0,
    max = 1e7,
    sort,
    page = '1',
    limit = '12',
  } = req.query;
  if (
    ![page, limit].every((v) => /^\d+$/.test(v) && +v > 0) ||
    limit > 200 ||
    !(+max >= +min)
  )
    return res.status(400).json({ error: 'Aralık veya sayfa geçersiz' });
  const tags = ['occasion', 'recipient', 'tone', 'model'];
  let rows = products.filter(
    (p) =>
      norm(p.name + ' ' + p.material + ' ' + p.collection).includes(
        norm(q).trim(),
      ) &&
      (!category || category === p.category) && inSection(p,req.query) &&
      tags.every((k) => !req.query[k] || req.query[k] === p[k]) &&
      (!req.query.size || p.sizes.includes(req.query.size)) &&
      (!req.query.sale || p.discount > 0) &&
      (!brand || brand === p.brand) &&
      (!material || p.material === material) &&
      (!collection || p.collection === collection) &&
      (!campaign ||
        (campaign === 'online-ozel'
          ? p.discount
          : campaigns.includes(campaign) &&
            (p.id + campaigns.indexOf(campaign)) % 5 === 0)) &&
      price(p) >= +min &&
      price(p) <= +max,
  );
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
  const rows = products.filter((p) =>
    inSection(p,req.query)&&['category', 'brand', 'collection'].every(
      (k) => !req.query[k] || req.query[k] === p[k],
    ),
  );
  const tags = [
    'occasion',
    'recipient',
    'collection',
    'material',
    'tone',
    'model',
    'brand',
    'size',
  ];
  res.json(
    Object.fromEntries(
      tags.map((k) => [
        k,
        [...new Set(rows.flatMap((p) => (k === 'size' ? p.sizes : [p[k]])))],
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
