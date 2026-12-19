<script setup lang="ts">
useTitle('Yüzük Ölçüsü')
const mm = ref(17.2)
</script>
<template>
  <div class="narrow stack">
    <AtTitle>Yüzük Ölçüsü</AtTitle>
    <p>
      Yüzüğünüzün iç çapını cetvelle ölçün. Örnek ölçü tablosu için çapı
      milimetre cinsinden girin.
    </p>
    <label
      >İç çap (mm)<input
        type="number"
        min="14"
        max="24"
        step="0.1"
        v-model="mm"
    /></label>
    <h2 v-if="mm >= 14 && mm <= 24">
      Yaklaşık ölçü {{ Math.round(mm * Math.PI) - 40 }}
    </h2>
    <AtLink to="/kategori/yuzuk">Yüzükleri Keşfet</AtLink>
  </div>
</template>
