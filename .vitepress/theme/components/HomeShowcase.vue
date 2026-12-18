<script setup lang="ts">
import { withBase } from 'vitepress'
const items = [
  { video: '10-windows-install', title: 'Windows installs itself', text: 'One command, no clicks: from ISO to a ready desktop.', link: '/tour#windows-installs-itself' },
  { video: '11-guest-apply-tray', title: 'You see every step', text: 'Our own tray in the guest shows live progress, even when Windows is busy.', link: '/tour#our-own-guest-tools' },
  { image: 'webui-catalog', title: 'And every result', text: 'The agent web UI: jobs, logs, installed packages.', link: '/tour#agent-web-ui' },
]
</script>

<template>
  <section class="wb-show">
    <h2 class="wb-show__heading">See it work</h2>
    <div class="wb-show__grid">
      <a v-for="i in items" :key="i.title" class="wb-show__card" :href="withBase(i.link)">
        <video v-if="i.video" autoplay muted loop playsinline :poster="withBase(`/media/${i.video}.poster.webp`)">
          <source :src="withBase(`/media/${i.video}.webm`)" type="video/webm" />
          <source :src="withBase(`/media/${i.video}.mp4`)" type="video/mp4" />
        </video>
        <img v-else :src="withBase(`/media/${i.image}.webp`)" :alt="i.title" loading="lazy" />
        <h3>{{ i.title }}</h3>
        <p>{{ i.text }}</p>
      </a>
    </div>
    <p class="wb-show__more"><a :href="withBase('/tour')">Watch the full tour →</a></p>
  </section>
</template>

<style scoped>
.wb-show { max-width: 1152px; margin: 0 auto; padding: 48px 24px 8px; }
.wb-show__heading { text-align: center; font-size: 1.8rem; font-weight: 700; margin-bottom: 24px; }
.wb-show__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
.wb-show__card { display: block; border: 1px solid var(--vp-c-divider); border-radius: 12px; overflow: hidden; background: var(--vp-c-bg-soft); text-decoration: none !important; color: inherit; transition: border-color .2s; }
.wb-show__card:hover { border-color: var(--vp-c-brand-1); }
.wb-show__card video, .wb-show__card img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; display: block; background: #111; }
.wb-show__card h3 { margin: 14px 16px 4px; font-size: 1.05rem; font-weight: 600; }
.wb-show__card p { margin: 0 16px 16px; color: var(--vp-c-text-2); font-size: .92rem; }
.wb-show__more { text-align: center; margin-top: 16px; }
</style>
