<script setup lang="ts">
import { withBase } from 'vitepress'
const props = defineProps<{ name: string; caption?: string }>()
const src = (ext: string) => withBase(`/media/${props.name}.${ext}`)
</script>

<template>
  <figure class="wb-video">
    <video controls muted playsinline preload="none" :poster="src('poster.webp')">
      <source :src="src('webm')" type="video/webm" />
      <source :src="src('mp4')" type="video/mp4" />
    </video>
    <figcaption v-if="caption">{{ caption }}</figcaption>
  </figure>
</template>

<style scoped>
.wb-video { margin: 16px 0 24px; }
.wb-video video { width: 100%; border-radius: 10px; border: 1px solid var(--vp-c-divider); background: #1e1e2e; }
.wb-video figcaption { font-size: 0.9rem; color: var(--vp-c-text-2); margin-top: 6px; }
</style>
