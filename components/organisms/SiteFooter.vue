<script setup lang="ts">
const ui = useUiStore(),
  email = ref(''),
  menu = useCatalogStore().menu;
function subscribe() {
  localStorage.setItem('newsletter', email.value);
  email.value = '';
  ui.notify('Demo bülten kaydınız alındı.');
}
</script>
<template>
  <section class="popular">
    <h2>Popüler Kategoriler</h2>
    <div>
      <div v-for="c in menu.categories.slice(0, 4)" :key="c.slug">
        <NuxtLink :to="'/kategori/' + c.slug"
          ><strong>{{ c.name }}</strong></NuxtLink
        ><NuxtLink
          v-for="x in categoryLinks[c.slug]?.slice(0, 6)"
          :key="x.label"
          :to="sectionUrl(c.slug, x.label)"
          >{{ x.label }}</NuxtLink
        >
      </div>
    </div>
  </section>
  <footer>
    <ServiceStrip />
    <div class="foot">
      <div class="stack">
        <AtLogo />
        <p>Yeni koleksiyonlardan haberdar olun.</p>
        <form class="row" @submit.prevent="subscribe">
          <input
            aria-label="E-posta"
            type="email"
            required
            v-model="email"
            placeholder="E-posta adresiniz"
          /><button aria-label="Kaydol"><AtIcon name="ArrowRight" /></button>
        </form>
        <NuxtLink to="/magazalar">Mağazalar</NuxtLink
        ><NuxtLink to="/tasarla">Kendi Takını Tasarla</NuxtLink
        ><NuxtLink to="/hesap/siparisler">Sipariş Takibi</NuxtLink>
      </div>
      <div
        v-for="(title, i) in ['Kurumsal', 'Yardım', 'Politikalar']"
        :key="title"
        class="stack"
      >
        <b>{{ title }}</b><NuxtLink
          v-for="key in Object.keys(infos).slice([0, 8, 12][i], [8, 12, 23][i])"
          :key="key"
          :to="'/sayfa/' + key"
          >{{ infos[key]?.[0] }}</NuxtLink
        ><template v-if="i === 1"
          ><NuxtLink to="/sss">Sık Sorulan Sorular</NuxtLink
          ><NuxtLink to="/iletisim">İletişim</NuxtLink
          ><NuxtLink to="/olcu">Yüzük Ölçüsü</NuxtLink></template
        ><button v-if="i === 2" @click="ui.panel = 'cookies'">
          Çerez Ayarları
        </button>
      </div>
    </div>
    <details
      v-for="(values, key) in {
        kategori: menu.categories.map((c) => c.slug),
        kampanya: menu.campaigns,
        koleksiyon: menu.collections,
        marka: menu.brands,
      }"
      :key="key"
    >
      <summary>{{ label(key) }}</summary>
      <div class="row wraprow">
        <NuxtLink v-for="s in values" :key="s" :to="'/' + key + '/' + s">{{
          label(s)
        }}</NuxtLink>
      </div>
    </details>
    <p class="center">
      © CHIC Atelier • Eğitim projesi • Gerçek satış yapılmaz.
    </p>
  </footer>
</template>
