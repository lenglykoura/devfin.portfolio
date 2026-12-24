<script setup>
// A small standing person for ProjectScreen. The feet are at 0,0, so place it with a transform on the ground line.
defineProps({
  shirt: { type: String, default: "#2563eb" },
  trousers: { type: String, default: "#1e293b" },
  skin: { type: String, default: "#e8b48c" },
  hair: { type: String, default: "#1f1720" },
  longHair: Boolean,
  backpack: { type: String, default: "" }, // color; empty means none
  waving: Boolean,
});
</script>

<template>
  <g>
    <rect v-if="backpack" x="-25" y="-70" width="18" height="34" rx="7" :fill="backpack" />
    <path v-if="longHair" d="M-15 -96 q0 -16 15 -16 q15 0 15 16 v18 h-30 z" :fill="hair" />
    <!-- Legs and shoes -->
    <path d="M-7 -36 V-4 M7 -36 V-4" :stroke="trousers" stroke-width="11" fill="none" />
    <path d="M-12 -3 h11 M2 -3 h13" stroke="#0f172a" stroke-width="6" stroke-linecap="round" />
    <!-- Body -->
    <path d="M-16 -32 V-62 q0 -14 14 -14 h4 q14 0 14 14 V-32 z" :fill="shirt" />
    <path v-if="backpack" d="M-8 -75 q-5 14 -3 26" stroke-width="4" fill="none" :stroke="backpack" />
    <!-- Arms -->
    <path d="M-13 -64 q-7 12 -4 26" :stroke="shirt" stroke-width="8" stroke-linecap="round" fill="none" />
    <circle cx="-17" cy="-35" r="4.5" :fill="skin" />
    <g :class="{ wave: waving }">
      <path :d="waving ? 'M12 -66 L25 -84' : 'M12 -64 L30 -54'" :stroke="shirt" stroke-width="8" stroke-linecap="round" fill="none" />
      <circle :cx="waving ? 28 : 34" :cy="waving ? -89 : -52" r="4.5" :fill="skin" />
    </g>
    <!-- Head -->
    <rect x="-4" y="-83" width="8" height="10" :fill="skin" />
    <circle cx="0" cy="-94" r="14" :fill="skin" />
    <path d="M-14.5 -94 q-1 -17 14.5 -17 q15.5 0 14.5 15 q-8 -1 -12 -6 q-5 7 -17 8 z" :fill="hair" />
    <circle cx="2" cy="-92" r="1.5" fill="#1f1720" />
    <circle cx="10" cy="-92" r="1.5" fill="#1f1720" />
    <path d="M3 -86 q3 3 6 0" stroke="#1f1720" stroke-width="1.5" stroke-linecap="round" fill="none" />
  </g>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .wave {
    transform-origin: 12px -66px;
    animation: wave 1.6s ease-in-out infinite alternate;
  }
}
@keyframes wave {
  from { transform: rotate(-10deg); }
  to { transform: rotate(14deg); }
}
</style>
