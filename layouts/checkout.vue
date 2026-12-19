<script setup lang="ts"></script>
<template>
  <main class="wrap">
    <div class="between pad">
      <AtLogo /><AtLink to="/sepet">Sepete dön</AtLink>
    </div>
    <CheckoutSteps /><slot />
  </main>
</template>
