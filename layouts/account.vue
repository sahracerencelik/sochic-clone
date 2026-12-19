<script setup lang="ts"></script>
<template>
  <div>
    <SiteHeader />
    <main class="wrap account">
      <AccountNav />
      <section><slot /></section>
    </main>
    <SiteFooter />
  </div>
</template>
