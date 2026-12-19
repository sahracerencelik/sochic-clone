<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore(),
  ui = useUiStore()
const name = ref(auth.profile.name)
</script>
<template>
  <form
    class="stack"
    @submit.prevent="
      auth.profile.name = name;
      ui.notify('Profil güncellendi')
    "
  >
    <AtTitle>Profilim</AtTitle>
    <p>{{ auth.user?.email }}</p>
    <FieldInput label="Ad Soyad" v-model="name" minlength="3" /><AtButton
      >Kaydet</AtButton
    >
  </form>
</template>
