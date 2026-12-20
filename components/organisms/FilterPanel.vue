<script setup lang="ts">
const route = useRoute(),
  menu = useCatalogStore().menu,
  ui = useUiStore();
const f = reactive({
  category: String(
    route.params.slug && route.path.startsWith('/kategori/')
      ? route.params.slug
      : route.query.category || '',
  ),
  brand: String(route.query.brand || ''),
  material: String(route.query.material || ''),
  occasion: String(route.query.occasion || ''),
  recipient: String(route.query.recipient || ''),
  tone: String(route.query.tone || ''),
  model: String(route.query.model || ''),
  collection: String(route.query.collection || ''),
  size: String(route.query.size || ''),
  sale: String(route.query.sale || ''),
  min: String(route.query.min || ''),
  max: String(route.query.max || ''),
});
function apply(reset = false) {
  ui.panel = '';
  navigateTo({
    path: route.path,
    query: {
      q: route.query.q,
      tur: reset ? undefined : route.query.tur,
      sort: route.query.sort,
      ...(reset
        ? {}
        : Object.fromEntries(Object.entries(f).filter((x) => x[1] !== ''))),
    },
  });
}
</script>
<template>
  <form class="stack" @submit.prevent="apply()">
    <label v-if="!$route.path.startsWith('/kategori/')"
      >Kategori<select v-model="f.category">
        <option value="">Tümü</option>
        <option v-for="c in menu.categories" :key="c.slug" :value="c.slug">
          {{ c.name }}
        </option>
      </select></label
    ><label v-if="!$route.path.startsWith('/marka/')"
      >Marka<select v-model="f.brand">
        <option value="">Tümü</option>
        <option v-for="x in menu.brands" :key="x">{{ x }}</option>
      </select></label
    ><label
      >Materyal<select v-model="f.material">
        <option value="">Tümü</option>
        <option
          v-for="x in [
            'Altın Kaplama',
            'Gümüş',
            'Rose Kaplama',
            '14 Ayar Altın',
            'Deri',
            'Çelik',
            'Doğal Taş',
            'Kadife',
          ]"
          :key="x"
        >
          {{ x }}
        </option>
      </select></label
    >
    <div class="row">
      <label>En az TL<input type="number" min="0" v-model="f.min" /></label
      ><label
        >En çok TL<input type="number" :min="f.min || 0" v-model="f.max"
      /></label>
    </div>
    <AtButton>Uygula</AtButton
    ><button type="button" class="link" @click="apply(true)">Temizle</button>
  </form>
</template>
