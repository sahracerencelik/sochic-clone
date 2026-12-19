<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })
const auth = useAuthStore(),
  ui = useUiStore()
</script>
<template>
  <div>
    <AtTitle>Yorumlarım</AtTitle
    ><EmptyBox v-if="!auth.profile.reviews.length" text="Henüz yorum yok" />
    <div class="box" v-for="(r, i) in auth.profile.reviews" :key="i">
      <AtLink :to="'/urun/' + r.id">{{ r.name }}</AtLink>
      <AtRating :value="r.rating" />
      <p>{{ r.text }}</p>
      <button class="link" @click="auth.profile.reviews.splice(i, 1)">
        Sil
      </button>
    </div>
  </div>
</template>
