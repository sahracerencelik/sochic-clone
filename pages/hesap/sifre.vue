<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' });
const session = useAuth(),
  auth = useAuthStore(),
  result = ref(''),
  busy = ref(false);
async function requestReset() {
  if (!auth.user || busy.value) return;
  busy.value = true;
  try {
    result.value = await session.reset(auth.user.email);
  } catch {
    result.value = 'İstek gönderilemedi. Lütfen tekrar deneyin.';
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <div class="stack">
    <AtTitle>Şifre Değiştir</AtTitle>
    <p>
      {{ auth.user?.email }} hesabınız için şifre yenileme bağlantısı isteyin.
    </p>
    <AtButton :disabled="busy" @click="requestReset"
      >Yenileme isteği gönder</AtButton
    >
    <p role="status">{{ result }}</p>
  </div>
</template>
