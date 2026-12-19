<script setup lang="ts">
import type { Address } from '~/types'
const ui = useUiStore(),
  auth = useAuthStore()
const form = reactive<Address>({
  ...(ui.address || {
    id: Date.now().toString(),
    title: '',
    name: '',
    city: '',
    street: '',
    phone: '',
  }),
})
function save() {
  const a = auth.profile.addresses
  const i = a.findIndex((x) => x.id === form.id)
  if (i < 0) a.push(form)
  else a[i] = form
  ui.panel = ''
  ui.notify('Adres kaydedildi')
}
</script>
<template>
  <form class="stack" @submit.prevent="save">
    <FieldInput
      label="Adres başlığı"
      v-model="form.title"
      minlength="2"
    /><FieldInput
      label="Ad Soyad"
      v-model="form.name"
      minlength="3"
    /><FieldInput
      label="Telefon (11 rakam)"
      v-model="form.phone"
      pattern="0[0-9]{10}"
      title="0 ile başlayan 11 rakam"
    /><FieldInput label="Şehir" v-model="form.city" minlength="2" /><FieldInput
      label="Açık adres"
      v-model="form.street"
      minlength="6"
    /><AtButton>Adresi Kaydet</AtButton>
  </form>
</template>
