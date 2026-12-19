<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { theme } = useData()
const o = computed(() => theme.value.offer ?? {})
</script>

<template>
  <div class="wb-offer">
    <div class="wb-offer__card">
      <h3>Community</h3>
      <p class="wb-offer__price">Free</p>
      <p class="wb-offer__sub">Apache-2.0, forever</p>
      <ul>
        <li>Disposable Windows 11 / Server guests on macOS and Linux</li>
        <li>ISO download, unattended install, guest agent and web UI</li>
        <li>Signed catalog, declarative state, project mode</li>
        <li>Network forwards, host checks, JSON CLI</li>
      </ul>
      <a class="wb-offer__btn wb-offer__btn--alt" :href="withBase('/install')">Install Community</a>
    </div>
    <div class="wb-offer__card wb-offer__card--pro">
      <h3>Pro</h3>
      <p class="wb-offer__price">{{ o.price }}</p>
      <p class="wb-offer__sub">{{ o.pricePeriod }}<span v-if="o.trialDays"> · {{ o.trialDays }}-day free trial</span></p>
      <ul>
        <li>Everything in Community</li>
        <li>Saved installs: rebuild the same VM in about a minute</li>
        <li>Guest tray with live progress, on by default</li>
        <li>Host package cache: rebuild offline, download once</li>
        <li>Visual Studio, Node and .NET toolchain recipes</li>
        <li>Fail-closed provisioning and install diagnostics</li>
        <li>Remote managed hosts (preview)</li>
      </ul>
      <a v-if="o.checkoutUrl" class="wb-offer__btn" :href="o.checkoutUrl">Buy with a card</a>
      <a v-else-if="o.trialDays && o.proInstallScriptUrl" class="wb-offer__btn" href="#start-the-trial">Start the {{ o.trialDays }}-day trial</a>
      <p class="wb-offer__note">
        Sold and supported by {{ o.seller }}<span v-if="o.contactEmail"> · <a :href="`mailto:${o.contactEmail}`">{{ o.contactEmail }}</a></span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.wb-offer { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; margin: 24px 0; }
.wb-offer__card { border: 1px solid var(--vp-c-divider); border-radius: 12px; padding: 24px; background: var(--vp-c-bg-soft); }
.wb-offer__card--pro { border-color: var(--vp-c-brand-1); }
.wb-offer__card h3 { margin: 0 !important; }
.wb-offer__price { font-size: 2rem; font-weight: 700; margin: 8px 0 0; line-height: 1.2; }
.wb-offer__sub { color: var(--vp-c-text-2); margin: 4px 0 12px; }
.wb-offer__btn { display: inline-block; margin-top: 8px; padding: 8px 18px; border-radius: 20px; background: var(--vp-c-brand-1); color: var(--vp-c-white) !important; font-weight: 600; text-decoration: none !important; }
.wb-offer__btn--alt { background: var(--vp-c-default-soft); color: var(--vp-c-text-1) !important; }
.wb-offer__note { font-size: 0.9rem; color: var(--vp-c-text-2); margin: 12px 0 4px; }
.wb-offer pre { white-space: pre-wrap; word-break: break-all; font-size: 0.8rem; margin: 0; padding: 10px; border-radius: 8px; background: var(--vp-code-block-bg); }
</style>
