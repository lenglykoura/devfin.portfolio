import { computed, nextTick, ref } from "vue";

const STORAGE_KEY = "devfin-theme";

// index.html sets the class before the first paint; this only reads it
const isLight = ref(document.documentElement.classList.contains("light"));

// The brand blue on light; a slightly lighter shade on dark, so text on it stays readable.
// Same values as --color-accent in style.css (hex here, because some styles add an alpha, e.g. `${accent}40`)
const accent = computed(() => (isLight.value ? "#2563eb" : "#3b82f6"));

const apply = async () => {
  isLight.value = !isLight.value;
  document.documentElement.classList.toggle("light", isLight.value);
  try {
    localStorage.setItem(STORAGE_KEY, isLight.value ? "light" : "dark");
  } catch {
    // Storage can be blocked; the theme still changes for this visit
  }
  await nextTick();
};

// The new theme opens as a circle from the button that was pressed
const toggleTheme = async (event) => {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || still) return apply();

  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  try {
    await document.startViewTransition(apply).ready;
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 600, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
    );
  } catch {
    // The transition was skipped (e.g. a second quick press); the theme itself has changed
  }
};

export const useTheme = () => ({ isLight, accent, toggleTheme });
