<script setup lang="ts">
import type { ApiResponse } from '~/types'
useTitle('Kendi Takını Tasarla')
const { data, error, pending, refresh } = await useApi<ApiResponse>(
  '/products?category=charm&limit=3',
)
const i = ref(0),
  chain = ref('42 cm'),
  cart = useCartStore(),
  ui = useUiStore()
function add() {
  const p = data.value?.items[i.value]
  if (p) {
    cart.add(p, 'Zincir ' + chain.value)
    ui.panel = 'cart'
  }
}
</script>
<template>
  <div class="wrap pad">
    <StateBox :busy="pending" :failed="!!error" @retry="refresh()"
      ><div class="split" v-if="data?.items[i]">
        <AtPicture :id="data.items[i]!.img" alt="Charm" />
        <div class="stack">
          <AtTitle>Kendi Takını Tasarla</AtTitle
          ><label
            >Charm seç<select v-model="i">
              <option v-for="(p, j) in data.items" :key="p.id" :value="j">
                {{ p.name }}
              </option>
            </select></label
          ><label
            >Zincir uzunluğu<AtSelect
              :options="['42 cm', '45 cm', '50 cm']"
              v-model="chain" /></label
          ><ProductPrice :p="data.items[i]!" /><AtButton @click="add"
            >Sepete Ekle</AtButton
          >
        </div>
      </div>
      <EmptyBox v-else text="Tasarım seçeneği yok"
    /></StateBox>
  </div>
</template>
