<script setup>
import { computed, ref, watch, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import { useTheme } from "../composables/useTheme";
import ProjectModules from "./ProjectModules.vue";
import ProjectScreen from "./ProjectScreen.vue";

const { t, tm, rt } = useI18n();
const { accent } = useTheme();
const features = (key) => {
  const list = tm(`projects.items.${key}.features`);
  return Array.isArray(list) ? list.map((el) => rt(el)) : [];
};

// Sectioned feature lists (title, feature items, optional reports); read leaf by leaf with t()
const GROUP_ICONS = ["fa-hand-holding-dollar", "fa-calculator", "fa-users"];
const groups = (key) => {
  const raw = tm(`projects.items.${key}.groups`);
  if (!Array.isArray(raw)) return [];
  return raw.map((g, gi) => {
    const base = `projects.items.${key}.groups.${gi}`;
    return {
      icon: GROUP_ICONS[gi] || "fa-layer-group",
      title: t(`${base}.title`),
      items: g.items.map((_, i) => ({
        name: t(`${base}.items.${i}.name`),
        detail: t(`${base}.items.${i}.detail`),
      })),
      reportsTitle: g.reports ? t(`${base}.reportsTitle`) : "",
      reports: (g.reports || []).map((_, i) => t(`${base}.reports.${i}`)),
    };
  });
};

// Detailed systems: a tab per module, plus the steps of a typical day
const MODULE_ICONS = {
  school: [
    "fa-user-graduate",
    "fa-clipboard-check",
    "fa-award",
    "fa-calendar-days",
    "fa-chalkboard-user",
    "fa-mobile-screen",
    "fa-shield-halved",
  ],
};
const modules = (key) => {
  const raw = tm(`projects.items.${key}.modules`);
  if (!Array.isArray(raw)) return [];
  return raw.map((m, mi) => {
    const base = `projects.items.${key}.modules.${mi}`;
    return {
      icon: MODULE_ICONS[key]?.[mi] || "fa-layer-group",
      title: t(`${base}.title`),
      summary: t(`${base}.summary`),
      items: m.items.map((_, i) => ({
        name: t(`${base}.items.${i}.name`),
        detail: t(`${base}.items.${i}.detail`),
      })),
      reportsTitle: m.reports ? t(`${base}.reportsTitle`) : "",
      reports: (m.reports || []).map((_, i) => t(`${base}.reports.${i}`)),
    };
  });
};
const flow = (key) => {
  const base = `projects.items.${key}.flow`;
  return {
    title: t(`${base}.title`),
    steps: tm(`${base}.steps`).map((_, i) => ({
      title: t(`${base}.steps.${i}.title`),
      detail: t(`${base}.steps.${i}.detail`),
    })),
  };
};

const projects = computed(() => [
  {
    screen: "loan",
    title: t("projects.items.loan.title"),
    status: t("projects.items.loan.status"),
    description: t("projects.items.loan.desc"),
    groups: groups("loan"),
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800",
    accentColor: accent.value,
    techStack: ["Vue.js", "Laravel", "MySQL"],
    delay: 0,
  },
  {
    screen: "hotel",
    title: t("projects.items.hotel.title"),
    status: t("projects.items.hotel.status"),
    description: t("projects.items.hotel.desc"),
    features: features("hotel"),
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    accentColor: accent.value,
    techStack: ["Vue.js", "Laravel", "MySQL"],
    delay: 150,
  },
  {
    screen: "pos",
    title: t("projects.items.pos.title"),
    status: t("projects.items.pos.status"),
    description: t("projects.items.pos.desc"),
    features: features("pos"),
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    accentColor: accent.value,
    techStack: [".NET Core", "C#", "SQL Server"],
    delay: 300,
  },
  {
    screen: "school",
    title: t("projects.items.school.title"),
    status: t("projects.items.school.status"),
    description: t("projects.items.school.desc"),
    modules: modules("school"),
    flow: flow("school"),
    image:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1200",
    accentColor: accent.value,
    techStack: ["Vue.js", "Laravel", "MySQL"],
    delay: 450,
  },
]);

// Feature popup
const selected = ref(null);
const open = (project) => (selected.value = project);
const close = () => (selected.value = null);
const onKey = (e) => e.key === "Escape" && close();

watch(selected, (val) => {
  // Stop the page scrolling behind the popup
  document.body.style.overflow = val ? "hidden" : "";
  if (val) window.addEventListener("keydown", onKey);
  else window.removeEventListener("keydown", onKey);
});

onUnmounted(() => {
  document.body.style.overflow = "";
  window.removeEventListener("keydown", onKey);
});
</script>

<template>
  <section
    id="projects"
    class="py-28 bg-page-alt relative overflow-hidden border-t border-slate-800/60"
  >


    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <!-- Header -->
      <div class="text-center mb-20" v-scroll-reveal>
        <span
          class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-300 uppercase bg-cyan-500/10 border border-cyan-500/20 px-5 py-2 rounded-full mb-6 backdrop-blur-sm"
        >
          <span class="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
          {{ t("projects.badge") }}
        </span>
        <h2
          class="text-4xl md:text-5xl lg:text-6xl font-extrabold text-strong tracking-tight"
        >
          {{ t("projects.title") }}
        </h2>
        <p
          class="mt-6 max-w-2xl text-lg md:text-xl text-slate-400 mx-auto leading-relaxed"
        >
          {{ t("projects.subtitle") }}
        </p>
      </div>

      <!-- Projects 2x2 grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        <!-- Wrapper takes scroll-reveal's inline transform so the card's hover transitions still work -->
        <div
          v-for="(project, index) in projects"
          :key="index"
          v-scroll-reveal="project.delay"
          v-touch-active
          class="group relative cursor-pointer focus:outline-none"
          :style="`--accent: ${project.accentColor}; --accent-soft: ${project.accentColor}66`"
          role="button"
          tabindex="0"
          :aria-label="`${project.title}: ${t('projects.viewFeatures')}`"
          @click="open(project)"
          @keydown.enter.space.prevent="open(project)"
        >

          <div
            class="relative flex md:h-[520px] flex-col rounded-2xl overflow-hidden border border-slate-800 group-live:border-(--accent-soft) transition-all duration-500 group-live:-translate-y-1.5 bg-slate-900"
          >
            <!-- Picture of the place the system is for: zooms a little on hover -->
            <div class="relative aspect-[27/19] overflow-hidden md:aspect-auto md:min-h-0 md:flex-1">
              <ProjectScreen
                :type="project.screen"
                class="transition-transform duration-700 ease-out group-live:scale-105"
              />
            </div>

            <!-- Status -->
            <div class="absolute top-3 right-3 md:top-5 md:right-5">
              <span
                class="theme-dark inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-950/70 border border-white/10 text-white"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                {{ project.status }}
              </span>
            </div>

            <!-- Bottom content -->
            <div class="relative p-6 lg:p-8 lg:pt-6">
              <div class="transition-transform duration-500 ease-out group-live:-translate-y-1">
                <h3
                  class="text-2xl lg:text-3xl font-bold text-strong group-live:text-(--accent) transition-colors duration-300"
                >
                  {{ project.title }}
                </h3>

                <!-- Description: always shown on phones, slides in on hover on larger screens -->
                <div
                  class="grid grid-rows-[1fr] opacity-100 mt-3 md:grid-rows-[0fr] md:opacity-0 md:mt-0 transition-all duration-500 ease-out md:group-live:grid-rows-[1fr] md:group-live:opacity-100 md:group-live:mt-3"
                >
                  <p class="overflow-hidden text-sm leading-relaxed text-slate-200">
                    {{ project.description }}
                  </p>
                </div>

                <!-- Tech stack -->
                <div class="flex flex-wrap gap-2 mt-5">
                  <span
                    v-for="tech in project.techStack"
                    :key="tech"
                    class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold backdrop-blur-md bg-slate-950/50 text-slate-200 border border-strong/10"
                  >
                    <span class="w-1.5 h-1.5 rounded-full" :style="`background: ${project.accentColor}`"></span>
                    {{ tech }}
                  </span>
                </div>

                <!-- Click hint -->
                <span
                  class="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-strong/80 group-live:text-(--accent) transition-colors duration-300"
                >
                  {{ t("projects.viewFeatures") }}
                  <i class="fas fa-arrow-right text-xs transition-transform duration-300 group-live:translate-x-1"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Feature popup -->
    <Teleport to="body">
      <Transition name="popup">
        <div
          v-if="selected"
          class="fixed inset-0 z-[55] flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          :aria-label="selected.title"
        >
          <!-- Backdrop -->
          <div class="theme-dark absolute inset-0 bg-slate-950/80" @click="close"></div>

          <!-- Panel -->
          <div
            class="popup-panel relative w-full max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-panel border shadow-2xl"
            :class="
              selected.modules?.length ? 'sm:max-w-5xl' : selected.groups?.length ? 'sm:max-w-3xl' : 'sm:max-w-2xl'
            "
            :style="`border-color: ${selected.accentColor}40`"
          >
            <!-- Header image -->
            <div class="relative h-44 sm:h-52">
              <img :src="selected.image" :alt="selected.title" class="absolute inset-0 w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent"></div>
              <button
                type="button"
                class="theme-dark absolute top-4 right-4 w-10 h-10 rounded-xl bg-slate-950/70 border border-white/10 text-white flex items-center justify-center hover:bg-slate-800 transition-colors"
                :aria-label="t('projects.close')"
                @click="close"
              >
                <i class="fas fa-xmark"></i>
              </button>
              <span
                class="theme-dark absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-slate-950/70 border border-white/10 text-white"
              >
                <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                {{ selected.status }}
              </span>
            </div>

            <div class="px-6 sm:px-8 pb-8 -mt-6 relative">
              <h3 class="text-2xl sm:text-3xl font-bold" :style="`color: ${selected.accentColor}`">
                {{ selected.title }}
              </h3>
              <p class="mt-3 max-w-3xl text-slate-300 leading-relaxed">{{ selected.description }}</p>

              <!-- Detailed system (e.g. school) -->
              <ProjectModules
                v-if="selected.modules?.length"
                :modules="selected.modules"
                :flow="selected.flow"
                :accent-color="selected.accentColor"
              />

              <!-- Features -->
              <h4 v-else class="mt-8 mb-4 text-xs font-bold uppercase tracking-widest text-slate-500">
                {{ t("projects.featuresTitle") }}
              </h4>

              <!-- Sectioned features (e.g. loan system) -->
              <div v-if="!selected.modules?.length && selected.groups?.length" class="space-y-5">
                <section
                  v-for="(group, gi) in selected.groups"
                  :key="group.title"
                  class="popup-item rounded-2xl border border-slate-800 bg-slate-800/30 p-5"
                  :style="`animation-delay: ${120 + gi * 80}ms`"
                >
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      :style="`background: ${selected.accentColor}20`"
                    >
                      <i class="fas text-sm" :class="group.icon" :style="`color: ${selected.accentColor}`"></i>
                    </span>
                    <h5 class="text-base font-bold text-strong">
                      <span :style="`color: ${selected.accentColor}`">{{ gi + 1 }}.</span>
                      {{ group.title }}
                    </h5>
                  </div>

                  <ul class="space-y-2.5">
                    <li v-for="item in group.items" :key="item.name" class="flex items-start gap-3 text-sm">
                      <i class="fas fa-check text-[10px] mt-1.5 shrink-0" :style="`color: ${selected.accentColor}`"></i>
                      <span class="text-slate-300">
                        <span class="font-semibold text-strong">{{ item.name }}:</span>
                        {{ item.detail }}
                      </span>
                    </li>
                  </ul>

                  <template v-if="group.reports.length">
                    <p class="mt-5 mb-3 flex items-center gap-2 text-xs font-bold text-slate-400">
                      <i class="fas fa-chart-column" :style="`color: ${selected.accentColor}`"></i>
                      {{ group.reportsTitle }}
                    </p>
                    <ul class="grid sm:grid-cols-2 gap-x-4 gap-y-2">
                      <li
                        v-for="report in group.reports"
                        :key="report"
                        class="flex items-start gap-2 text-xs text-slate-400"
                      >
                        <span class="w-1 h-1 rounded-full mt-1.5 shrink-0" :style="`background: ${selected.accentColor}`"></span>
                        {{ report }}
                      </li>
                    </ul>
                  </template>
                </section>
              </div>

              <!-- Simple feature list -->
              <ul v-else-if="!selected.modules?.length" class="grid sm:grid-cols-2 gap-3">
                <li
                  v-for="(feature, i) in selected.features"
                  :key="feature"
                  class="popup-item flex items-start gap-3 p-3 rounded-xl bg-slate-800/40 border border-slate-800 text-sm text-slate-200"
                  :style="`animation-delay: ${120 + i * 50}ms`"
                >
                  <span
                    class="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                    :style="`background: ${selected.accentColor}20`"
                  >
                    <i class="fas fa-check text-[10px]" :style="`color: ${selected.accentColor}`"></i>
                  </span>
                  <span class="pt-0.5">{{ feature }}</span>
                </li>
              </ul>

              <!-- Tech -->
              <h4 class="mt-8 mb-3 text-xs font-bold uppercase tracking-widest text-slate-500">
                {{ t("projects.technologies") }}
              </h4>
              <div class="flex flex-wrap gap-2">
                <span
                  v-for="tech in selected.techStack"
                  :key="tech"
                  class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/70 text-slate-200 border border-slate-700"
                >
                  <span class="w-1.5 h-1.5 rounded-full" :style="`background: ${selected.accentColor}`"></span>
                  {{ tech }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </section>
</template>

<style scoped>
/* Popup: backdrop fades, panel slides up; feature rows follow one by one */
.popup-enter-active,
.popup-leave-active {
  transition: opacity 0.3s ease;
}
.popup-enter-active .popup-panel,
.popup-leave-active .popup-panel {
  transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}
.popup-enter-from .popup-panel,
.popup-leave-to .popup-panel {
  transform: translateY(40px) scale(0.97);
}

.popup-item {
  animation: item-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
}
@keyframes item-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}
</style>
