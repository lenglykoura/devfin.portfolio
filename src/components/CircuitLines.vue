<script setup>
// Circuit lines from the Devfin logo, with light travelling along them
const lines = [
  { d: "M-20 640 L220 400 L220 300 L330 190", x: 330, y: 190, dur: 7, delay: 0 },
  { d: "M120 800 L470 450 L470 330 L560 240", x: 560, y: 240, dur: 9, delay: 2.5 },
  { d: "M420 800 L700 520 L700 420 L860 260 L860 130", x: 860, y: 130, dur: 8, delay: 1.2 },
  { d: "M760 800 L980 580 L980 470 L1130 320", x: 1130, y: 320, dur: 7.5, delay: 4 },
  { d: "M1060 800 L1290 570 L1290 260 L1390 160", x: 1390, y: 160, dur: 10, delay: 0.6 },
];
</script>

<template>
  <svg
    class="pointer-events-none absolute inset-0 z-0 h-full w-full"
    viewBox="0 0 1440 780"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    aria-hidden="true"
  >
    <g v-for="(l, i) in lines" :key="i">
      <path :d="l.d" stroke="var(--color-accent)" stroke-opacity="0.13" stroke-width="2" />
      <circle :cx="l.x" :cy="l.y" r="7" stroke="var(--color-accent)" stroke-opacity="0.3" stroke-width="2" />
      <path
        class="pulse"
        :d="l.d"
        pathLength="100"
        stroke="var(--color-accent)"
        stroke-width="2"
        stroke-linecap="round"
        :style="`animation-duration: ${l.dur}s; animation-delay: ${l.delay}s`"
      />
    </g>
  </svg>
</template>

<style scoped>
.pulse {
  stroke-dasharray: 9 200;
  stroke-dashoffset: 10;
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .pulse {
    animation: travel linear infinite;
  }
}
@keyframes travel {
  0% { stroke-dashoffset: 10; opacity: 0; }
  8% { opacity: 0.75; }
  55% { opacity: 0.75; }
  65%, 100% { stroke-dashoffset: -100; opacity: 0; }
}
</style>
