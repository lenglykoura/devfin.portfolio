<script setup>
import { nextTick, ref } from "vue";
import { useI18n } from "vue-i18n";

const props = defineProps({
  // [{ icon, title, summary, items: [{ name, detail }], reportsTitle, reports: [] }]
  modules: { type: Array, required: true },
  // { title, steps: [{ title, detail }] }
  flow: { type: Object, default: null },
  accentColor: { type: String, required: true },
});

const { t } = useI18n();

const active = ref(0);
const tabEls = ref([]);

const select = async (index) => {
  active.value = index;
  await nextTick();
  tabEls.value[index]?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
};

// Arrow keys move between tabs, as screen reader and keyboard users expect
const onKey = (e) => {
  const last = props.modules.length - 1;
  const next = {
    ArrowRight: active.value === last ? 0 : active.value + 1,
    ArrowDown: active.value === last ? 0 : active.value + 1,
    ArrowLeft: active.value === 0 ? last : active.value - 1,
    ArrowUp: active.value === 0 ? last : active.value - 1,
    Home: 0,
    End: last,
  }[e.key];
  if (next === undefined) return;
  e.preventDefault();
  select(next);
  tabEls.value[next]?.focus({ preventScroll: true });
};
</script>

<template>
  <div :style="`--accent: ${accentColor}; --accent-tint: ${accentColor}1f; --accent-line: ${accentColor}59`">
    <!-- How one day runs through the system -->
    <section v-if="flow" class="mt-8">
      <h4 class="text-lg font-bold text-strong">{{ flow.title }}</h4>
      <ol class="mt-5 grid gap-5 lg:grid-cols-4 lg:gap-4">
        <li v-for="(step, i) in flow.steps" :key="step.title" class="flow-step relative flex gap-4 lg:block">
          <span
            class="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-(--accent-line) bg-panel text-sm font-bold text-(--accent)"
          >
            {{ i + 1 }}
          </span>
          <div class="lg:mt-3 lg:pr-2">
            <p class="font-semibold leading-relaxed text-strong">{{ step.title }}</p>
            <p class="mt-1 text-sm leading-relaxed text-slate-400">{{ step.detail }}</p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Modules -->
    <section class="mt-10">
      <h4 class="text-lg font-bold text-strong">{{ t("projects.featuresTitle") }}</h4>

      <div class="mt-4 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
        <div
          role="tablist"
          :aria-label="t('projects.featuresTitle')"
          class="module-tabs -mx-6 flex gap-2 overflow-x-auto px-6 py-1 sm:-mx-8 sm:px-8 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
          @keydown="onKey"
        >
          <button
            v-for="(mod, i) in modules"
            :id="`module-tab-${i}`"
            :key="mod.title"
            :ref="(el) => (tabEls[i] = el)"
            type="button"
            role="tab"
            :aria-selected="active === i"
            :aria-controls="`module-panel-${i}`"
            :tabindex="active === i ? 0 : -1"
            class="flex shrink-0 items-center gap-3 rounded-xl border px-4 py-2.5 text-left text-sm font-semibold leading-relaxed transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
            :class="
              active === i
                ? 'border-(--accent-line) bg-(--accent-tint) text-strong'
                : 'border-slate-800 text-slate-400 hover:bg-slate-800/60 hover:text-strong lg:border-transparent'
            "
            @click="select(i)"
          >
            <i
              class="fas w-4 text-center text-sm"
              :class="[mod.icon, active === i ? 'text-(--accent)' : 'text-slate-500']"
              aria-hidden="true"
            ></i>
            <span class="whitespace-nowrap lg:whitespace-normal">{{ mod.title }}</span>
          </button>
        </div>

        <!-- Panels share one grid cell on large screens, so the popup keeps its height when switching -->
        <div class="mt-5 lg:mt-0 lg:grid">
          <div
            v-for="(mod, i) in modules"
            :id="`module-panel-${i}`"
            :key="mod.title"
            role="tabpanel"
            :aria-labelledby="`module-tab-${i}`"
            class="lg:col-start-1 lg:row-start-1"
            :class="active === i ? 'module-panel' : 'hidden lg:invisible lg:block'"
          >
            <p class="leading-relaxed text-slate-200">{{ mod.summary }}</p>

            <dl class="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <div v-for="item in mod.items" :key="item.name">
                <dt class="font-semibold leading-relaxed text-strong">{{ item.name }}</dt>
                <dd class="mt-1 text-sm leading-relaxed text-slate-400">{{ item.detail }}</dd>
              </div>
            </dl>

            <div v-if="mod.reports.length" class="mt-6 border-t border-slate-800 pt-5">
              <p class="text-sm font-semibold text-slate-200">{{ mod.reportsTitle }}</p>
              <ul class="mt-3 flex flex-wrap gap-2">
                <li
                  v-for="report in mod.reports"
                  :key="report"
                  class="rounded-md bg-slate-800/70 px-2.5 py-1 text-xs leading-relaxed text-slate-300"
                >
                  {{ report }}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Line joining the steps: down the side on phones, across the top on large screens */
.flow-step:not(:last-child)::before {
  content: "";
  position: absolute;
  background: var(--accent-line);
  left: 1rem;
  top: 2rem;
  bottom: -1.25rem;
  width: 1px;
}
@media (min-width: 64rem) {
  .flow-step:not(:last-child)::before {
    left: 2rem;
    right: -1rem;
    top: 1rem;
    bottom: auto;
    width: auto;
    height: 1px;
  }
}

.module-tabs {
  scrollbar-width: none;
}
.module-tabs::-webkit-scrollbar {
  display: none;
}

.module-panel {
  animation: panel-in 0.25s ease-out;
}
@keyframes panel-in {
  from {
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .module-panel {
    animation: none;
  }
}
</style>
