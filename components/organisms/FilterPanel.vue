<script setup lang="ts">
import { ListFilter } from 'lucide-vue-next';
const props = defineProps<{ total: number }>();
const route = useRoute(),
  api = useRuntimeConfig().public.apiBase;
const scopes: Record<string, string> = {
  kategori: 'category',
  marka: 'brand',
  koleksiyon: 'collection',
  kampanya: 'campaign',
};
const scope = computed(() => scopes[route.path.split('/')[1] || ''] || '');
const base = computed(() => {
  const p: Record<string, string> = {};
  if (scope.value) p[scope.value] = String(route.params.slug);
  for (const k of ['q', 'tur'])
    if (route.query[k]) p[k] = String(route.query[k]);
  return p;
});
const {
  data: facets,
  error,
  refresh,
} = await useApi<Record<string, string[]>>(
  () => '/facets?' + new URLSearchParams(base.value),
);
const titles: Record<string, string> = {
  gender: 'Cinsiyet',
  occasion: 'Hediye Hangi Gün',
  recipient: 'Hediye Kime',
  collection: 'Koleksiyon',
  length: 'Kolye Uzunluğu',
  material: 'Materyal',
  tone: 'Materyal Rengi',
  stone: 'Taş İsmi',
  stoneColor: 'Taş Rengi',
  theme: 'Tema',
  kind: 'Ürün Cinsi',
  category: 'Kategori',
  model: 'Model',
  size: 'Ölçü',
  brand: 'Marka',
};
const quick = Object.keys(titles).slice(0, 11);
const sorts: Record<string, string> = {
  '': 'Editörün Seçimi',
  asc: 'Fiyata Göre (Artan)',
  desc: 'Fiyata Göre (Azalan)',
  new: 'En Yeniler',
};
const visible = computed(() =>
  Object.keys(titles).filter(
    (k) =>
      k !== scope.value &&
      facets.value?.[k]?.length &&
      !(
        k === 'size' &&
        facets.value?.size?.length === 1 &&
        facets.value?.size?.[0] === 'Standart'
      ),
  ),
);
const categories = useCatalogStore().menu.categories;
const names = computed(() =>
  Object.fromEntries(
    (facets.value?.[field.value] || []).map((v) => [
      v,
      display(field.value, v),
    ]),
  ),
);
function display(k: string, v: string) {
  return k === 'collection'
    ? label(v)
    : k === 'category'
      ? categories.find((x) => x.slug === v)?.name || v
      : v;
}
const modal = ref<HTMLDialogElement>(),
  root = ref<HTMLElement>(),
  field = ref(''),
  popup = ref(false),
  alignEnd = ref(false);
const draft = ref<Record<string, string>>({});
const saved = computed(() =>
  Object.fromEntries(
    Object.entries(route.query)
      .filter(([k, v]) => v && k !== 'page')
      .map(([k, v]) => [k, String(v)]),
  ),
);
const split = (s?: string) => (s ? s.split('|') : []);
const values = computed({
  get: () => split(draft.value[field.value]),
  set: (v: string[]) => {
    draft.value[field.value] = v.join('|');
  },
});
const count = ref(props.total),
  loading = ref(false),
  invalid = computed(
    () => Number(draft.value.min || 0) > Number(draft.value.max || 1e7),
  );
const query = computed(() =>
  Object.fromEntries(Object.entries(draft.value).filter(([, v]) => v !== '')),
);
watch(query, async (q, _, cleanup) => {
  if (!field.value && !modal.value?.open) return;
  const controller = new AbortController();
  cleanup(() => controller.abort());
  loading.value = true;
  try {
    const data = await $fetch<{ total: number }>('/products', {
      baseURL: api,
      query: { ...q, ...base.value, limit: 1 },
      signal: controller.signal,
      retry: 0,
    });
    if (!controller.signal.aborted) count.value = data.total;
  } catch {
    if (!controller.signal.aborted) count.value = -1;
  } finally {
    if (!controller.signal.aborted) loading.value = false;
  }
});
function close() {
  modal.value?.close();
  field.value = '';
  popup.value = false;
}
function open(k = '', ev?: MouseEvent) {
  if (popup.value && field.value === k) {
    close();
    return;
  }
  field.value = k;
  draft.value = { ...saved.value };
  count.value = props.total;
  popup.value = !!k && window.innerWidth > 720;
  if (popup.value) {
    const b = (ev?.currentTarget as HTMLElement).getBoundingClientRect();
    alignEnd.value = b.left + 326 > window.innerWidth - 12;
  } else modal.value?.showModal();
}
function sub(k: string) {
  field.value = k;
  if (modal.value) modal.value.scrollTop = 0;
}
function apply() {
  if (invalid.value) return;
  const next = { ...query.value };
  close();
  navigateTo({ path: route.path, query: next });
}
function clearAll() {
  draft.value = Object.fromEntries(
    Object.entries(saved.value).filter(([k]) => ['q', 'tur'].includes(k)),
  );
  apply();
}
function clear() {
  if (field.value) {
    draft.value[field.value] = '';
    return;
  }
  draft.value = Object.fromEntries(
    Object.entries(saved.value).filter(([k]) =>
      ['q', 'tur', 'sort'].includes(k),
    ),
  );
  apply();
}
function outside(e: Event) {
  if (popup.value && !root.value?.contains(e.target as Node)) close();
}
function escape(e: KeyboardEvent) {
  if (e.key === 'Escape' && popup.value) close();
}
onMounted(() => {
  document.addEventListener('pointerdown', outside);
  document.addEventListener('keydown', escape);
});
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', outside);
  document.removeEventListener('keydown', escape);
});
watch(() => route.fullPath, close);
const chips = computed(() =>
  Object.entries(saved.value)
    .filter(([k]) => !['q', 'tur'].includes(k))
    .flatMap(([k, s]) =>
      split(s).map((v) => ({
        k,
        v,
        text:
          k === 'sort'
            ? sorts[v] || v
            : k === 'min'
              ? 'En az ' + v + ' TL'
              : k === 'max'
                ? 'En çok ' + v + ' TL'
                : k === 'sale'
                  ? 'İndirimli Ürünler'
                  : display(k, v),
      })),
    ),
);
function remove(k: string, v: string) {
  draft.value = {
    ...saved.value,
    [k]: split(saved.value[k])
      .filter((x) => x !== v)
      .join('|'),
  };
  apply();
}
</script>
<template>
  <div class="refine" ref="root">
    <div class="refine-bar">
      <button
        class="trigger"
        aria-label="Filtrele"
        aria-haspopup="dialog"
        @click="open()"
      >
        <ListFilter :size="25" />Sırala / Filtrele<AtIcon name="ChevronDown" />
      </button>
      <div
        class="facet-anchor"
        v-for="k in visible.filter((x) => quick.includes(x))"
        :key="k"
      >
        <button
          class="trigger"
          :class="{ on: saved[k] }"
          :aria-expanded="popup && field === k"
          @click="open(k, $event)"
        >
          {{ titles[k]
          }}<span
            v-if="popup && field === k ? values.length : split(saved[k]).length"
            >({{
              popup && field === k ? values.length : split(saved[k]).length
            }})</span
          ><AtIcon :name="popup && field === k ? 'X' : 'ChevronDown'" />
        </button>
        <div
          v-if="popup && field === k"
          class="facet-card"
          :class="{ alignEnd }"
        >
          <FacetChoices
            v-model="values"
            :options="facets?.[field] || []"
            :titles="names"
          />
          <div class="actionbar">
            <button class="clear" @click="clear">Temizle</button
            ><button class="show-results" @click="apply">
              SONUÇLARI GÖR
              {{ loading ? '…' : count >= 0 ? '(' + count + ')' : '' }}
            </button>
          </div>
        </div>
      </div>
      <button v-if="error" @click="refresh()">Filtreleri yeniden yükle</button>
    </div>
    <div class="refine-chips" v-if="chips.length">
      <button v-for="c in chips" :key="c.k + c.v" @click="remove(c.k, c.v)">
        {{ c.text }} <AtIcon name="X" /></button
      ><button class="clear" @click="clearAll()">Tümünü temizle</button>
    </div>
    <dialog
      ref="modal"
      class="filter-sheet"
      :aria-label="titles[field] || 'Sırala / Filtrele'"
      @click.self="close"
      @cancel="close"
    >
      <div class="sheet-inside">
        <div class="sheet-top">
          <button v-if="field" aria-label="Geri" @click="sub('')">
            <AtIcon name="ArrowLeft" /></button
          ><ListFilter v-else :size="23" />
          {{ titles[field] || 'Sırala / Filtrele'
          }}<button aria-label="Kapat" @click="close">
            <AtIcon name="X" />
          </button>
        </div>
        <template v-if="!field">
          <h3>Sırala</h3>
          <button
            v-for="(text, key) in sorts"
            :key="key"
            class="sheet-row sort-choice"
            :aria-pressed="(draft.sort || '') === key"
            @click="
              draft.sort = String(key);
              apply();
            "
          >
            {{ text }}<AtIcon v-if="(draft.sort || '') === key" name="Check" />
          </button>
          <h3>Filtrele</h3>
          <button
            v-for="k in visible"
            :key="k"
            class="sheet-row"
            @click="sub(k)"
          >
            {{ titles[k]
            }}<small v-if="draft[k]">({{ split(draft[k]).length }})</small
            ><AtIcon name="ChevronRight" />
          </button>
          <label class="sheet-row"
            >İndirimli Ürünler<input
              type="checkbox"
              v-model="draft.sale"
              true-value="1"
              false-value=""
          /></label>
          <h3>Fiyat Aralığı</h3>
          <div class="price-fields">
            <label
              >En az TL<input
                type="number"
                min="0"
                step="any"
                :value="draft.min"
                @input="
                  draft.min = ($event.target as HTMLInputElement).value
                " /></label
            ><label
              >En çok TL<input
                type="number"
                min="0"
                step="any"
                :value="draft.max"
                @input="draft.max = ($event.target as HTMLInputElement).value"
            /></label>
          </div>
          <p v-if="invalid" role="alert">
            En yüksek fiyat, en düşük fiyattan küçük olamaz.
          </p>
        </template>
        <FacetChoices
          v-else
          v-model="values"
          :options="facets?.[field] || []"
          :titles="names"
        />
        <div class="actionbar">
          <button class="clear" @click="clear">Temizle</button
          ><button class="show-results" :disabled="invalid" @click="apply">
            SONUÇLARI GÖR
            {{ loading ? '…' : count >= 0 ? '(' + count + ')' : '' }}
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>
<style src="../../assets/filters.css"></style>
