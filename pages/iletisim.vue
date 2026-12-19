<script setup lang="ts">
useTitle('İletişim')
const sent = ref(false)
</script>
<template>
  <form class="narrow stack" @submit.prevent="sent = true">
    <AtTitle>İletişim</AtTitle
    ><AtNote>Demo formu • Gerçek mesaj gönderilmez.</AtNote
    ><FieldInput label="Adınız" minlength="2" /><FieldInput
      label="E-posta"
      type="email"
    /><label>Mesajınız<textarea required minlength="5" /></label
    ><AtButton>Gönder</AtButton>
    <p role="status" v-if="sent">Örnek talebiniz oluşturuldu.</p>
  </form>
</template>
