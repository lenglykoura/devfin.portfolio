<script setup>
import { useI18n } from "vue-i18n";

// Picture for each project card: a simple drawing of the business (bank, hotel, shop, school)
// with a small screen of our system floating in front of it. Drawn as SVG with the site's theme
// colours, so it follows dark/light mode. Text comes from `signs` and `screens` in translate.js.
// (Earlier versions: cartoon scenes in commit b9f324b.)
defineProps({
  type: { type: String, required: true }, // loan | hotel | pos | school
});

const { t } = useI18n();

// Loan screen
const loanBars = [14, 21, 17, 26, 23, 32, 35];
const loanRows = [
  { name: 0, amount: "$1,200", status: "ok" },
  { name: 2, amount: "$2,000", status: "warn" },
];

// Hotel building: window lights per floor; 1 lit, 2 warm light, 0 dark. One window blinks.
const hotelWindows = [
  [1, 0, 2, 1],
  [0, 1, 1, 0],
  [2, 1, 0, 1],
  [1, 0, 1, 2],
  [0, 2, 1, 1],
];
// Hotel screen: 1 occupied, 0 free, 2 cleaning
const rooms = [1, 0, 1, 2, 1, 1, 0, 1];

// Shop screen: items point into screens.pos.products; 2.50 + 3.00 + 4.50 = 10.00
const receipt = [
  { item: 0, price: "$2.50" },
  { item: 2, price: "$3.00" },
  { item: 4, price: "$4.50" },
];
// Goods on the shop window shelves: x, shelf, colour
const goods = [
  [92, 0, "warn"], [108, 0, "acc"], [124, 0, "ok"], [148, 0, "warn"], [166, 0, "acc"],
  [94, 1, "ok"], [112, 1, "warn"], [132, 1, "acc"], [152, 1, "ok"], [170, 1, "warn"],
];

// School screen: name index and arrival time (null = absent)
const students = [
  { name: 0, time: "7:02" },
  { name: 1, time: "7:05" },
  { name: 3, time: null },
];
</script>

<template>
  <svg
    v-in-view
    class="block h-full w-full"
    viewBox="0 0 540 288"
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
  >
    <rect x="-300" y="-300" width="1140" height="920" class="bg" />
    <rect x="-300" y="268" width="1140" height="400" class="ground" />

    <!-- ===== Business building ===== -->

    <!-- Bank -->
    <g v-if="type === 'loan'">
      <rect x="56" y="256" width="228" height="12" class="ln2" />
      <rect x="68" y="246" width="204" height="10" class="col" />
      <rect x="80" y="150" width="180" height="96" class="bld" />
      <rect v-for="x in [92, 120, 204, 232]" :key="x" :x="x" y="152" width="16" height="94" class="col" />
      <rect x="150" y="190" width="40" height="56" rx="4" class="door" />
      <rect x="169" y="196" width="2" height="50" class="ln2" />
      <rect x="72" y="134" width="196" height="18" class="ln2" />
      <text x="170" y="147" class="sign">{{ t("signs.loan") }}</text>
      <path d="M64 134 L170 86 L276 134 Z" class="col" />
      <circle cx="170" cy="115" r="13" class="warn" />
      <text x="170" y="120" class="coin">$</text>
    </g>

    <!-- Hotel -->
    <g v-else-if="type === 'hotel'">
      <rect x="114" y="38" width="102" height="24" rx="5" class="acc" />
      <text x="165" y="54" class="sign-on">{{ t("signs.hotel") }}</text>
      <rect x="84" y="62" width="162" height="12" class="ln2" />
      <rect x="90" y="74" width="150" height="194" class="bld" />
      <g v-for="(floor, row) in hotelWindows" :key="row">
        <rect
          v-for="(light, col) in floor"
          :key="col"
          :x="106 + col * 32"
          :y="86 + row * 26"
          width="20"
          height="16"
          rx="2"
          :class="[light === 1 ? 'lit' : light === 2 ? 'lit-warm' : 'door', { blink: row === 2 && col === 0 }]"
        />
      </g>
      <path d="M131 222 h68 l8 12 h-84 z" class="acc" />
      <rect x="147" y="234" width="36" height="34" class="door" />
      <rect x="164" y="238" width="2" height="30" class="ln2" />
    </g>

    <!-- Shop -->
    <g v-else-if="type === 'pos'">
      <rect x="100" y="94" width="150" height="28" rx="5" class="acc" />
      <text x="175" y="112" class="sign-on">{{ t("signs.pos") }}</text>
      <rect x="62" y="122" width="226" height="10" class="ln2" />
      <rect x="70" y="132" width="210" height="136" class="bld" />
      <path
        v-for="i in 7"
        :key="i"
        :d="`M${70 + (i - 1) * 30} 132 h30 v18 a15 6 0 0 1 -30 0 z`"
        :class="i % 2 ? 'acc' : 'awn'"
      />
      <rect x="82" y="168" width="112" height="78" rx="4" class="door" />
      <rect x="86" y="196" width="104" height="3" class="ln2" />
      <rect x="86" y="228" width="104" height="3" class="ln2" />
      <rect
        v-for="(g, i) in goods"
        :key="i"
        :x="g[0]"
        :y="g[1] ? 214 : 182"
        width="10"
        height="14"
        rx="2"
        :class="g[2]"
        opacity=".8"
      />
      <rect x="206" y="176" width="58" height="92" rx="3" class="door" />
      <circle cx="254" cy="224" r="2.5" class="ln" />
    </g>

    <!-- School -->
    <g v-else-if="type === 'school'">
      <rect x="44" y="80" width="3" height="188" class="ln" />
      <path d="M47 82 h36 v22 h-36 z" class="acc flag" />
      <rect x="64" y="148" width="212" height="10" class="ln2" />
      <rect x="70" y="158" width="200" height="110" class="bld" />
      <g v-for="x in [84, 108, 216, 240]" :key="x">
        <rect v-for="y in [172, 210]" :key="y" :x="x" :y="y" width="16" height="20" rx="2" class="lit" />
      </g>
      <rect x="128" y="122" width="84" height="146" class="bld2" />
      <path d="M120 124 L170 86 L220 124 Z" class="col" />
      <circle cx="170" cy="108" r="10" class="face" />
      <path d="M170 101 V108 H175" class="hands" />
      <rect x="134" y="130" width="72" height="18" rx="3" class="acc" />
      <text x="170" y="143" class="sign-on small">{{ t("signs.school") }}</text>
      <rect x="140" y="160" width="20" height="22" rx="2" class="lit" />
      <rect x="180" y="160" width="20" height="22" rx="2" class="lit" />
      <rect x="152" y="216" width="36" height="52" rx="3" class="door" />
      <rect x="169" y="220" width="2" height="48" class="ln2" />
    </g>

    <!-- ===== Floating screen of our system ===== -->
    <g class="float">
      <rect x="306" y="72" width="196" height="190" rx="12" class="shadow" />
      <rect x="300" y="64" width="196" height="190" rx="12" class="win" />
      <circle v-for="x in [314, 324, 334]" :key="x" :cx="x" cy="78" r="3" class="ln" />
      <path d="M300 90 H496" class="divider" />

      <!-- Loan: total lent, monthly lending, borrowers -->
      <g v-if="type === 'loan'">
        <text x="312" y="110" class="label">{{ t("screens.loan.stats.0") }}</text>
        <text x="312" y="134" class="value">$48.2K</text>
        <text x="484" y="134" class="trend">↑ 12%</text>
        <rect
          v-for="(h, i) in loanBars"
          :key="i"
          :x="314 + i * 24"
          :y="190 - h"
          width="14"
          :height="h"
          rx="3"
          class="bar"
          :class="i === loanBars.length - 1 ? 'acc' : 'acc-soft'"
          :style="`--d: ${i * 70}ms`"
        />
        <g v-for="(r, i) in loanRows" :key="i" class="row" :style="`--d: ${500 + i * 150}ms`">
          <text x="312" :y="214 + i * 22" class="cell">{{ t(`screens.loan.names.${r.name}`) }}</text>
          <text x="432" :y="214 + i * 22" class="cell-num">{{ r.amount }}</text>
          <rect x="440" :y="203 + i * 22" width="44" height="15" rx="7.5" :class="`${r.status}-soft`" />
          <text x="462" :y="213.5 + i * 22" class="pill" :class="`${r.status}-text`">
            {{ t(`screens.loan.status.${r.status}`) }}
          </text>
        </g>
      </g>

      <!-- Hotel: room board and the guest checking in -->
      <g v-else-if="type === 'hotel'">
        <rect
          v-for="(state, i) in rooms"
          :key="i"
          :x="312 + (i % 4) * 44"
          :y="102 + Math.floor(i / 4) * 36"
          width="38"
          height="30"
          rx="6"
          :class="state === 1 ? 'room-busy' : state === 2 ? 'room-clean' : 'room-free'"
        />
        <text
          v-for="(state, i) in rooms"
          :key="`n${i}`"
          :x="331 + (i % 4) * 44"
          :y="121 + Math.floor(i / 4) * 36"
          class="room-no"
        >{{ i < 4 ? 101 + i : 201 + i - 4 }}</text>
        <g class="row" style="--d: 400ms">
          <circle cx="320" cy="191" r="8" class="ln2" />
          <text x="334" y="194.5" class="cell">{{ t("screens.hotel.guest") }}</text>
          <text x="484" y="194.5" class="cell-num">{{ t("screens.hotel.details.0") }} 201</text>
        </g>
        <rect x="312" y="212" width="172" height="28" rx="7" class="acc" />
        <text x="398" y="230" class="btn">{{ t("screens.hotel.checkIn") }}</text>
      </g>

      <!-- Shop: the order being rung up -->
      <g v-else-if="type === 'pos'">
        <text x="312" y="110" class="label">{{ t("screens.pos.receipt") }}</text>
        <g v-for="(r, i) in receipt" :key="i" class="row" :style="`--d: ${200 + i * 260}ms`">
          <text x="312" :y="132 + i * 20" class="cell">{{ t(`screens.pos.products.${r.item}`) }}</text>
          <text x="484" :y="132 + i * 20" class="cell-num">{{ r.price }}</text>
        </g>
        <path d="M312 184 H484" class="dash" />
        <text x="312" y="204" class="label">{{ t("screens.pos.total") }}</text>
        <text x="484" y="205" class="total">$10.00</text>
        <rect x="312" y="216" width="172" height="26" rx="7" class="acc" />
        <text x="398" y="233" class="btn">{{ t("screens.pos.pay") }}</text>
      </g>

      <!-- School: today's attendance -->
      <g v-else-if="type === 'school'">
        <text x="312" y="110" class="label">{{ t("screens.school.title") }}</text>
        <text x="484" y="110" class="cell-num">{{ t("screens.school.className") }}</text>
        <g v-for="(s, i) in students" :key="i">
          <circle cx="320" :cy="132 + i * 28" r="8" class="ln2" />
          <text x="334" :y="135.5 + i * 28" class="cell">{{ t(`screens.school.names.${s.name}`) }}</text>
          <text x="462" :y="135.5 + i * 28" class="cell-num">{{ s.time ?? "—" }}</text>
          <g class="tick" :style="`--d: ${300 + i * 220}ms`">
            <circle cx="476" :cy="132 + i * 28" r="7" :class="s.time ? 'ok' : 'bad'" />
            <path v-if="s.time" :d="`M472.5 ${132 + i * 28} l2.5 2.8 l4.5 -5.3`" class="mark" />
            <path v-else :d="`M473.5 ${129.5 + i * 28} l5 5 M478.5 ${129.5 + i * 28} l-5 5`" class="mark" />
          </g>
        </g>
        <path d="M312 208 H484" class="dash" />
        <text x="312" y="235" class="value">96%</text>
        <text x="484" y="234" class="cell-num">{{ t("screens.school.rate") }}</text>
      </g>
    </g>
  </svg>
</template>

<style scoped>
/* Theme colours: they follow the site's dark/light switch */
svg {
  --bad: #d98c8c;
  font-family: inherit;
}
:where(html.light) svg {
  --bad: #a33b3b;
}

.bg { fill: var(--color-page-alt); }
.ground { fill: var(--color-slate-800); fill-opacity: 0.5; }

/* Buildings */
.bld { fill: var(--color-slate-800); }
.bld2 { fill: var(--color-slate-700); }
.col { fill: var(--color-slate-700); }
.door { fill: var(--color-slate-950); }
.awn { fill: var(--color-slate-300); }
.lit { fill: var(--color-accent); opacity: 0.45; }
.lit-warm { fill: var(--color-code-string); opacity: 0.5; }
.face { fill: var(--color-slate-300); }
.hands { fill: none; stroke: var(--color-slate-800); stroke-width: 2; stroke-linecap: round; }
.sign { fill: var(--color-strong); font-size: 10px; font-weight: 700; text-anchor: middle; letter-spacing: 0.05em; }
.sign-on { fill: var(--color-panel); font-size: 12px; font-weight: 700; text-anchor: middle; letter-spacing: 0.05em; }
.sign-on.small { font-size: 9.5px; }
.coin { fill: var(--color-panel); font-size: 14px; font-weight: 800; text-anchor: middle; }

/* Floating screen */
.shadow { fill: #000; opacity: 0.3; }
:where(html.light) .shadow { opacity: 0.08; }
.win { fill: var(--color-panel); stroke: var(--color-slate-700); stroke-width: 1.5; }
.divider { stroke: var(--color-slate-700); stroke-width: 1.5; }
.ln { fill: var(--color-slate-600); }
.ln2 { fill: var(--color-slate-700); }
.acc { fill: var(--color-accent); }
.acc-soft { fill: var(--color-accent); opacity: 0.35; }
.ok { fill: var(--color-code-done); }
.warn { fill: var(--color-code-string); }
.bad { fill: var(--bad); }
.ok-soft { fill: var(--color-code-done); opacity: 0.18; }
.warn-soft { fill: var(--color-code-string); opacity: 0.18; }

.value { fill: var(--color-strong); font-size: 20px; font-weight: 700; }
.trend { fill: var(--color-code-done); font-size: 10px; font-weight: 700; text-anchor: end; }
.total { fill: var(--color-strong); font-size: 15px; font-weight: 700; text-anchor: end; }
.room-no { fill: var(--color-slate-300); font-size: 10px; font-weight: 700; text-anchor: middle; }
.label { fill: var(--color-slate-400); font-size: 9px; }
.cell { fill: var(--color-slate-300); font-size: 9px; }
.cell-num { fill: var(--color-slate-400); font-size: 9px; text-anchor: end; }
.pill { font-size: 8px; font-weight: 700; text-anchor: middle; }
.ok-text { fill: var(--color-code-done); }
.warn-text { fill: var(--color-code-string); }
.btn { fill: var(--color-panel); font-size: 9.5px; font-weight: 700; text-anchor: middle; }

.room-busy { fill: var(--color-accent); fill-opacity: 0.2; stroke: var(--color-accent); stroke-opacity: 0.6; }
.room-free { fill: var(--color-slate-800); }
.room-clean { fill: var(--color-code-string); fill-opacity: 0.18; stroke: var(--color-code-string); stroke-opacity: 0.5; }

.dash { stroke: var(--color-slate-600); stroke-width: 1.5; stroke-dasharray: 3 4; }
.mark { fill: none; stroke: var(--color-panel); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

/* The picture is complete when still; parts only move when it is on screen and motion is welcome */
@media (prefers-reduced-motion: no-preference) {
  .bar,
  .tick,
  .flag {
    transform-box: fill-box;
  }
  .bar { transform-origin: bottom; }
  .tick { transform-origin: center; }
  .flag { transform-origin: left center; }

  .in-view .float { animation: bob 5s ease-in-out infinite; }
  .in-view .bar { animation: grow 0.8s cubic-bezier(0.16, 1, 0.3, 1) var(--d) both; }
  .in-view .row { animation: row-in 0.5s ease-out var(--d) both; }
  .in-view .tick { animation: pop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) var(--d) both; }
  .in-view .blink { animation: blink 2.4s ease-in-out infinite; }
  .in-view .flag { animation: wave 3s ease-in-out infinite; }
}

@keyframes bob {
  50% { transform: translateY(-6px); }
}
@keyframes grow {
  from { transform: scaleY(0); }
}
@keyframes row-in {
  from { opacity: 0; transform: translateX(-8px); }
}
@keyframes pop {
  from { opacity: 0; transform: scale(0); }
}
@keyframes blink {
  50% { opacity: 0.1; }
}
@keyframes wave {
  50% { transform: skewY(-6deg) scaleX(0.92); }
}
</style>
