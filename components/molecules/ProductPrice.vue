<script setup lang="ts">
import type { Product } from '~/types'
defineProps<{ p: Product }>()
</script>
<template>
  <div class="price">
    <del v-if="p.discount"><AtPrice :value="p.price" /></del>
    <b><AtPrice :value="cost(p)" /></b>
  </div>
</template>
