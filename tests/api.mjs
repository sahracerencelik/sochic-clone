import test from 'node:test';
import assert from 'node:assert/strict';
const get = (path) => fetch('http://127.0.0.1:3001/' + path);
for (const path of [
  'products',
  'search',
  'suggestions',
  'products/1',
  'products/1/similar',
  'shops',
  'shops/1',
  'categories',
  'brands',
  'menu',
  'collections',
  'campaigns',
  'banners',
])
  test(path, async () => assert.equal((await get(path)).status, 200));
test('Filtre ve sayfalama', async () => {
  const r = await (await get('search?q=kupe&sort=asc&page=2&limit=4')).json();
  assert.equal(r.items.length, 4);
  const prices = r.items.map((x) => x.price * (100 - x.discount));
  assert.deepEqual(
    prices,
    prices.toSorted((a, b) => a - b),
  );
  assert.ok(r.items.every((x) => x.category === 'kupe'));
  assert.equal((await get('products?page=0')).status, 400);
  assert.equal((await get('products/999')).status, 404);
});
test('Kolye seçenekleri', async () => {
  const facets = await (await get('facets?category=kolye')).json();
  assert.ok(facets.model.includes('Yonca') && facets.size.includes('45 cm'));
  assert.ok(!facets.model.includes('Halka'));
});
test('Renk, model ve ölçü birlikte uygulanır', async () => {
  const { items } = await (
    await get('products?category=kolye&model=Yonca&tone=Sarı&size=45%20cm')
  ).json();
  assert.ok(
    items.length &&
      items.every(
        (x) =>
          x.model === 'Yonca' && x.tone === 'Sarı' && x.sizes.includes('45 cm'),
      ),
  );
});
test('İndirimli ürün filtresi', async () => {
  const { items } = await (await get('products?sale=1')).json();
  assert.ok(items.length && items.every((x) => x.discount > 0));
});
test('116 alt kategorinin her birinde doğru modeller listelenir', async () => {
  const { readFileSync, existsSync } = await import('node:fs');
  const all = JSON.parse(readFileSync('server-api/data/products.json', 'utf8'));
  const menus = JSON.parse(
    readFileSync('server-api/data/navigation.json', 'utf8'),
  );
  for (const p of all)
    assert.ok(existsSync('public/img/' + p.img + '.webp'), p.name);
  for (const [category, links] of Object.entries(menus)) {
    for (const { label, images } of links) {
      const expected = all.filter(
        (p) => p.category === category && images.includes(p.img),
      );
      assert.ok(expected.length, label);
      const { items } = await (
        await get(
          'products?' +
            new URLSearchParams({ category, tur: label, limit: 200 }),
        )
      ).json();
      assert.deepEqual(
        items.map((x) => x.id),
        expected.map((x) => x.id),
        label,
      );
    }
  }
});
test('Atölyede her grup için iki model bulunur', async () => {
  const data = await (await get('studio')).json();
  assert.deepEqual(
    data.map((p) => p.category),
    ['yuzuk', 'kolye', 'bileklik', 'yuzuk', 'kolye', 'bileklik'],
  );
});
