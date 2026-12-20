import os,re
from playwright.sync_api import sync_playwright, expect

with sync_playwright() as w:
    b=w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    p=b.new_page(viewport={'width':1440,'height':930})
    p.set_default_timeout(5500)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('console',lambda msg:errors.append(msg.text) if msg.type=='error' else None)
    el=p.locator
    def go(path):
        p.goto('http://localhost:3000'+path)
        p.wait_for_function("document.querySelector('#__nuxt')?.__vue_app__ != null")
    def press(t):p.get_by_role('button',name=t,exact=True).first.click()
    def shot(n):
        if os.getenv('SHOT_DIR'):p.screenshot(path=os.environ['SHOT_DIR']+'/'+n+'.jpg')
    go('/kategori/kolye')
    expect(el('.trigger')).to_have_count(12)
    press('Filtrele')
    expect(el('.sort-choice')).to_have_text(['Editörün Seçimi','Fiyata Göre (Artan)','Fiyata Göre (Azalan)','En Yeniler'])
    shot('panel')
    press('Fiyata Göre (Artan)')
    p.wait_for_url('**sort=asc**')
    press('Materyal')
    el('.facet-card label').first.click()
    el('.facet-card label').nth(1).click()
    btn=el('.facet-card .show-results')
    expect(btn).to_have_text(re.compile(r'.*\([0-9]+\)'))
    preview=int(re.search(r'\d+',btn.inner_text()).group())
    shot('choices')
    btn.click()
    expect(el('.result-head span')).to_have_text(f'({preview} sonuç)')
    assert 'sort=asc' in p.url
    p.reload()
    expect(el('.refine-chips button:not(.clear)')).to_have_count(3)
    press('Tümünü temizle')
    expect(el('.result-head span')).to_have_text('(31 sonuç)')
    print('OK çoklu materyal, sayı, sıralama, yenileme ve temizleme')
    p.set_viewport_size({'width':390,'height':844})
    press('Filtrele')
    shot('mobile')
    el('.filter-sheet').get_by_text('Taş Rengi',exact=True).click()
    el('.filter-sheet label').filter(has_text='Mavi').first.click()
    expect(el('.filter-sheet .show-results')).to_contain_text('(2)')
    el('.filter-sheet .show-results').click()
    expect(el('.tile')).to_have_count(2)
    press('Filtrele')
    press('Fiyata Göre (Azalan)')
    p.wait_for_url('**sort=desc**')
    assert 'stoneColor=Mavi' in p.url
    print('OK mobil filtre, azalan fiyat ve seçimi koruma')
    go('/kategori/bileklik')
    expect(el('.trigger')).to_have_count(11)
    assert not errors,errors
    print('OK kategoriye özel filtreler, konsol')
    b.close()
