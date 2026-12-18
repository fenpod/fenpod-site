<script setup lang="ts">
/** Backdrop: base gradient + radial glows + grid (CSS variables in custom.css). */
</script>

<template>
  <div class="wb-bg" aria-hidden="true">
    <div class="wb-bg__base" />
    <div class="wb-bg__glow wb-bg__glow--a" />
    <div class="wb-bg__glow wb-bg__glow--b" />
    <div class="wb-bg__grid" />
  </div>
</template>

<style scoped>
.wb-bg {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

.wb-bg__base {
  position: absolute;
  inset: 0;
  background: var(--wb-page-bg);
}

.wb-bg__glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: var(--wb-glow-opacity, 0.55);
}

.wb-bg__glow--a {
  top: -20%;
  right: -10%;
  width: 720px;
  height: 720px;
  background: radial-gradient(closest-side, var(--wb-glow-a), transparent 70%);
  animation: wb-bg-drift-a 26s ease-in-out infinite;
}

.wb-bg__glow--b {
  bottom: -25%;
  left: -10%;
  width: 820px;
  height: 820px;
  background: radial-gradient(closest-side, var(--wb-glow-b), transparent 70%);
  animation: wb-bg-drift-b 32s ease-in-out infinite;
}

.wb-bg__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--wb-grid-line) 1px, transparent 1px),
    linear-gradient(90deg, var(--wb-grid-line) 1px, transparent 1px);
  background-size: var(--wb-grid-size, 48px) var(--wb-grid-size, 48px);
  mask-image: var(--wb-grid-mask);
  -webkit-mask-image: var(--wb-grid-mask);
}

@keyframes wb-bg-drift-a {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(-32px, 24px);
  }
}

@keyframes wb-bg-drift-b {
  0%,
  100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(28px, -24px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .wb-bg__glow {
    animation: none;
  }
}
</style>
