<script setup lang="ts">
import type { Product } from '~/types'
const props = defineProps<{ p: Product }>(),
  auth = useAuthStore(),
  ui = useUiStore(),
  text = ref(''),
  rating = ref(5)
function submit() {
  auth.profile.reviews.unshift({
    id: props.p.id,
    name: props.p.name,
    text: text.value,
    rating: rating.value,
  })
  text.value = ''
  ui.notify('Değerlendirmeniz kaydedildi')
}
</script>
<template>
  <details>
    <summary>Değerlendirmeler</summary>
    <p>★ {{ p.rating }} • Örnek kullanıcı puanı</p>
    <ClientOnly
      ><p
        v-for="r in auth.profile.reviews.filter((x) => x.id === p.id)"
        :key="r.text"
      >
        ★ {{ r.rating }} {{ r.text }}
      </p>
      <form v-if="auth.user" class="stack" @submit.prevent="submit">
        <label
          >Puan<select v-model="rating">
            <option v-for="n in 5" :key="n" :value="n">{{ n }}</option>
          </select></label
        ><FieldInput label="Yorumunuz" v-model="text" minlength="3" /><AtButton
          >Yorum Ekle</AtButton
        >
      </form>
      <button class="link" v-else @click="ui.panel = 'login'">
        Yorum için giriş yapın
      </button></ClientOnly
    >
  </details>
</template>
