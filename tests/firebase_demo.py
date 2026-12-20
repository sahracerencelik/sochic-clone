"""Sadece demo-chic emülatöründe iki geçici kullanıcı ile çalışır."""
import os
import uuid
from playwright.sync_api import sync_playwright, expect

assert os.environ.get('NUXT_PUBLIC_FIREBASE_PROJECT') == 'demo-chic'
assert os.environ.get('NUXT_PUBLIC_FIREBASE_EMULATOR') == 'true'
base = 'http://localhost:3000'
with sync_playwright() as w:
    b = w.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'))
    p = b.new_page()
    p.set_default_timeout(15000)
    errors = []
    p.on('pageerror', lambda e:errors.append(str(e)))
    p.on('console',lambda m:print(m.text[:220]) if m.type=='error' else None)
    def go(route):
        p.goto(base + route)
        p.wait_for_function("document.querySelector('#__nuxt')?.__vue_app__ != null")
    def press(text):
        p.get_by_role('button',name=text,exact=True).first.click()
    email = 'test-' + uuid.uuid4().hex[:9] + '@example.test'
    password = uuid.uuid4().hex
    def signup(mail):
        go('/kayit')
        for field, value in zip(p.locator('main input').all(), ['Deneme Üye', mail, password]):
            field.fill(value)
        press('Üye Ol')
        p.wait_for_url(base + '/hesap')
    def logout():
        go('/hesap')
        press('Çıkış Yap')
        p.wait_for_url(base + '/')
    signup(email)
    print('OK kayıt',flush=True)
    go('/urun/1')
    press('Favori')
    press('Sepete Ekle')
    expect(p.locator('.drawer .bagline')).to_have_count(1)
    p.keyboard.press('Escape')
    p.locator('summary:has-text("Değerlendirmeler")').click()
    p.locator('main form input').fill('Test yorumu')
    press('Yorum Ekle')
    p.wait_for_timeout(900)
    go('/sepet')
    expect(p.locator('main .bagline')).to_have_count(1)
    p.locator('main a[href="/odeme/adres"]').click()
    press('Yeni Adres Ekle')
    for field, value in zip(p.locator('.drawer input').all(),['Ev','Örnek Üye','05550000000','Ankara','Deneme Mahallesi']):
        field.fill(value)
    press('Adresi Kaydet')
    press('Kargoya Geç')
    press('Ödemeye Geç')
    p.locator('input[maxlength]').fill('4242')
    p.check('input[type=checkbox]')
    press('Siparişi Onayla')
    expect(p.locator('main')).to_contain_text('Siparişiniz alındı')
    p.wait_for_timeout(1000)
    logout()
    signup('b'+email)
    for route, text in [('/hesap/adresler','Henüz adresiniz yok'),('/hesap/siparisler','Henüz sipariş yok'),('/favoriler','Henüz favoriniz yok')]:
        go(route)
        expect(p.locator('main')).to_contain_text(text)
    print('OK ikinci profil',flush=True)
    logout()
    go('/giris')
    p.locator('input[type=email]').fill(email)
    p.locator('input[type=password]').fill(password)
    press('Giriş Yap')
    p.wait_for_url(base+'/hesap')
    for route,text in [('/hesap/adresler','Deneme Mahallesi'),('/hesap/siparisler','Hazırlanıyor'),('/favoriler','Yonca'),('/hesap/yorumlar','Test yorumu'),('/sepet','Sepetiniz boş')]:
        go(route)
        expect(p.locator('main')).to_contain_text(text)
        print('OK',route,flush=True)
    assert not errors, errors
    b.close()
