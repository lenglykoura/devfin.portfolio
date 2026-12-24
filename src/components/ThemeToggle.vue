<script setup>
import { useI18n } from "vue-i18n";
import { useTheme } from "../composables/useTheme";

const { t } = useI18n();
const { isLight, toggleTheme } = useTheme();
</script>

<template>
  <button
    type="button"
    class="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 text-slate-300 transition-colors hover:border-slate-500 hover:text-strong"
    :aria-label="t(isLight ? 'nav.themeDark' : 'nav.themeLight')"
    :title="t(isLight ? 'nav.themeDark' : 'nav.themeLight')"
    @click="toggleTheme"
  >
    <i class="fas text-sm" :class="isLight ? 'fa-moon' : 'fa-sun'" aria-hidden="true"></i>
  </button>
</template>
