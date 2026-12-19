<script setup lang="ts">
useTitle('Atelier Blog')
</script>
<template>
  <div class="wrap">
    <AtTitle>Atelier Blog</AtTitle>
    <div class="grid">
      <NuxtLink v-for="(a, i) in posts" :key="i" :to="'/blog/' + (i + 1)"
        ><AtPicture :id="[5, 2, 10][i]!" :alt="a[0]!" />
        <h2>{{ a[0] }}</h2></NuxtLink
      >
    </div>
  </div>
</template>
