<script setup lang="ts">
const i = Number(useRoute().params.id) - 1,
  a = posts[i]
if (!a) throw createError({ statusCode: 404 })
useTitle(a[0]!)
</script>
<template>
  <article class="narrow">
    <AtLink to="/blog">Atelier Blog</AtLink><AtTitle>{{ a[0] }}</AtTitle
    ><AtPicture class="quick" :id="[5, 2, 10][i]!" :alt="a[0]!" />
    <p>{{ a[1] }}</p>
    <AtLink :to="'/kategori/' + ['kupe', 'kolye', 'yuzuk'][i]"
      >Ürünleri İncele</AtLink
    >
  </article>
</template>
