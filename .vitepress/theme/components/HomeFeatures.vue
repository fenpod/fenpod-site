<script setup lang="ts">
import { withBase } from 'vitepress'
import zapIcon from '../icons/zap.svg?raw'
import scaleIcon from '../icons/scale.svg?raw'
import monitorIcon from '../icons/monitor.svg?raw'
import terminalIcon from '../icons/terminal.svg?raw'
import trashIcon from '../icons/trash-2.svg?raw'
import shieldIcon from '../icons/shield.svg?raw'

type FeatureTone = 'amber' | 'purple' | 'green' | 'cyan' | 'red' | 'blue'

interface Feature {
  icon: string
  tone: FeatureTone
  title: string
  details: string
  link: string
}

const features: Feature[] = [
  {
    icon: scaleIcon,
    tone: 'purple',
    title: 'No Windows licence to buy',
    details:
      'No product key needed: Fenpod installs without one and points you to Microsoft\'s free evaluation editions. They expire after 90–180 days, but your guest is rebuilt from project files in one command, so expiry no longer matters.',
    link: '/windows-iso',
  },
  {
    icon: zapIcon,
    tone: 'amber',
    title: 'Hands-off install',
    details: 'ISO download, unattended setup, drivers and guest agent: one command to a ready desktop, no clicks.',
    link: '/tour',
  },
  {
    icon: trashIcon,
    tone: 'red',
    title: 'Disposable by design',
    details: 'Break it, delete it, rebuild it. Software is declared in files you commit, so every rebuild is identical.',
    link: '/catalog',
  },
  {
    icon: monitorIcon,
    tone: 'green',
    title: 'macOS and Linux',
    details: 'Apple Silicon and Intel Macs, Linux x86_64 and aarch64. Keep your UNIX workflow; add Windows when you need it.',
    link: '/install',
  },
  {
    icon: terminalIcon,
    tone: 'cyan',
    title: 'Fully scriptable',
    details: 'CLI-first with JSON output; drive the guest through our agent, without RDP or WinRM.',
    link: '/cli-reference',
  },
  {
    icon: shieldIcon,
    tone: 'blue',
    title: 'Local by design',
    details: 'Your data never leaves your machine. Works offline, no cloud account, no per-minute bill.',
    link: '/why',
  },
]
</script>

<template>
  <section class="wb-features">
    <header class="wb-features__head">
      <h2 class="wb-features__heading">Why developers use it</h2>
      
    </header>

    <div class="wb-features__grid">
      <a
        v-for="f in features"
        :key="f.title"
        class="wb-features__card"
        :href="withBase(f.link)"
      >
        <div
          class="wb-features__icon"
          :class="`wb-features__icon--${f.tone}`"
          aria-hidden="true"
          v-html="f.icon"
        />
        <h3 class="wb-features__title">{{ f.title }}</h3>
        <p class="wb-features__details">{{ f.details }}</p>
      </a>
    </div>

    <p class="wb-features__proof">
      Under the hood:
      <a :href="withBase('/catalog')">signed public catalog</a>
      ·
      <a :href="withBase('/catalog')">declarative state</a>
      · resumable verified downloads
      · Microsoft ISO resolve
      · guest agent with live progress and tray (Pro)
      · remote managed hosts (Pro)
    </p>
  </section>
</template>

<style scoped>
.wb-features {
  padding: 48px 24px 24px;
  max-width: 1100px;
  margin: 0 auto;
}

.wb-features__head {
  text-align: center;
  margin-bottom: 36px;
}

.wb-features__heading {
  font-size: clamp(28px, 3vw, 36px);
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
  margin: 0 0 10px;
  line-height: 1.15;
}

.wb-features__lead {
  margin: 0 auto;
  max-width: 520px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.wb-features__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.wb-features__card {
  display: flex;
  flex-direction: column;
  padding: 28px;
  border-radius: 16px;
  text-decoration: none;
  color: inherit;
  background: var(--wb-feature-card-bg);
  border: 1px solid var(--wb-feature-card-border);
  transition:
    border-color 0.2s ease,
    transform 0.2s ease,
    box-shadow 0.2s ease,
    background 0.2s ease;
}

.wb-features__card:hover {
  border-color: var(--wb-feature-card-hover-border);
  transform: translateY(-2px);
  box-shadow: var(--wb-feature-card-hover-shadow);
}

.wb-features__icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
  flex-shrink: 0;
}

.wb-features__icon :deep(svg) {
  width: 28px;
  height: 28px;
  display: block;
}

.wb-features__icon--amber {
  background: rgba(245, 158, 11, 0.14);
}
.wb-features__icon--purple {
  background: rgba(124, 58, 237, 0.14);
}
.wb-features__icon--green {
  background: rgba(16, 185, 129, 0.14);
}
.wb-features__icon--cyan {
  background: rgba(6, 182, 212, 0.14);
}
.wb-features__icon--red {
  background: rgba(239, 68, 68, 0.14);
}
.wb-features__icon--blue {
  background: rgba(37, 99, 235, 0.14);
}

.wb-features__title {
  font-size: 18px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  margin: 0 0 8px;
  line-height: 1.3;
}

.wb-features__details {
  margin: 0;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.wb-features__proof {
  margin: 28px 0 0;
  text-align: center;
  font-size: 14px;
  color: var(--vp-c-text-2);
}

.wb-features__proof a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
  font-weight: 500;
}

.wb-features__proof a:hover {
  text-decoration: underline;
}

@media (max-width: 960px) {
  .wb-features__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .wb-features {
    padding-top: 36px;
  }

  .wb-features__grid {
    grid-template-columns: 1fr;
  }
}
</style>
