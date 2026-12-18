<script setup lang="ts">
import Terminal from './Terminal.vue'

const steps = [
  { num: '1', title: 'Install Community CLI', detail: 'curl …/fenpod/…/install.sh | bash' },
  { num: '2', title: 'Run the wizard', detail: 'fenpod quickstart' },
  { num: '3', title: 'Launch your VM', detail: 'fenpod project up --from-scratch' },
]
</script>

<template>
  <section class="wb-quick">
    <div class="wb-quick__inner">
      <header class="wb-quick__head">
        <h2 class="wb-quick__title">Three commands to a Windows VM</h2>
        <p class="wb-quick__sub">
          Free and open source. Need more? See
          <a href="./pricing">Pro</a>
          
        </p>
      </header>

      <Terminal
        class="wb-quick__term"
        title="Quick start commands"
        :lines="[
          { prompt: '$', text: 'curl -fsSL https://raw.githubusercontent.com/fenpod/fenpod/main/install.sh | bash' },
          { prompt: '$', text: 'fenpod quickstart' },
          { prompt: '$', text: 'fenpod project up --from-scratch' },
        ]"
      />

      <ol class="wb-quick__steps">
        <li v-for="s in steps" :key="s.num" class="wb-quick__step">
          <span class="wb-quick__num">{{ s.num }}</span>
          <div>
            <div class="wb-quick__step-title">{{ s.title }}</div>
            <code class="wb-quick__step-detail">{{ s.detail }}</code>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.wb-quick {
  padding: 64px 24px 96px;
  position: relative;
}

.wb-quick__inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.wb-quick__head {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.wb-quick__title {
  font-size: 32px;
  font-weight: 700;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
  margin: 0;
  border: none;
  padding: 0;
}

.wb-quick__sub {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 16px;
}

.wb-quick__term {
  align-self: stretch;
  max-width: none;
}

.wb-quick__steps {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}

.wb-quick__step {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.wb-quick__num {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgba(37, 99, 235, 0.18);
  color: #60a5fa;
  font-size: 13px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid rgba(96, 165, 250, 0.35);
}

.wb-quick__step-title {
  color: var(--vp-c-text-1);
  font-weight: 600;
  margin-bottom: 4px;
}

.wb-quick__step-detail {
  color: var(--vp-c-text-2);
  font-size: 13px;
  font-family:
    'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  background: transparent;
  padding: 0;
}

@media (max-width: 720px) {
  .wb-quick__steps {
    grid-template-columns: 1fr;
  }
  .wb-quick__title {
    font-size: 26px;
  }
}
</style>
