<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
const { theme } = useData()
const cmd = computed(() => `curl -fsSL ${theme.value.offer?.proInstallScriptUrl ?? ''} | bash -s -- --download --trial`)
</script>

<template>
  <div class="language-bash"><pre><code>{{ cmd }}</code></pre></div>
</template>
