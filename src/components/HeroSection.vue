<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import CircuitLines from './CircuitLines.vue'
import CountUp from './CountUp.vue'
import HeroTerminal from './HeroTerminal.vue'

const { t } = useI18n()
const displayedText = ref('')
const targetText = 'Devfin.'
const typingSpeed = 150
const erasingSpeed = 100
const pauseDuration = 2000

const startTypingLoop = () => {
  let charIndex = 0
  let isDeleting = false

  const type = () => {
    if (isDeleting) {
      if (charIndex > 0) {
        charIndex--
        displayedText.value = targetText.substring(0, charIndex)
        setTimeout(type, erasingSpeed)
      } else {
        isDeleting = false
        setTimeout(type, 500) // Pause before re-typing
      }
    } else {
      if (charIndex < targetText.length) {
        charIndex++
        displayedText.value = targetText.substring(0, charIndex)
        setTimeout(type, typingSpeed)
      } else {
        isDeleting = true
        setTimeout(type, pauseDuration) // Pause at full text
      }
    }
  }

  type()
}

onMounted(() => {
  startTypingLoop()
})

// The terminal leans toward the mouse
const tilt = ref('')
const canTilt = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches
const onTilt = (e) => {
  if (!canTilt) return
  const rect = e.currentTarget.getBoundingClientRect()
  const x = (e.clientX - rect.left) / rect.width - 0.5
  const y = (e.clientY - rect.top) / rect.height - 0.5
  tilt.value = `perspective(1100px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)`
}
</script>

<template>
  <section id="home" class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-page text-strong">
    <CircuitLines />

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-12 items-center">

        <!-- Left Content -->
        <div class="text-left" v-scroll-reveal>
          <!-- Badge -->
          <span class="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-cyan-300 uppercase bg-cyan-500/10 border border-cyan-500/20 px-5 py-2 rounded-full mb-8 backdrop-blur-sm">
            <span class="flex h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
            {{ t('hero.badge') }}
          </span>

          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 leading-[1.15] min-h-[3.5rem] md:min-h-[4.5rem]">
            {{ t('hero.welcome') }}
            <span class="text-blue-500">{{ displayedText }}</span>
            <span class="text-blue-500 animate-pulse font-light">|</span>
          </h1>

          <p class="text-xl md:text-3xl font-medium text-slate-200 mb-6 tracking-wide">
            {{ t('hero.slogan.part1') }}
            <span class="text-blue-500">{{ t('hero.slogan.part2') }}</span>
          </p>

          <p class="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
            {{ t('hero.desc') }}
          </p>

          <div class="flex flex-col sm:flex-row gap-4 mb-12">
            <a href="#projects" class="group inline-flex justify-center items-center px-8 py-3.5 rounded-xl font-bold text-sm bg-blue-600 border border-blue-600 text-white hover:bg-blue-700 transition-all duration-300 hover:-translate-y-0.5">
              {{ t('hero.workBtn') }}
              <i class="fas fa-arrow-right ml-2 text-xs transition-transform group-hover:translate-x-1"></i>
            </a>
            <a href="#services" class="inline-flex justify-center items-center px-8 py-3.5 rounded-xl font-bold text-sm border border-slate-700 bg-slate-800/60 text-strong hover:bg-slate-700 hover:border-slate-600 transition-all duration-300 hover:-translate-y-0.5">
              {{ t('hero.serviceBtn') }}
            </a>
          </div>

          <!-- Social Proof -->
          <div class="flex items-center gap-4">
            <div class="flex -space-x-3">
              <div class="w-10 h-10 rounded-full border-2 border-page bg-blue-600 flex items-center justify-center text-xs text-white font-bold">A</div>
              <div class="w-10 h-10 rounded-full border-2 border-page bg-cyan-600 flex items-center justify-center text-xs text-white font-bold">B</div>
              <div class="w-10 h-10 rounded-full border-2 border-page bg-purple-600 flex items-center justify-center text-xs text-white font-bold">C</div>
              <div class="w-10 h-10 rounded-full border-2 border-page bg-slate-800 flex items-center justify-center text-xs text-strong font-bold">+</div>
            </div>
            <div class="text-sm">
              <div class="flex items-center gap-2">
                <p class="font-bold text-strong">{{ t('hero.socialProof.count') }}</p>
                <span class="flex gap-0.5 text-amber-400 text-[10px]">
                  <i v-for="n in 5" :key="n" class="fas fa-star"></i>
                </span>
              </div>
              <p class="text-slate-400 flex items-center gap-2">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> {{ t('hero.socialProof.status') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Right Content (Terminal) -->
        <div class="relative" v-scroll-reveal="{ delay: 200 }" @mousemove="onTilt" @mouseleave="tilt = ''">

          <!-- Terminal window -->
          <div
            class="relative rounded-2xl border border-slate-700 transition-transform duration-300 ease-out"
            :style="{ transform: tilt }"
          >
            <div class="rounded-2xl overflow-hidden bg-panel">
              <!-- Window Bar -->
              <div class="bg-slate-950/60 px-4 py-3 flex items-center justify-between border-b border-slate-800">
                <div class="flex space-x-2">
                  <div class="w-3 h-3 rounded-full bg-red-500/80"></div>
                  <div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                  <div class="w-3 h-3 rounded-full bg-green-500/80"></div>
                </div>
                <div class="text-xs text-slate-500 font-mono">devfin-terminal — -zsh</div>
                <div class="w-10"></div>
              </div>

              <!-- Terminal Content -->
              <HeroTerminal />
            </div>
          </div>

          <!-- Floating stat cards -->
          <div class="float-a hidden sm:flex absolute -top-6 -right-4 items-center gap-3 bg-panel border border-slate-700 rounded-xl px-4 py-3">
            <div class="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <i class="fas fa-arrow-trend-up text-blue-400 text-sm"></i>
            </div>
            <div>
              <p class="text-strong font-bold text-sm leading-none"><CountUp value="+40%" /></p>
              <p class="text-slate-500 text-[11px] mt-1 font-mono">efficiency</p>
            </div>
          </div>
          <div class="float-b hidden sm:flex absolute -bottom-12 -left-6 items-center gap-3 bg-panel border border-slate-700 rounded-xl px-4 py-3">
            <div class="w-9 h-9 rounded-lg bg-blue-500/15 border border-blue-500/20 flex items-center justify-center">
              <i class="fas fa-shield-halved text-blue-400 text-sm"></i>
            </div>
            <div>
              <p class="text-strong font-bold text-sm leading-none"><CountUp value="99.9%" /></p>
              <p class="text-slate-500 text-[11px] mt-1 font-mono">uptime</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
.float-a { animation: float 5s ease-in-out infinite; }
.float-b { animation: float 6s ease-in-out infinite 1s; }
</style>
