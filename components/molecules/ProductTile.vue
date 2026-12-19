<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ p: Product; liked: boolean }>()
defineEmits(['like', 'preview'])
</script>
<template>
  <article class="tile">
    <NuxtLink :to="'/urun/' + p.id"
      ><div class="photo">
        <AtPicture
          loading="lazy"
          :class="{
            silver: p.material === 'Gümüş',
            rose: p.material === 'Rose Kaplama',
          }"
          :id="p.img"
          :alt="p.name"
        /><AtBadge v-if="p.discount">%{{ p.discount }}</AtBadge>
      </div>
      <h3>{{ p.name }}</h3>
      <AtNote>{{ p.material }}</AtNote
      ><ProductPrice :p="p" /></NuxtLink
    ><button
      class="like"
      aria-label="Favori"
      :aria-pressed="liked"
      @click="$emit('like')"
    >
      <AtIcon name="Heart" :fill="liked ? 'currentColor' : 'none'" /></button
    ><button class="peek" aria-label="Hızlı bak" @click="$emit('preview')">
      <AtIcon name="Eye" /> <span>Hızlı Bak</span>
    </button>
  </article>
</template>
