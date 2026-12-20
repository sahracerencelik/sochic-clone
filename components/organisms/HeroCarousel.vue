<script setup lang="ts">
import type { Banner } from '~/types';
const props = defineProps<{ slides: Banner[] }>();
const i = ref(0),
  start = ref(0);
const slide = computed(() => props.slides[i.value]);
function move(delta: number) {
  i.value = (i.value + delta + props.slides.length) % props.slides.length;
}
function swipe(e: TouchEvent) {
  const diff = start.value - (e.changedTouches[0]?.clientX || 0);
  if (Math.abs(diff) > 48) move(Math.sign(diff));
}
</script>
<template>
  <section
    class="showcase"
    v-if="slide"
    aria-label="Kampanyalar"
    @touchstart.passive="start = $event.touches[0]?.clientX || 0"
    @touchend="swipe"
  >
    <NuxtLink :to="slide.url" :class="['campaign', 'frame' + i]">
      <picture
        ><source
          v-if="i === 0"
          media="(max-width: 720px)"
          srcset="/img/gifts-small.webp" />
        <AtPicture :id="slide.img" alt="" fetchpriority="high"
      /></picture>
      <div class="campaign-title">
        <h1>{{ slide.title }}<br />{{ slide.sub }}</h1>
        <span>Şimdi Keşfet</span>
      </div>
      <div class="offers" v-if="!i">
        <span><em>SEÇİLİ ÜRÜNLERDE</em><b>%15</b>İNDİRİM</span
        ><span><em>SEÇİLİ ÜRÜNLERDE</em><b>%30</b>İNDİRİM</span>
      </div>
    </NuxtLink>
    <button class="prev" aria-label="Önceki slayt" @click="move(-1)">
      <AtIcon name="ChevronLeft" />
    </button>
    <button class="next" aria-label="Sonraki slayt" @click="move(1)">
      <AtIcon name="ChevronRight" />
    </button>
    <small
      >İndirimler seçili ürünlerde geçerlidir. Fiyatlara ürün bazındaki
      indirimler yansıtılmıştır. Kampanya eğitim amaçlıdır.</small
    >
  </section>
</template>
