<script setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { useTheme } from "../composables/useTheme";

const { t } = useI18n();
const { accent } = useTheme();

const steps = computed(() => [
  {
    title: t("howWeWork.steps.describe.title"),
    description: t("howWeWork.steps.describe.desc"),
    icon: "fa-pen-to-square",
    step: "01",
    color: accent.value, // Sky Blue
  },
  {
    title: t("howWeWork.steps.match.title"),
    description: t("howWeWork.steps.match.desc"),
    icon: "fa-user-check",
    step: "02",
    color: accent.value, // Purple
  },
  {
    title: t("howWeWork.steps.connect.title"),
    description: t("howWeWork.steps.connect.desc"),
    icon: "fa-comments",
    step: "03",
    color: accent.value, // Teal
  },
  {
    title: t("howWeWork.steps.solve.title"),
    description: t("howWeWork.steps.solve.desc"),
    icon: "fa-flag-checkered",
    step: "04",
    color: accent.value, // Emerald
  },
]);
</script>

<template>
  <section
    id="how-it-works"
    class="py-28 bg-page relative overflow-hidden border-t border-slate-800/60"
  >


    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Header -->
      <div class="text-center mb-20" v-scroll-reveal>
        <span
          class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-300 uppercase bg-cyan-500/10 border border-cyan-500/20 px-5 py-2 rounded-full mb-6 backdrop-blur-sm"
        >
          <span class="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
          {{ t("howWeWork.badge") }}
        </span>
        <h2
          class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-strong tracking-tight"
        >
          {{ t("howWeWork.title") }}
        </h2>
        <p
          class="mt-6 max-w-2xl text-lg md:text-xl text-slate-400 mx-auto leading-relaxed"
        >
          {{ t("howWeWork.subtitle") }}
        </p>
      </div>

      <!-- Steps -->
      <div class="steps relative" v-in-view>
        <!-- Horizontal connector line (Desktop only) -->
        <div class="hidden lg:block absolute top-[27px] left-[calc(12.5%+28px)] right-[calc(12.5%+28px)] z-0">
          <div class="relative w-full h-px bg-slate-700/50">
            <!-- Draws itself through the steps, then a light keeps running along it -->
            <div class="step-line absolute inset-0 origin-left bg-cyan-400"></div>
            <div class="step-light absolute -top-[3px] h-[7px] w-[7px] rounded-full bg-white"></div>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          <div
            v-for="(item, index) in steps"
            :key="index"
            v-scroll-reveal="{ delay: index * 120 }"
            class="group relative flex flex-col items-center"
          >
            <!-- Step Number Circle — sits on top of the line -->
            <div class="step-dot relative z-10 mb-8" :style="`--d: ${index * 450}ms`">
              <div
                class="w-[56px] h-[56px] rounded-full flex items-center justify-center text-lg font-bold border-2 transition-all duration-300 group-hover:scale-110"
                :style="`
                  border-color: ${item.color};
                  color: ${item.color};
                  background: linear-gradient(${item.color}1a, ${item.color}1a), var(--color-page);
                  box-shadow: 0 0 0 6px var(--color-page), 0 0 20px ${item.color}15;
                `"
              >
                {{ item.step }}
              </div>
            </div>

            <!-- Card -->
            <div
              v-spotlight="item.color"
              class="relative bg-slate-900/90 backdrop-blur-sm p-8 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 h-full w-full text-center overflow-hidden"
            >
              <!-- Top accent line -->
              <div
                class="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] rounded-full opacity-60 group-hover:w-20 group-hover:opacity-100 transition-all duration-300"
                :style="`background-color: ${item.color}`"
              ></div>

              <!-- Icon -->
              <div
                class="w-12 h-12 rounded-xl flex items-center justify-center mb-5 mx-auto border transition-all duration-300 group-hover:scale-105"
                :style="`
                  border-color: ${item.color}30;
                  background: ${item.color}08;
                `"
              >
                <i
                  class="fas text-xl"
                  :class="item.icon"
                  :style="`color: ${item.color}`"
                ></i>
              </div>

              <h3 class="text-lg font-bold text-strong mb-3">
                {{ item.title }}
              </h3>

              <p class="text-slate-400 text-sm leading-relaxed">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.step-light {
  opacity: 0;
}
@media (prefers-reduced-motion: no-preference) {
  .step-line {
    transform: scaleX(0);
  }
  .in-view .step-line {
    transform: scaleX(1);
    transition: transform 1.6s ease-in-out;
  }
  .in-view .step-dot {
    animation: step-on 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) var(--d) both;
  }
  .in-view .step-light {
    animation: run 5s ease-in-out 1.8s infinite;
  }
}
@keyframes step-on {
  from { transform: scale(0.4); opacity: 0; }
}
@keyframes run {
  0% { left: 0; opacity: 0; }
  8%, 60% { opacity: 1; }
  70%, 100% { left: 100%; opacity: 0; }
}
</style>
