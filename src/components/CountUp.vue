<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";

// Counts up to the number inside `value` ("$200", "+40%", "99.9%") when it scrolls into view
const props = defineProps({
  value: { type: String, required: true },
  duration: { type: Number, default: 1400 },
});

const el = ref(null);
const progress = ref(1);
let observer = null;
let rafId = null;

const text = computed(() => {
  if (progress.value >= 1) return props.value;
  return props.value.replace(/\d+(\.\d+)?/, (n) => {
    const decimals = n.split(".")[1]?.length ?? 0;
    return (Number(n) * progress.value).toFixed(decimals);
  });
});

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  progress.value = 0;
  observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const p = Math.min((now - start) / props.duration, 1);
        progress.value = 1 - Math.pow(1 - p, 3);
        if (p < 1) rafId = requestAnimationFrame(step);
      };
      rafId = requestAnimationFrame(step);
    },
    { threshold: 0.4 }
  );
  observer.observe(el.value);
});

onUnmounted(() => {
  observer?.disconnect();
  if (rafId) cancelAnimationFrame(rafId);
});
</script>

<template>
  <!-- The invisible copy keeps the final width, so nothing beside it moves while counting -->
  <span ref="el" class="relative inline-block tabular-nums">
    <span class="opacity-0">{{ value }}</span>
    <span class="absolute left-0 top-0 whitespace-nowrap" aria-hidden="true">{{ text }}</span>
  </span>
</template>
