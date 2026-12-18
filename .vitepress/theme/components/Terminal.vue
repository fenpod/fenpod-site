<script setup lang="ts">
interface Line {
  prompt?: string
  text?: string
  output?: string
  cursor?: boolean
}

defineProps<{ lines: Line[]; title?: string }>()
</script>

<template>
  <div class="wb-term" role="img" :aria-label="title || 'Terminal example'">
    <div class="wb-term__chrome">
      <span class="wb-term__dot wb-term__dot--red" />
      <span class="wb-term__dot wb-term__dot--amber" />
      <span class="wb-term__dot wb-term__dot--green" />
    </div>
    <pre class="wb-term__body"><span
        v-for="(line, i) in lines"
        :key="i"
        class="wb-term__line"
      ><span v-if="line.prompt" class="wb-term__prompt">{{ line.prompt }}</span><span
          v-if="line.text"
          class="wb-term__cmd"
        > {{ line.text }}</span><span
          v-if="line.output"
          class="wb-term__out"
        >{{ line.output }}</span><span v-if="line.cursor" class="wb-term__cursor" />{{ '\n' }}</span></pre>
  </div>
</template>

<style scoped>
.wb-term {
  background: linear-gradient(180deg, #111b34 0%, #0d1730 100%);
  border: 1px solid rgba(96, 130, 196, 0.22);
  border-radius: 14px;
  box-shadow:
    0 24px 60px rgba(5, 10, 25, 0.55),
    0 2px 6px rgba(5, 10, 25, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.04);
  overflow: hidden;
  font-family:
    'JetBrains Mono', 'Fira Code', ui-monospace, SFMono-Regular, Menlo, monospace;
  width: 100%;
  max-width: 480px;
}

.wb-term__chrome {
  display: flex;
  gap: 8px;
  padding: 14px 16px;
  border-bottom: 1px solid rgba(96, 130, 196, 0.14);
  background: rgba(11, 18, 38, 0.6);
}

.wb-term__dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: inline-block;
}
.wb-term__dot--red {
  background: #ff5f57;
}
.wb-term__dot--amber {
  background: #febc2e;
}
.wb-term__dot--green {
  background: #28c840;
}

.wb-term__body {
  margin: 0;
  padding: 20px 22px 24px;
  color: #e2e8f0;
  font-size: 14px;
  line-height: 1.85;
  background: transparent;
  white-space: pre;
  overflow-x: auto;
}

.wb-term__prompt {
  color: #4ade80;
  font-weight: 600;
  user-select: none;
}

.wb-term__cmd {
  color: #f8fafc;
}

.wb-term__out {
  color: #94a3b8;
}

.wb-term__cursor {
  display: inline-block;
  width: 8px;
  height: 1.05em;
  background: #93c5fd;
  margin-left: 6px;
  vertical-align: text-bottom;
  animation: wb-term-blink 1.1s steps(2, end) infinite;
}

@keyframes wb-term-blink {
  to {
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .wb-term__cursor {
    animation: none;
  }
}
</style>
