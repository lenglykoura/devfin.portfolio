<script setup>
// Circuit lines from the Devfin logo. A glowing pulse runs along each line, and the end point
// lights up with a ripple when it arrives. Behind them: a faint dot grid and two soft glows.
const lines = [
  { d: "M-20 640 L220 400 L220 300 L330 190", dur: 7, delay: 0 },
  { d: "M120 800 L470 450 L470 330 L560 240", dur: 9, delay: 2.5 },
  { d: "M420 800 L700 520 L700 420 L860 260 L860 130", dur: 8, delay: 1.2 },
  { d: "M760 800 L980 580 L980 470 L1130 320", dur: 7.5, delay: 4 },
  { d: "M1060 800 L1290 570 L1290 260 L1390 160", dur: 10, delay: 0.6 },
  { d: "M1140 -20 L1140 140 L1080 200", dur: 6, delay: 3.2 },
  { d: "M1500 300 L1380 420 L1380 640 L1240 780", dur: 8.5, delay: 5.5 },
].map((l) => {
  const pts = l.d.match(/-?\d+ -?\d+/g).map((p) => p.split(" ").map(Number));
  const [x, y] = pts.at(-1);
  return { ...l, x, y, corners: pts.slice(1, -1) };
});
</script>

<template>
  <svg
    class="pointer-events-none absolute inset-0 z-0 h-full w-full"
    viewBox="0 0 1440 780"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <pattern id="hero-dots" width="28" height="28" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.2" fill="var(--color-accent)" />
      </pattern>
      <radialGradient id="hero-fade">
        <stop offset="0" stop-color="#fff" />
        <stop offset="1" stop-color="#fff" stop-opacity="0" />
      </radialGradient>
      <mask id="hero-dots-mask">
        <rect width="1440" height="780" fill="url(#hero-fade)" />
      </mask>
      <radialGradient id="hero-glow">
        <stop offset="0" stop-color="var(--color-accent)" stop-opacity="0.18" />
        <stop offset="1" stop-color="var(--color-accent)" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Soft light behind the text and the terminal -->
    <circle class="glow" cx="330" cy="330" r="380" fill="url(#hero-glow)" />
    <circle class="glow glow-b" cx="1130" cy="380" r="420" fill="url(#hero-glow)" />

    <!-- Dot grid, fading out toward the edges -->
    <rect width="1440" height="780" fill="url(#hero-dots)" mask="url(#hero-dots-mask)" opacity="0.09" />

    <g v-for="(l, i) in lines" :key="i" :style="`--dur: ${l.dur}s; --delay: ${l.delay}s`">
      <path :d="l.d" stroke="var(--color-accent)" stroke-opacity="0.12" stroke-width="2" stroke-linejoin="round" />
      <circle v-for="([cx, cy], j) in l.corners" :key="j" :cx="cx" :cy="cy" r="3" fill="var(--color-accent)" fill-opacity="0.25" />

      <!-- Pulse: a soft tail with a bright head at its front -->
      <path class="pulse tail" :d="l.d" pathLength="100" stroke="var(--color-accent)" stroke-width="2.5" stroke-linecap="round" />
      <path class="pulse head" :d="l.d" pathLength="100" stroke="var(--color-accent)" stroke-width="3.5" stroke-linecap="round" />

      <!-- End point: lights up and sends a ripple when the pulse arrives -->
      <circle class="ripple" :cx="l.x" :cy="l.y" r="7" stroke="var(--color-accent)" stroke-width="1.5" />
      <circle :cx="l.x" :cy="l.y" r="7" stroke="var(--color-accent)" stroke-opacity="0.35" stroke-width="2" />
      <circle class="core" :cx="l.x" :cy="l.y" r="3" fill="var(--color-accent)" />
    </g>
  </svg>
</template>

<style scoped>
.pulse,
.ripple {
  opacity: 0;
}
.tail { stroke-dasharray: 18 200; stroke-dashoffset: 18; }
.head { stroke-dasharray: 3 200; stroke-dashoffset: 3; }
.core { opacity: 0.35; }
.ripple,
.core {
  transform-box: fill-box;
  transform-origin: center;
}

@media (prefers-reduced-motion: no-preference) {
  /* Tail and head move the same distance, so the head stays at the front of the tail */
  .tail { animation: tail var(--dur) linear var(--delay) infinite; }
  .head { animation: head var(--dur) linear var(--delay) infinite; }
  .core { animation: core var(--dur) ease-out var(--delay) infinite; }
  .ripple { animation: ripple var(--dur) ease-out var(--delay) infinite; }
  .glow { animation: breathe 9s ease-in-out infinite; }
  .glow-b { animation-delay: -4.5s; }
}

/* The pulse reaches the end point at 60% of each cycle */
@keyframes tail {
  0% { stroke-dashoffset: 18; opacity: 0; }
  6% { opacity: 0.4; }
  58% { opacity: 0.4; }
  60%, 100% { stroke-dashoffset: -85; opacity: 0; }
}
@keyframes head {
  0% { stroke-dashoffset: 3; opacity: 0; }
  6% { opacity: 1; }
  58% { opacity: 1; }
  60%, 100% { stroke-dashoffset: -100; opacity: 0; }
}
@keyframes core {
  0%, 57% { opacity: 0.35; transform: scale(1); }
  61% { opacity: 1; transform: scale(1.6); }
  80%, 100% { opacity: 0.35; transform: scale(1); }
}
@keyframes ripple {
  0%, 59% { opacity: 0; transform: scale(1); }
  60% { opacity: 0.8; transform: scale(1); }
  85%, 100% { opacity: 0; transform: scale(3.2); }
}
@keyframes breathe {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}
</style>
