<script setup lang="ts">
import type { Product } from '~/types';
definePageMeta({ layout: false });
useTitle('Do It Yourself | Kendi Takını Tasarla');
const { data, error, refresh, pending } = await useApi<Product[]>('/studio');
const ui = useUiStore(),
  cart = useCartStore();
const groups = ['Yüzükler', 'Kolyeler', 'Bileklikler'],
  steps = ['Ürün Grubu Seç', 'Model Seç', 'Tasarla', 'Ölçü ve Adet Seç'];
const stage = ref(0),
  family = ref(1),
  model = ref(0),
  writing = ref(''),
  symbol = ref(''),
  finish = ref('Altın Kaplama'),
  size = ref(''),
  qty = ref(1);
const area = ref<HTMLElement>(),
  help = ref<HTMLDialogElement>();
const product = computed(() => data.value?.[family.value + 3 * model.value]);
const inscription = computed(() => writing.value.trim() + symbol.value);
function move(n: number) {
  stage.value = n;
  nextTick(() =>
    area.value?.scrollIntoView({ block: 'start', behavior: 'smooth' }),
  );
}
function choose(i: number) {
  model.value = i;
  const p = product.value;
  if (!p) return;
  finish.value = p.material;
  size.value = p.sizes[0]!;
  qty.value = 1;
  move(2);
}
function group(i: number) {
  family.value = i;
  move(1);
}
function add() {
  if (!product.value || !writing.value.trim()) return;
  cart.add(
    {
      ...product.value,
      name: 'Atölye · ' + product.value.name,
      material: finish.value,
    },
    size.value + ' · ' + inscription.value,
    qty.value,
  );
  ui.panel = 'cart';
}
onMounted(() => {
  const pos =
    data.value?.findIndex((p) => p.img === Number(useRouteImage)) ?? -1;
  if (pos >= 0) {
    family.value = pos % 3;
    choose(Math.floor(pos / 3));
  }
});
const useRouteImage = useRoute().query.model;
function reset() {
  writing.value = '';
  symbol.value = '';
  model.value = 0;
  family.value = 1;
  stage.value = 0;
  window.scrollTo(0, 0);
}
</script>
<template>
  <div class="atelier">
    <header>
      <div class="diybar">
        <NuxtLink to="/" class="diylogo" aria-label="Mağazaya dön"
          >doityourself</NuxtLink
        >
        <button @click="reset"><strong>TASARLAMAYA BAŞLA</strong></button>
        <button @click="help?.showModal()">NASIL ÇALIŞIR?</button>
        <NuxtLink to="/hesap/siparisler">SİPARİŞ SORGULA</NuxtLink>
        <NuxtLink to="/hesap" class="row"
          ><AtIcon name="UserRound" />Profilim</NuxtLink
        >
        <button aria-label="Sepet" @click="ui.panel = 'cart'">
          <AtIcon name="ShoppingBag" /><ClientOnly>{{
            cart.count || ''
          }}</ClientOnly>
        </button>
      </div>
    </header>
    <main>
      <StateBox :busy="pending" :failed="!!error" @retry="refresh()">
        <div class="studiohero">
          <div class="art">
            <AtPicture id="studio" alt="Kalp ve çiçek detaylı takılar" />
            <div>
              <strong>CHIC Atelier</strong><br /><span class="diylogo"
                >doityourself</span
              >
              <p>Kendi imzanı taşı</p>
            </div>
            <b>TAŞLI MODELLER<em>5–8 iş günü</em></b
            ><b>TAŞSIZ MODELLER<em>3–6 iş günü</em></b>
          </div>
          <form @submit.prevent="choose(model)">
            <h1>TASARIM ROBOTU</h1>
            <p>Adınızı yazın, tasarımınızı birlikte oluşturalım.</p>
            <input
              aria-label="İsim"
              maxlength="10"
              placeholder="Ne yazmak istersiniz?"
              v-model="writing"
            />
            <div v-if="writing.trim()" class="options">
              <div>
                <button
                  type="button"
                  v-for="s in ['', '♡', '★', '∞', '☾', '✿']"
                  :key="s"
                  :aria-pressed="symbol === s"
                  @click="symbol = s"
                >
                  {{ s || 'Sembolsüz' }}
                </button>
              </div>
              <div>
                <button
                  type="button"
                  v-for="(g, i) in groups"
                  :key="g"
                  :aria-pressed="family === i"
                  @click="
                    family = i;
                    stage = 0;
                  "
                >
                  {{ g }}
                </button>
              </div>
            </div>
            <button class="action" :disabled="!writing.trim()">OLUŞTUR</button>
          </form>
        </div>
        <section ref="area" class="wizard">
          <div class="progress">
            <button
              v-for="(s, i) in steps"
              :key="s"
              :disabled="i > stage"
              :aria-current="i === stage ? 'step' : undefined"
              @click="move(i)"
            >
              {{ s }}
            </button>
          </div>
          <div v-if="stage === 0">
            <h2>Hangi ürün grubunu tasarlamak istersiniz?</h2>
            <div class="choices">
              <button v-for="(g, i) in groups" :key="g" @click="group(i)">
                <StudioMark :group="i" />{{ g }}
              </button>
            </div>
          </div>
          <div v-else-if="stage === 1">
            <h2>{{ groups[family] }} · Modelinizi seçin</h2>
            <div class="choices">
              <button
                v-for="(m, i) in ['Klasik', 'Kalp']"
                :key="m"
                @click="choose(i)"
              >
                <AtPicture :id="87 + family + 3 * i" alt="" />{{ m }}
              </button>
            </div>
          </div>
          <div v-else-if="product" class="design">
            <div class="preview" :data-metal="finish" :data-original="product.material===finish">
              <div class="engrave" :data-group="family">
                <AtPicture :id="product.img" :alt="product.name" />
                <span
                  v-if="!model"
                  :style="{
                    fontSize:
                      Math.min(7, 53 / Math.max(1, inscription.length)) + 'cqw',
                  }"
                  >{{ inscription }}</span
                >
              </div>
              <output>{{ inscription || 'İsminiz' }}</output>
            </div>
            <div>
              <h2>{{ product.name }}</h2>
              <template v-if="stage === 2">
                <input
                  maxlength="10"
                  aria-label="Tasarım yazısı"
                  placeholder="İsim veya tarih"
                  v-model="writing"
                />
                <div class="options">
                  <div>
                    <button
                      v-for="s in ['', '♡', '★', '∞', '☾', '✿']"
                      :key="s"
                      :aria-pressed="symbol === s"
                      @click="symbol = s"
                    >
                      {{ s || 'Sembolsüz' }}
                    </button>
                  </div>
                  <div>
                    <button
                      v-for="m in ['Altın Kaplama', 'Gümüş', 'Rose Kaplama']"
                      :key="m"
                      :aria-pressed="finish === m"
                      @click="finish = m"
                    >
                      {{ m }}
                    </button>
                  </div>
                </div>
                <button
                  class="action"
                  :disabled="!writing.trim()"
                  @click="move(3)"
                >
                  Ölçü ve Adet Seç
                </button>
              </template>
              <template v-else
                ><p>{{ finish }} · {{ inscription }}</p>
                <div class="row middle">
                  <label
                    >Ölçü
                    <AtSelect v-model="size" :options="product.sizes" /></label
                  ><QtyPicker v-model="qty" />
                </div>
                <p>{{ money(cost(product) * qty) }}</p>
                <button class="action" :disabled="!writing.trim()" @click="add">
                  Sepete Ekle
                </button></template
              >
              <button class="back" @click="move(stage - 1)">← Geri</button>
            </div>
          </div>
        </section>
        <p class="hint">
          Ön izleme temsilidir. İsim, sembol ve ölçü sipariş özetinde birlikte
          görünür.
        </p>
        <NuxtLink class="link" to="/">Mağazaya dön</NuxtLink>
      </StateBox>
    </main>
    <dialog ref="help">
      <h2>Nasıl çalışır?</h2>
      <p>
        İsminizi veya bir tarihi yazın. Bir sembol ve takı grubu seçerek
        Oluştur’a basın. Farklı modelleri görmek için Model Seç adımına dönün.
        Kaplama, ölçü ve adedi kontrol edip sepetinize ekleyin.
      </p>
      <button class="action" @click="help?.close()">Anladım</button>
    </dialog>
  </div>
</template>
<style scoped src="../assets/studio.css"></style>
