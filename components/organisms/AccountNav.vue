<script setup lang="ts">
const session = useAuth()
async function logout() {
  await session.logout()
  navigateTo('/')
}
</script>
<template>
  <aside class="stack">
    <h2>Hesabım</h2>
    <NuxtLink to="/hesap">Profilim</NuxtLink
    ><NuxtLink to="/hesap/siparisler">Siparişlerim</NuxtLink
    ><NuxtLink to="/hesap/adresler">Adreslerim</NuxtLink
    ><NuxtLink to="/favoriler">Favorilerim</NuxtLink
    ><NuxtLink to="/hesap/yorumlar">Yorumlarım</NuxtLink
    ><button class="link" @click="logout">Çıkış Yap</button>
  </aside>
</template>
