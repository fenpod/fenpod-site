<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
const { theme } = useData()
const o = computed(() => theme.value.offer ?? {})
</script>

<template>
  <section class="wb-close">
    <div class="wb-close__card">
      <h3>Community</h3>
      <p>Free and open source. Everything you need for disposable Windows VMs.</p>
      <a class="wb-close__btn wb-close__btn--alt" :href="withBase('/install')">Install free</a>
    </div>
    <div class="wb-close__card wb-close__card--pro">
      <h3>Pro</h3>
      <p>Guest tray, toolchains, offline cache, install diagnostics.<template v-if="o.price"> {{ o.price }} {{ o.pricePeriod }}.</template></p>
      <a class="wb-close__btn" :href="withBase('/pricing')">{{ o.trialDays ? `Try free for ${o.trialDays} days` : 'See Pro' }}</a>
    </div>
    <div class="wb-close__card">
      <h3>Like it?</h3>
      <p>Tell a colleague who still fights with Windows VMs.</p>
      <a class="wb-close__btn wb-close__btn--alt" :href="withBase('/share')">Share Fenpod</a>
    </div>
  </section>
</template>

<style scoped>
.wb-close { max-width: 1152px; margin: 0 auto; padding: 24px 24px 64px; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
.wb-close__card { border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 22px; background: var(--vp-c-bg-soft); }
.wb-close__card--pro { border-color: var(--vp-c-brand-1); }
.wb-close__card h3 { margin: 0 0 6px; font-size: 1.15rem; font-weight: 700; }
.wb-close__card p { margin: 0 0 14px; color: var(--vp-c-text-2); font-size: .95rem; }
.wb-close__btn { display: inline-block; padding: 7px 16px; border-radius: 20px; background: var(--vp-c-brand-1); color: var(--vp-c-white) !important; font-weight: 600; text-decoration: none !important; font-size: .92rem; }
.wb-close__btn--alt { background: var(--vp-c-default-soft); color: var(--vp-c-text-1) !important; }
</style>
