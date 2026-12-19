<script setup lang="ts">
const info = infos[String(useRoute().params.slug)]
if (!info || !Array.isArray(info)) throw createError({ statusCode: 404 })
useTitle(info[0])
</script>
<template>
  <article class="narrow stack">
    <Breadcrumbs :title="info[0]" /><AtTitle>{{ info[0] }}</AtTitle>
    <p>{{ info[1] }}</p>
    <AtLine /><AtLink to="/iletisim">İletişim formu</AtLink
    ><AtLink to="/sss">Sık sorulan sorular</AtLink>
  </article>
</template>
