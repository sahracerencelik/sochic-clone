<script setup lang="ts">
import type { CartItem } from '~/types'
defineProps<{ line: CartItem; readonly?: boolean }>()
defineEmits(['remove', 'change'])
</script>
<template>
  <div class="bagline">
    <NuxtLink :to="'/urun/' + line.product.id"
      ><AtPicture :id="line.product.img" :alt="line.product.name"
    /></NuxtLink>
    <div class="grow">
      <strong>{{ line.product.name }}</strong
      ><AtNote>{{ line.product.material }} / {{ line.size }}</AtNote>
      <div class="between">
        <QtyPicker
          v-if="!readonly"
          :model-value="line.qty"
          @update:model-value="$emit('change', $event)"
        /><span v-else>{{ line.qty }} adet</span
        ><AtPrice :value="cost(line.product) * line.qty" />
      </div>
    </div>
    <button v-if="!readonly" aria-label="Sil" @click="$emit('remove')">
      <AtIcon name="Trash2" />
    </button>
  </div>
</template>
