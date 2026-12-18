<script setup lang="ts">
import { computed, ref } from 'vue'
import { useData } from 'vitepress'
const { site, theme } = useData()
const url = 'https://fenpod.com/'
const text = 'Fenpod: disposable Windows VMs on macOS and Linux, from one command.'
const e = encodeURIComponent
const links = [
  { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${e(url)}` },
  { name: 'X', href: `https://x.com/intent/post?text=${e(text)}&url=${e(url)}` },
  { name: 'Hacker News', href: `https://news.ycombinator.com/submitlink?u=${e(url)}&t=${e(text)}` },
  { name: 'E-mail', href: `mailto:?subject=${e('Have a look at Fenpod')}&body=${e(text + '\n\n' + url)}` },
]
const badge = `[![Windows VMs by Fenpod](https://img.shields.io/badge/Windows%20VMs-Fenpod-0ea5e9)](${url})`
const copied = ref('')
async function copy(what: string, value: string) {
  await navigator.clipboard.writeText(value)
  copied.value = what
  setTimeout(() => (copied.value = ''), 1500)
}
const contact = computed(() => theme.value.offer?.contactEmail)
</script>

<template>
  <div class="wb-share">
    <div class="wb-share__row">
      <a v-for="l in links" :key="l.name" class="wb-share__btn" :href="l.href" target="_blank" rel="noopener">{{ l.name }}</a>
      <button class="wb-share__btn" @click="copy('link', url)">{{ copied === 'link' ? 'Copied' : 'Copy link' }}</button>
    </div>
    <h3>Add a badge to your README</h3>
    <p><img src="https://img.shields.io/badge/Windows%20VMs-Fenpod-0ea5e9" alt="Fenpod badge" /></p>
    <pre><code>{{ badge }}</code></pre>
    <button class="wb-share__btn" @click="copy('badge', badge)">{{ copied === 'badge' ? 'Copied' : 'Copy badge' }}</button>
    <p v-if="contact" class="wb-share__note">Using Fenpod in your team? We'd love to hear your story: <a :href="`mailto:${contact}`">{{ contact }}</a></p>
  </div>
</template>

<style scoped>
.wb-share__row { display: flex; flex-wrap: wrap; gap: 10px; margin: 16px 0 28px; }
.wb-share__btn { padding: 7px 16px; border-radius: 20px; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg-soft); font-weight: 600; font-size: .92rem; text-decoration: none !important; cursor: pointer; color: var(--vp-c-text-1) !important; }
.wb-share__btn:hover { border-color: var(--vp-c-brand-1); }
.wb-share pre { white-space: pre-wrap; word-break: break-all; font-size: .8rem; padding: 10px; border-radius: 8px; background: var(--vp-code-block-bg); }
.wb-share__note { margin-top: 24px; color: var(--vp-c-text-2); }
</style>
