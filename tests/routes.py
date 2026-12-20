import json,urllib.request as u,re,concurrent.futures as cf
base='http://localhost:3000'
def get(r):return u.urlopen(base+r).read().decode()
links=set(re.findall('href="(/[^"]*)"',get('/')))
paths={s for s in links if not s.startswith(('/_','/img'))}
paths.update('/urun/'+str(i) for i in range(1,1+len(json.load(open("server-api/data/products.json")))))
paths.update('/magazalar/'+str(i) for i in range(1,7))
paths.update('/blog/'+str(i) for i in range(1,4))
paths.update('/'+str(x) for x in ['giris','kayit','sifremi-unuttum','hesap','hesap/adresler','hesap/yorumlar','sepet','odeme/odeme','odeme/adres','odeme/kargo','odeme/onay'])
from urllib.parse import quote
for slug,links in json.load(open('server-api/data/navigation.json')).items():
 for x in links:paths.add('/kategori/'+slug+'?tur='+quote(x['label']))
paths.update(['/account/wishlist','/hesap/sifre','/tasarla'])
def check(path):
 try:
  data=get(path)
  if 'İçerik yüklenemedi' in data or 'Eşleşen ürün yok' in data or ('/urun/' in path and 'Sepete Ekle' not in data):raise AssertionError(path)
 except Exception as e:raise RuntimeError(path) from e
with cf.ThreadPoolExecutor(5) as ex:list(ex.map(check,sorted(paths)))
print('checked',len(paths))
