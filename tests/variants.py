"""Aynı ölçüde iki rengi ve yeni filtreleri yerel katalogda doğrular."""
import os
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as w:
    browser = w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    p = browser.new_page()
    p.set_default_timeout(8000)
    def open_path(path):
        p.goto('http://localhost:3000' + path)
        p.wait_for_function("document.querySelector('#__nuxt')?.__vue_app__ != null")

    open_path('/kategori/kolye')
    p.get_by_role('button', name='Filtrele', exact=True).click()
    p.locator('.filter-sheet').get_by_text('Model',exact=True).click()
    p.locator('.filter-sheet').get_by_text('Yonca',exact=True).click()
    p.locator('.filter-sheet .show-results').click()
    p.wait_for_url('**model=Yonca**')
    p.get_by_role('button',name='Materyal Rengi',exact=True).click()
    p.locator('.facet-card').get_by_text('Sarı',exact=True).click()
    p.locator('.facet-card .show-results').click()
    expect(p.locator('.tile')).to_have_count(2)
    for title in p.locator('.tile h3').all_text_contents():
        assert 'Yonca' in title, title
    print('OK model ve materyal rengi')
    open_path('/urun/1')
    for i, name in enumerate(['Gümüş', 'Sarı Altın Kaplama'], 1):
        p.get_by_role('button', name=name, exact=True).click()
        p.get_by_role('button', name='Sepete Ekle').click()
        expect(p.locator('.drawer .bagline')).to_have_count(i)
        p.keyboard.press('Escape')
    open_path('/sepet')
    expect(p.locator('.bagline')).to_have_count(2)
    expect(p.locator('.bagline').first).to_contain_text('Gümüş')
    expect(p.locator('.bagline').last).to_contain_text('Altın Kaplama')
    print('OK renklerin ayrı satırlarda kalması')
    browser.close()
