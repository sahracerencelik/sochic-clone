<script setup lang="ts">
import type { Address } from '~/types'
defineProps<{ address: Address }>()
defineEmits(['edit', 'remove'])
</script>
<template>
  <div class="box">
    <AtTag>{{ address.title }}</AtTag>
    <h3>{{ address.name }}</h3>
    <p>{{ address.street }}, {{ address.city }}</p>
    <AtNote>{{ address.phone }}</AtNote>
    <div class="between">
      <button class="link" @click="$emit('edit')">Düzenle</button
      ><button aria-label="Adresi sil" @click="$emit('remove')">
        <AtIcon name="Trash2" />
      </button>
    </div>
  </div>
</template>
