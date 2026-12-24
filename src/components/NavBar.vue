<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useI18n } from "vue-i18n";
import ThemeToggle from "./ThemeToggle.vue";
import { useTheme } from "../composables/useTheme";
import logoDark from "../assets/images/logo-main.png";
import logoWhite from "../assets/images/logo-white.png";

const { locale, t } = useI18n();
const { isLight } = useTheme();
const isMobileMenuOpen = ref(false);

// Use computed to make menu items reactive to language changes
const menuItems = computed(() => [
  { name: t("nav.home"), href: "#home" },
  { name: t("nav.work"), href: "#projects" },
  { name: t("nav.pricing"), href: "#pricing" },
  { name: t("nav.team"), href: "#team" },
]);

const toggleMenu = () => (isMobileMenuOpen.value = !isMobileMenuOpen.value);
const closeMenu = () => (isMobileMenuOpen.value = false);

// Reading progress line, and the menu link of the section on screen
const progressEl = ref(null);
const activeHref = ref("#home");
let rafId = null;

const updateScroll = () => {
  rafId = null;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progressEl.value) progressEl.value.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  const line = window.innerHeight * 0.4;
  const passed = menuItems.value.filter(({ href }) => {
    const section = document.querySelector(href);
    return section && section.getBoundingClientRect().top <= line;
  });
  activeHref.value = passed.at(-1)?.href ?? "#home";
};
const onScroll = () => {
  if (!rafId) rafId = requestAnimationFrame(updateScroll);
};

onMounted(() => {
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  updateScroll();
});
onUnmounted(() => {
  window.removeEventListener("scroll", onScroll);
  window.removeEventListener("resize", onScroll);
  if (rafId) cancelAnimationFrame(rafId);
});

const switchLang = () => {
  locale.value = locale.value === "en" ? "km" : "en";
};
</script>

<template>
  <!-- Dark Theme Navbar to match Hero -->
  <nav
    class="fixed w-full z-50 bg-nav/90 backdrop-blur-md border-b border-slate-800 transition-colors duration-300"
  >
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0 flex items-center">
          <img :src="isLight ? logoDark : logoWhite" alt="" width="34px" />
          <span class="font-bold text-xl tracking-tight text-strong ml-2"
            >Devfin.</span
          >
        </div>

        <!-- Desktop Menu -->
        <div class="hidden md:flex space-x-8 items-center">
          <a
            v-for="item in menuItems"
            :key="item.name"
            :href="item.href"
            class="relative py-1 hover:text-strong font-medium transition text-sm uppercase tracking-wide after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-blue-500 after:transition-transform after:duration-300"
            :class="activeHref === item.href ? 'text-strong after:scale-x-100' : 'text-slate-300 after:scale-x-0 hover:after:scale-x-100'"
          >
            {{ item.name }}
          </a>
        </div>

        <!-- Right Side Actions -->
        <div class="hidden md:flex gap-4 items-center">
          <ThemeToggle />

          <!-- Language Switcher -->
          <button
            @click="switchLang"
            class="text-slate-300 hover:text-strong font-bold text-xs uppercase border border-slate-700 rounded px-2 py-1 transition"
          >
            {{ locale === "en" ? "EN" : "KM" }}
          </button>

          <!-- Contact Button -->
          <a
            :href="`https://t.me/lenglykoura`"
            target="_blank"
            class="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-bold transition text-sm flex items-center gap-2"
          >
            {{ t("nav.contact") }}
          </a>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden flex items-center gap-4">
          <ThemeToggle />

          <!-- Mobile Language Switcher -->
          <button
            @click="switchLang"
            class="text-slate-300 hover:text-strong font-bold text-xs uppercase border border-slate-700 rounded px-2 py-1 transition"
          >
            {{ locale === "en" ? "EN" : "KM" }}
          </button>

          <button
            @click="toggleMenu"
            class="text-slate-300 hover:text-strong focus:outline-none"
          >
            <i
              class="fas"
              :class="isMobileMenuOpen ? 'fa-times' : 'fa-bars'"
            ></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Reading progress -->
    <div
      ref="progressEl"
      style="transform: scaleX(0)"
      class="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-cyan-400"
    ></div>

    <!-- Mobile Menu Panel -->
    <div
      v-show="isMobileMenuOpen"
      class="md:hidden bg-panel border-t border-slate-800 absolute w-full"
    >
      <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
        <a
          v-for="item in menuItems"
          :key="item.name"
          :href="item.href"
          @click="closeMenu"
          class="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-strong hover:bg-slate-800 transition"
        >
          {{ item.name }}
        </a>
      </div>
    </div>
  </nav>
</template>
