<script setup lang="ts">
const items = [
  'Community + Pro',
  'Apache-2.0 core',
  'CLI-first',
  'Local-first',
  'macOS + Linux',
]
</script>

<template>
  <ul class="wb-trust" aria-label="Product highlights">
    <li v-for="item in items" :key="item" class="wb-trust__item">{{ item }}</li>
  </ul>
</template>

<style scoped>
.wb-trust {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 10px 16px;
  justify-content: center;
  max-width: 1100px;
  margin-inline: auto;
}

.wb-trust__item {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  color: var(--vp-c-text-2);
  padding: 4px 12px;
  border-radius: 999px;
  border: 1px solid var(--wb-trust-border, rgba(15, 23, 42, 0.1));
  background: var(--wb-trust-bg, rgba(255, 255, 255, 0.5));
}

:global(.dark) .wb-trust__item {
  --wb-trust-border: rgba(96, 130, 196, 0.25);
  --wb-trust-bg: rgba(20, 32, 58, 0.45);
}
</style>
