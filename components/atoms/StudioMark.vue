<script setup lang="ts">
defineProps<{ group: number }>();
</script>
<template>
  <svg
    viewBox="0 0 80 90"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    width="76"
    height="86"
  >
    <g v-if="group === 0">
      <circle cx="40" cy="54" r="27" />
      <circle cx="40" cy="54" r="22" />
      <path d="M27 16l6-8h14l6 8-13 13zM27 16h26M34 16l6-8 6 8-6 13z" />
    </g>
    <g v-else-if="group === 1">
      <path
        d="M27 8h26q-1 18 17 25l6 8-36 39L4 41l6-8Q28 26 27 8zM21 23q18 47 38 0M40 47v5"
      />
      <circle cx="40" cy="56" r="5" />
    </g>
    <g v-else>
      <circle
        cx="40"
        cy="50"
        r="27"
        stroke-dasharray="1 6"
        stroke-linecap="round"
        stroke-width="5"
      />
      <circle cx="40" cy="50" r="23" />
      <path d="M34 18h12v7H34z" />
    </g>
  </svg>
</template>
