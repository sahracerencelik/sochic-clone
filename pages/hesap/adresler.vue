<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore(),
  ui = useUiStore()
</script>
<template>
  <div class="stack">
    <AtTitle>Adreslerim</AtTitle
    ><AtButton @click="ui.edit()">Adres Ekle</AtButton>
    <p v-if="!auth.profile.addresses.length">Henüz adresiniz yok.</p>
    <AddressCard
      v-for="(a, i) in auth.profile.addresses"
      :key="a.id"
      :address="a"
      @edit="ui.edit(a)"
      @remove="auth.profile.addresses.splice(i, 1)"
    />
  </div>
</template>
