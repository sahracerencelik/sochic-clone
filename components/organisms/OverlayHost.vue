<script setup lang="ts">
const ui = useUiStore(),
  menu = useCatalogStore().menu,
  allow = ref(localStorage.getItem('optional') === 'true')
const titles: Record<string, string> = {
  menu: 'Menü',
  search: 'Arama',
  cart: 'Sepetim',
  quick: 'Hızlı Bak',
  address: 'Adres Bilgileri',
  cookies: 'Çerez Ayarları',
  filter: 'Filtrele',
}
function savePrefs() {
  localStorage.setItem('optional', String(allow.value))
  close()
}
function close() {
  ui.panel = ''
}
function esc(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}
onMounted(() => window.addEventListener('keydown', esc))
onUnmounted(() => window.removeEventListener('keydown', esc))
watch(
  () => ui.panel,
  (v) => (document.body.style.overflow = v ? 'hidden' : ''),
)
</script>
<template>
  <div v-if="ui.panel" class="veil" @click.self="close">
    <aside
      role="dialog"
      aria-modal="true"
      class="drawer stack"
      :class="{ left: ui.panel === 'menu' }"
    >
      <PanelHead :title="titles[ui.panel] || 'Üyelik'" @close="close" />
      <div @click="close" v-if="ui.panel === 'menu'" class="stack">
        <NuxtLink
          v-for="c in menu.categories"
          :key="c.slug"
          :to="'/kategori/' + c.slug"
          >{{ c.name }}</NuxtLink
        ><NuxtLink to="/kampanya/online-ozel">Online Özel</NuxtLink
        ><NuxtLink to="/magazalar">Mağazalar</NuxtLink
        ><NuxtLink to="/blog">Blog</NuxtLink>
      </div>
      <BagContents v-if="ui.panel === 'cart'" /><SearchPanel
        v-if="ui.panel === 'search'"
      /><AuthForm mode="login" v-if="ui.panel === 'login'" /><AddressForm
        v-if="ui.panel === 'address'"
      /><FilterPanel v-if="ui.panel === 'filter'" /><template
        v-if="ui.panel === 'quick' && ui.product"
        ><AtPicture
          class="quick"
          :id="ui.product.img"
          :alt="ui.product.name"
        /><BuyBox :p="ui.product" /><AtLink :to="'/urun/' + ui.product.id"
          >Ürün detayları</AtLink
        ></template
      ><template v-if="ui.panel === 'cookies'"
        ><label
          ><input type="checkbox" v-model="allow" /> Tercih çerezleri</label
        ><AtButton @click="savePrefs">Kaydet</AtButton></template
      >
    </aside>
  </div>
  <div role="status" class="toast" v-if="ui.message">{{ ui.message }}</div>
</template>
