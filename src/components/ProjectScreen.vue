<script setup>
import { useI18n } from "vue-i18n";
import ScenePerson from "./ScenePerson.vue";

// Picture for each project card. It shows the place the system is for, so the card is clear
// before the title is read. Drawn as SVG: sharp at any size, and the sign follows the site language.
defineProps({
  type: { type: String, required: true }, // loan | hotel | pos | school
});

const { t } = useI18n();

const skies = {
  loan: ["#0c4a7c", "#4aa5dc"],
  hotel: ["#251a5e", "#8a5fd0"],
  pos: ["#0c5c58", "#12766f"],
  school: ["#1f8fc4", "#a9e0ee"],
};
const grounds = { loan: "#0b3556", hotel: "#1c1445", pos: "#083f3d", school: "#3c9a5f" };

// Hotel windows: 1 is lit, 2 turns on and off
const windows = [1, 0, 1, 2, 0, 1, 2, 1, 1, 2, 0, 1].map((state, i) => ({
  x: 186 + (i % 4) * 44,
  y: 96 + Math.floor(i / 4) * 42,
  state,
}));

// Goods on the shop shelves: x, width, height, color
const shelves = [
  { y: 92, goods: [[36, 20, 38, "#f59e0b"], [60, 20, 38, "#f59e0b"], [88, 16, 44, "#ef4444"], [108, 16, 44, "#ef4444"], [132, 28, 28, "#e2e8f0"], [168, 18, 40, "#38bdf8"], [190, 18, 40, "#38bdf8"]] },
  { y: 152, goods: [[36, 30, 30, "#a78bfa"], [70, 30, 30, "#a78bfa"], [108, 18, 42, "#fde68a"], [130, 18, 42, "#fde68a"], [156, 22, 34, "#fb7185"], [182, 22, 34, "#fb7185"]] },
];
const barcode = [0, 4, 7, 12, 15, 19, 24, 27];
</script>

<template>
  <svg
    v-in-view
    class="scene block h-full w-full"
    viewBox="0 0 540 320"
    preserveAspectRatio="xMidYMax meet"
    aria-hidden="true"
  >
    <defs>
      <linearGradient :id="`sky-${type}`" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" :stop-color="skies[type][0]" />
        <stop offset="1" :stop-color="skies[type][1]" />
      </linearGradient>
    </defs>
    <rect x="-200" y="-300" width="940" height="620" :fill="`url(#sky-${type})`" />
    <rect x="-200" y="282" width="940" height="40" :fill="grounds[type]" />

    <!-- Loan: the lender gives cash, the customer pays it back -->
    <g v-if="type === 'loan'">
      <path d="M-200 282 V214 h230 v-30 h60 v50 h190 v-34 h70 v24 h90 v-44 h70 v60 h230 v42 z" fill="#0b3556" opacity=".28" />
      <!-- Office -->
      <path d="M36 130 L132 74 L228 130 z" fill="#f8fafc" />
      <circle cx="132" cy="108" r="17" fill="#fbbf24" />
      <text x="132" y="115.5" class="sign" font-size="21" fill="#7c4a03">$</text>
      <rect x="42" y="130" width="180" height="30" fill="#dbe7f3" />
      <text x="132" y="151.5" class="sign" font-size="17" fill="#0c4a7c">{{ t("signs.loan") }}</text>
      <rect x="50" y="160" width="164" height="108" fill="#9dbbd6" />
      <rect v-for="x in [54, 88, 158, 192]" :key="x" :x="x" y="160" width="18" height="108" fill="#f8fafc" />
      <rect x="114" y="196" width="36" height="72" rx="3" fill="#0c4a7c" />
      <circle cx="143" cy="234" r="2.5" fill="#fbbf24" />
      <rect x="38" y="266" width="188" height="9" fill="#f8fafc" />
      <rect x="28" y="274" width="208" height="9" fill="#dbe7f3" />

      <!-- Money goes out along the top, and comes back along the bottom -->
      <path d="M240 158 Q326 86 412 150" class="route" />
      <path d="M402 141 L413 151 L399 155" class="route-tip" />
      <path d="M394 244 Q320 272 250 240" class="route" />
      <path d="M263 238 L249 239 L257 251" class="route-tip" />
      <g class="note" transform="translate(326 120)">
        <rect x="-39" y="-21" width="78" height="42" rx="5" fill="#15803d" transform="rotate(-9)" />
        <rect x="-39" y="-21" width="78" height="42" rx="5" fill="#4ade80" />
        <rect x="-33" y="-15" width="66" height="30" rx="3" fill="none" stroke="#15803d" stroke-width="2" />
        <circle r="11" fill="#15803d" />
        <text y="6" class="sign" font-size="16" fill="#dcfce7">$</text>
      </g>
      <g v-for="(x, i) in [292, 322, 352]" :key="x" class="coin" :style="`--d: ${i * 250}ms`">
        <circle :cx="x" cy="253" r="12" fill="#f59e0b" />
        <circle :cx="x" cy="253" r="8.5" fill="#fcd34d" />
        <text :x="x" y="258" class="sign" font-size="13" fill="#92400e">$</text>
      </g>
      <g transform="translate(446 283) scale(-1.3 1.3)">
        <ScenePerson shirt="#f97316" trousers="#1e3a5f" />
      </g>
    </g>

    <!-- Hotel: a lit building at night, with a guest arriving -->
    <g v-else-if="type === 'hotel'">
      <path d="M84 50 a25 25 0 1 0 21 34 a21 21 0 1 1 -21 -34 z" fill="#fef3c7" />
      <circle v-for="([x, y], i) in [[36, 128], [132, 44], [140, 120], [420, 116], [488, 150], [30, 40], [462, 92]]" :key="i" :cx="x" :cy="y" r="1.8" fill="#fff" />
      <path d="M-200 282 V206 h200 v-34 h54 v56 h340 v-46 h60 v34 h286 v66 z" fill="#1c1445" opacity=".4" />
      <!-- Building -->
      <rect x="166" y="78" width="208" height="205" fill="#f5f0ff" />
      <rect x="158" y="70" width="224" height="11" rx="3" fill="#c4b5fd" />
      <!-- Roof sign -->
      <path d="M196 70 V56 M344 70 V56" stroke="#c4b5fd" stroke-width="5" />
      <rect x="180" y="20" width="180" height="40" rx="7" fill="#e11d48" />
      <text x="270" y="48" class="sign" font-size="24" fill="#fff" :letter-spacing="$i18n.locale === 'en' ? 3 : 0">{{ t("signs.hotel") }}</text>
      <g v-for="w in windows" :key="`${w.x}-${w.y}`">
        <rect :x="w.x" :y="w.y" width="34" height="30" rx="2" :fill="w.state === 0 ? '#5b4a9c' : '#fcd34d'" :class="{ lamp: w.state === 2 }" :style="`--d: ${w.x * 9}ms`" />
        <path :d="`M${w.x + 17} ${w.y} v30`" stroke="#f5f0ff" stroke-width="2.5" />
      </g>
      <!-- Entrance -->
      <rect x="238" y="232" width="64" height="51" fill="#fde68a" />
      <path d="M270 232 v51" stroke="#7c3aed" stroke-width="3" />
      <path d="M224 220 h92 l8 15 h-108 z" fill="#e11d48" />
      <path d="M238 283 h64 l22 12 h-108 z" fill="#e11d48" />
      <!-- Plants -->
      <g v-for="x in [202, 338]" :key="x">
        <circle :cx="x" cy="254" r="15" fill="#22a06b" />
        <path :d="`M${x - 10} 266 h20 l-3 17 h-14 z`" fill="#fff" />
      </g>
      <!-- Guest with a suitcase -->
      <g class="guest">
        <g transform="translate(442 290) scale(-1.15 1.15)">
          <ScenePerson shirt="#0ea5e9" trousers="#312e81" long-hair hair="#3b2314" />
        </g>
        <path d="M465 246 V214 h18 V246" stroke="#cbd5e1" stroke-width="3.5" fill="none" />
        <rect x="456" y="240" width="36" height="46" rx="5" fill="#f59e0b" />
        <path d="M467 240 v46 M481 240 v46" stroke="#b45309" stroke-width="3" />
        <circle cx="463" cy="289" r="4" fill="#0f172a" />
        <circle cx="485" cy="289" r="4" fill="#0f172a" />
      </g>
    </g>

    <!-- Shop: a cashier scans goods at the counter -->
    <g v-else-if="type === 'pos'">
      <!-- Shelves -->
      <rect x="20" y="36" width="204" height="190" rx="4" fill="#0a4b48" />
      <g v-for="shelf in shelves" :key="shelf.y">
        <g v-for="[x, w, h, fill] in shelf.goods" :key="x">
          <rect :x="x" :y="shelf.y - h" :width="w" :height="h" rx="3" :fill="fill" />
          <rect :x="x" :y="shelf.y - h * 0.62" :width="w" :height="h * 0.28" fill="#fff" opacity=".75" />
        </g>
        <rect x="20" :y="shelf.y" width="204" height="7" fill="#d9a566" />
      </g>
      <!-- Hanging sign -->
      <path d="M286 -300 V46 M374 -300 V46" stroke="#99e0d6" stroke-width="2.5" />
      <rect x="254" y="44" width="152" height="36" rx="7" fill="#fbbf24" />
      <text x="330" y="69" class="sign" font-size="21" fill="#5b3500">{{ t("signs.pos") }}</text>
      <!-- Cashier -->
      <g transform="translate(300 292) scale(1.45)">
        <ScenePerson shirt="#f43f5e" />
        <path d="M-9 -76 V-58 H-13 V-30 H13 V-58 H9 V-76" fill="#fff" opacity=".92" />
      </g>
      <!-- Counter -->
      <rect x="-200" y="222" width="940" height="13" fill="#f1c27d" />
      <rect x="-200" y="235" width="940" height="90" fill="#a8683a" />
      <path d="M60 246 v80 M180 246 v80 M300 246 v80 M420 246 v80" stroke="#8a5229" stroke-width="3" />
      <!-- Cash register -->
      <rect x="396" y="196" width="108" height="27" rx="4" fill="#cbd5e1" />
      <rect x="432" y="205" width="36" height="6" rx="3" fill="#64748b" />
      <path d="M408 196 L418 160 H492 L500 196 z" fill="#f8fafc" />
      <g fill="#94a3b8">
        <rect v-for="i in 12" :key="i" :x="425 + ((i - 1) % 4) * 16" :y="166 + Math.floor((i - 1) / 4) * 9" width="11" height="6" rx="1.5" />
      </g>
      <rect x="450" y="146" width="10" height="16" fill="#94a3b8" />
      <rect x="418" y="112" width="74" height="36" rx="5" fill="#0f172a" />
      <text x="455" y="137" class="sign" font-size="18" fill="#4ade80">$ 12.50</text>
      <!-- Goods on the counter -->
      <rect x="60" y="184" width="26" height="38" rx="4" fill="#38bdf8" />
      <path d="M66 184 l4 -10 h6 l4 10 z" fill="#e0f2fe" />
      <circle cx="108" cy="210" r="12" fill="#ef4444" />
      <circle cx="130" cy="210" r="12" fill="#ef4444" />
      <path d="M108 199 q2 -6 6 -7 M130 199 q2 -6 6 -7" stroke="#4ade80" stroke-width="3" stroke-linecap="round" fill="none" />
      <!-- Item being scanned -->
      <rect x="164" y="166" width="56" height="56" rx="4" fill="#fff" />
      <rect x="164" y="166" width="56" height="12" rx="3" fill="#f59e0b" />
      <rect v-for="(b, i) in barcode" :key="b" :x="177 + b" y="185" :width="i % 3 ? 2 : 3.5" height="28" fill="#0f172a" />
      <!-- Scanner in the cashier's hand -->
      <path d="M324 193 L176 188 V212 z" fill="#f43f5e" class="beam" opacity=".32" />
      <path d="M176 200 H218" stroke="#e11d48" stroke-width="3" class="beam" />
      <g transform="translate(340 206)">
        <path d="M-16 -21 h30 q8 0 8 8 v4 h-38 z" fill="#0f172a" />
        <path d="M2 -9 h15 l4 24 h-13 z" fill="#0f172a" />
        <path d="M-16 -21 v12" stroke="#f43f5e" stroke-width="4" />
        <circle cx="11" cy="3" r="8" fill="#e8b48c" />
      </g>
    </g>

    <!-- School: students arrive and each one is marked present -->
    <g v-else-if="type === 'school'">
      <circle cx="58" cy="66" r="24" fill="#fde047" />
      <g fill="#fff" opacity=".9" class="cloud">
        <path d="M104 104 a13 13 0 0 1 8 -24 a19 19 0 0 1 35 -3 a14 14 0 0 1 9 27 z" />
        <path d="M430 118 a11 11 0 0 1 6 -20 a16 16 0 0 1 30 -2 a12 12 0 0 1 8 22 z" />
      </g>
      <!-- Wings -->
      <rect x="66" y="158" width="408" height="125" fill="#f6dca0" />
      <rect x="58" y="146" width="424" height="14" fill="#d9532c" />
      <g v-for="x in [84, 132, 366, 414]" :key="x">
        <rect :x="x" y="178" width="36" height="40" rx="2" fill="#5fb6dc" />
        <path :d="`M${x + 18} 178 v40 M${x} 198 h36`" stroke="#fff" stroke-width="3" />
      </g>
      <!-- Middle part with the clock -->
      <rect x="190" y="118" width="160" height="165" fill="#fbe8b6" />
      <path d="M178 120 L270 60 L362 120 z" fill="#d9532c" />
      <circle cx="270" cy="98" r="15" fill="#fff" />
      <path d="M270 98 V88 M270 98 L277 102" stroke="#1e293b" stroke-width="2.5" stroke-linecap="round" />
      <rect x="204" y="130" width="132" height="32" rx="4" fill="#14532d" />
      <text x="270" y="152.5" class="sign" font-size="18" fill="#fff">{{ t("signs.school") }}</text>
      <rect x="240" y="192" width="60" height="91" rx="3" fill="#8a4b22" />
      <path d="M270 192 v91" stroke="#ffedb8" stroke-width="3" />
      <!-- Flag -->
      <path d="M270 62 V12" stroke="#f8fafc" stroke-width="4" />
      <g class="flag">
        <rect x="272" y="14" width="54" height="34" fill="#1d4ed8" />
        <rect x="272" y="22.5" width="54" height="17" fill="#dc2626" />
        <path d="M288 37 V32 h3 v-4 l3 -3 l3 3 v2 h2 v-2 l3 -3 l3 3 v4 h3 v5 z" fill="#fff" />
      </g>
      <!-- Students -->
      <g v-for="(s, i) in [
        { x: 116, shirt: '#ffffff', trousers: '#1e3a8a', backpack: '#f97316' },
        { x: 196, shirt: '#ffffff', trousers: '#1e3a8a', backpack: '#e11d48', longHair: true },
        { x: 380, shirt: '#ffffff', trousers: '#1e3a8a', backpack: '#7c3aed', waving: true },
      ]" :key="s.x">
        <g :transform="`translate(${s.x} 304)`">
          <ScenePerson :shirt="s.shirt" :trousers="s.trousers" :backpack="s.backpack" :long-hair="s.longHair" :waving="s.waving" />
        </g>
        <g class="tick" :style="`--d: ${600 + i * 500}ms`">
          <circle :cx="s.x" cy="174" r="13" fill="#16a34a" stroke="#fff" stroke-width="3" />
          <path :d="`M${s.x - 5.5} 174 l4 4.5 l7.5 -8.5`" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" />
        </g>
      </g>
    </g>
  </svg>
</template>

<style scoped>
.sign {
  text-anchor: middle;
  font-weight: 700;
}
.route,
.route-tip {
  fill: none;
  stroke: #fff;
  stroke-width: 3.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.route {
  stroke-dasharray: 2 9;
}

/* The picture is complete when still; parts only move when it is on screen and motion is welcome */
@media (prefers-reduced-motion: no-preference) {
  .in-view .route {
    animation: march 1.2s linear infinite;
  }
  .in-view .coin {
    animation: hop 1.8s ease-in-out var(--d) infinite;
  }
  .in-view .lamp {
    animation: lamp 6s steps(1) var(--d) infinite;
  }
  .in-view .guest {
    animation: arrive 1.4s cubic-bezier(0.16, 1, 0.3, 1) both;
  }
  .in-view .beam {
    animation: beam 1.4s ease-in-out infinite;
  }
  .in-view .cloud {
    animation: drift 9s ease-in-out infinite alternate;
  }
  .in-view .flag {
    transform-origin: 272px 31px;
    animation: flag 1.8s ease-in-out infinite alternate;
  }
  .tick {
    transform-box: fill-box;
    transform-origin: center;
  }
  .in-view .tick {
    animation: tick 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) var(--d) both;
  }
}

@keyframes march {
  to { stroke-dashoffset: -22; }
}
@keyframes hop {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-7px); }
}
@keyframes lamp {
  0%, 100% { fill: #fcd34d; }
  55% { fill: #5b4a9c; }
}
@keyframes arrive {
  from { transform: translateX(70px); opacity: 0; }
}
@keyframes beam {
  0%, 100% { opacity: 0.1; }
  50% { opacity: 0.6; }
}
@keyframes drift {
  to { transform: translateX(16px); }
}
@keyframes flag {
  from { transform: skewY(-4deg); }
  to { transform: skewY(5deg) scaleX(0.95); }
}
@keyframes tick {
  from { transform: scale(0); opacity: 0; }
}
</style>
