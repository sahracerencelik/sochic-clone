<script setup lang="ts">
import { profileLinks } from '~/utils/navigation';
const session = useAuth(),
  auth = useAuthStore();
async function logout() {
  await session.logout();
  navigateTo('/');
}
</script>
<template>
  <aside class="stack customer">
    <h2>Merhaba, {{ auth.profile.name }}</h2>
    <NuxtLink v-for="[icon, title, path] in profileLinks" :key="path" :to="path"
      ><AtIcon :name="icon" />{{ title }}<AtIcon name="ChevronRight"
    /></NuxtLink>
    <button v-if="auth.user" @click="logout">Çıkış Yap</button
    ><NuxtLink v-else to="/giris">Giriş Yap</NuxtLink>
  </aside>
</template>
