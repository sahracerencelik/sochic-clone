<script setup lang="ts">
useTitle('Sık Sorulan Sorular')
</script>
<template>
  <div class="narrow">
    <AtTitle>Sık Sorulan Sorular</AtTitle>
    <details
      v-for="(q, k) in {
        kargo: 'Siparişim ne zaman gelir?',
        iade: 'Nasıl iade ederim?',
        iptal: 'Siparişimi iptal edebilir miyim?',
        bakim: 'Takımı nasıl korurum?',
        gizlilik: 'Bilgilerim nerede tutulur?',
      }"
      :key="k"
    >
      <summary>{{ q }}</summary>
      <p>{{ infos[k]?.[1] }}</p>
    </details>
    <AtLink to="/iletisim">İletişim</AtLink>
  </div>
</template>
