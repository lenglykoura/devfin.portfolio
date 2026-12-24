<script setup>
import { computed, onMounted, onUnmounted, ref } from "vue";

// Types each command, then shows its result. Runs once, then rests on the finished text.
const lines = [
  {
    parts: [
      { text: "$ ", cls: "text-slate-500" },
      { text: "find solution " },
      { text: "--type ", cls: "text-accent" },
      { text: '"smart-system"', cls: "text-code-string" },
    ],
    note: "Analyzing requirements...",
    done: "Optimization complete. System efficiency increased by 40%.",
  },
  {
    parts: [
      { text: "$ ", cls: "text-slate-500" },
      { text: "deploy " },
      { text: "--target ", cls: "text-accent" },
      { text: '"enterprise-cloud"', cls: "text-code-string" },
    ],
    note: "Connecting to secure environment...",
    done: "Deployment successful! Real solutions delivered.",
  },
  {
    parts: [
      { text: "$ ", cls: "text-slate-500" },
      { text: "init-growth " },
      { text: "--mode ", cls: "text-accent" },
      { text: '"scale"', cls: "text-code-string" },
    ],
  },
];
const length = (line) => line.parts.reduce((n, p) => n + p.text.length, 0);

const current = ref(lines.length); // line being typed
const typed = ref(0); // characters typed on it
const stage = ref(0); // 1: note shown, 2: result shown
const online = computed(() => current.value >= lines.length);

const rendered = computed(() =>
  lines.map((line, i) => {
    let left = i < current.value ? Infinity : i === current.value ? typed.value : 0;
    const parts = line.parts.map((p) => {
      const on = Math.max(0, Math.min(p.text.length, left));
      left -= p.text.length;
      return { cls: p.cls, on: p.text.slice(0, on), off: p.text.slice(on) };
    });
    const shown = i < current.value ? 2 : i === current.value ? stage.value : 0;
    return { ...line, parts, shown, active: i === Math.min(current.value, lines.length - 1) };
  })
);

let timer = null;
const wait = (ms) => new Promise((resolve) => (timer = setTimeout(resolve, ms)));

const play = async () => {
  for (let i = 0; i < lines.length; i++) {
    current.value = i;
    typed.value = 2;
    stage.value = 0;
    await wait(350);
    while (typed.value < length(lines[i])) {
      typed.value++;
      await wait(28 + Math.random() * 40);
    }
    if (lines[i].note) {
      await wait(250);
      stage.value = 1;
      await wait(750);
      stage.value = 2;
      await wait(500);
    }
  }
  await wait(400);
  current.value = lines.length;
};

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  play();
});
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <!-- Text not typed yet is transparent, so the window keeps its size -->
  <div class="p-6 text-sm font-medium leading-relaxed min-h-[320px]" style="font-family: 'Fira Code', monospace">
    <template v-for="(line, i) in rendered" :key="i">
      <div class="text-strong" :class="line.note ? 'mb-4' : 'mb-2'">
        <span v-for="(p, pi) in line.parts" :key="pi" :class="p.cls"
          ><span>{{ p.on }}</span
          ><span v-if="pi === line.parts.length - 1 && line.active" class="caret text-cyan-400">_</span
          ><span class="opacity-0">{{ p.off }}</span></span
        >
      </div>
      <div v-if="line.note" class="mb-4 text-slate-400">
        <span class="transition-opacity duration-300" :class="line.shown > 0 ? 'opacity-100' : 'opacity-0'">{{ line.note }}</span
        ><br />
        <span class="text-code-done transition-opacity duration-300" :class="line.shown > 1 ? 'opacity-100' : 'opacity-0'"
          ><i class="fas fa-check text-[10px] mr-1"></i>{{ line.done }}</span
        >
      </div>
    </template>

    <div
      class="mt-8 flex items-center gap-2 p-3 bg-blue-600/10 border border-blue-600/20 rounded-lg text-blue-300 text-xs transition-all duration-500"
      :class="online ? 'opacity-100' : 'opacity-0 translate-y-2'"
    >
      <span class="w-2 h-2 rounded-full bg-code-done animate-pulse"></span>
      Devfin Core Online.
    </div>
  </div>
</template>

<style scoped>
/* Zero width, so the caret never pushes the text beside it */
.caret {
  display: inline-block;
  width: 0;
  animation: blink 1s steps(2) infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}
</style>
