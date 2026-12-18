<script setup lang="ts">
import Terminal from './Terminal.vue'
</script>

<template>
  <Terminal
    class="wb-hero-term"
    title="Install Community and launch"
    :lines="[
      { prompt: '$', text: 'curl -fsSL https://raw.githubusercontent.com/fenpod/fenpod/main/install.sh | bash' },
      { prompt: '$', text: 'fenpod quickstart' },
      { prompt: '$', text: 'fenpod project up --from-scratch' },
      { prompt: '>', cursor: true },
    ]"
  />
</template>

<style scoped>
.wb-hero-term {
  margin-left: auto;
}
</style>
