<script setup lang="ts">
import type { Banner } from '~/types'
defineProps<{ slides: Banner[] }>()
const i = ref(0)
</script>
<template>
  <section class="hero" v-if="slides[i]">
    <NuxtLink :to="slides[i]!.url"
      ><AtPicture
        :id="slides[i]!.img"
        :alt="slides[i]!.title"
        :class="{ alternate: i }" />
      <div class="copy">
        <span>{{ slides[i]!.sub }}</span>
        <h1>{{ slides[i]!.title }}</h1>
        <span class="cta"
          >Koleksiyonu Keşfet <AtIcon name="ArrowRight"
        /></span></div></NuxtLink
    ><button
      class="prev"
      aria-label="Önceki slayt"
      @click="i = (i + slides.length - 1) % slides.length"
    >
      <AtIcon name="ChevronLeft" /></button
    ><button
      class="next"
      aria-label="Sonraki slayt"
      @click="i = (i + 1) % slides.length"
    >
      <AtIcon name="ChevronRight" />
    </button>
    <div class="dots">
      <button
        v-for="(s, j) in slides"
        :key="s.title"
        :aria-label="s.title"
        :class="{ active: i === j }"
        @click="i = j"
      />
    </div>
  </section>
</template>
