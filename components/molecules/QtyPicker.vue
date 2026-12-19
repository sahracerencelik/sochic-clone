<script setup lang="ts">
const qty = defineModel<number>({ required: true })
</script>
<template>
  <div class="qty">
    <button aria-label="Azalt" :disabled="qty <= 1" @click="qty--">
      <AtIcon name="Minus" /></button
    >{{ qty
    }}<button aria-label="Artır" @click="qty++"><AtIcon name="Plus" /></button>
  </div>
</template>
