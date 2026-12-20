<script setup lang="ts">
const props = defineProps<{ slug: string }>();
const columns = computed(() => {
  const items = categoryLinks[props.slug] || [];
  const starts =
    props.slug === 'erkek'
      ? [0, 5, 8, 11]
      : Array.from({ length: Math.ceil(items.length / 5) }, (_, i) => i * 5);
  return starts.map((start, i) => items.slice(start, starts[i + 1]));
});
const promos = computed(() => {
  const indices: Record<string, number[]> = {
    kolye: [9],
    erkek: [0, 5],
    bileklik: [12, 9],
    yuzuk: [11, 2],
    kupe: [11, 4],
    aksesuar: [4, 3],
    'taki-seti': [1, 3],
    altin: [1, 2, 3, 0],
  };
  return menuPhotos[props.slug]?.map((pic, i) => ({
    pic,
    label:
      categoryLinks[props.slug]?.[indices[props.slug]?.[i] ?? i]?.label || '',
  }));
});
</script>
<template>
  <div class="mega" :data-category="slug">
    <div v-for="(col, i) in columns" :key="i" class="modelcol">
      <NuxtLink
        v-for="(item, j) in col"
        :key="item.label"
        :class="{ heavy: slug === 'erkek' && (j === 0 || i === 3) }"
        :to="sectionUrl(slug, item.label)"
        >{{ item.label }}</NuxtLink
      >
    </div>
    <div class="promos">
      <NuxtLink
        v-for="item in promos"
        :key="item.pic"
        :to="sectionUrl(slug, item.label)"
        ><AtPicture :id="item.pic" alt="" />{{ item.label }}</NuxtLink
      >
    </div>
  </div>
</template>
