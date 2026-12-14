# Devfin Tech

The company website for **Devfin**, a software team in Cambodia that builds websites, mobile apps and business systems (loan, hotel, POS, school management).

It is a single-page site in **Khmer and English**, with sections for services, projects, pricing, client reviews and the team.

## Tech stack

| What | Tool |
|---|---|
| Framework | [Vue 3](https://vuejs.org/) (`<script setup>`) |
| Build tool | [Vite 7](https://vite.dev/) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) |
| Translations | [vue-i18n 11](https://vue-i18n.intlify.dev/) |
| Icons | [Font Awesome 7](https://fontawesome.com/) (loaded from a CDN in `index.html`) |

## Getting started

You need **Node.js 20.19+ or 22.12+**.

```sh
npm install      # install dependencies
npm run dev      # start the dev server with hot reload
npm run build    # build for production into dist/
npm run preview  # preview the production build locally
```

Use **npm**: `package-lock.json` is the lock file that is kept up to date.

## Project structure

```
src/
├── App.vue              # Page layout: puts the sections in order + custom cursor
├── main.js              # App setup, i18n, and the v-scroll-reveal / v-touch-active directives
├── style.css            # Tailwind import, group-live variant, scrollbar, mobile performance rules
├── translate.js         # ALL site text, in English (en) and Khmer (km)
├── assets/images/       # Logos and team photos
└── components/
    ├── NavBar.vue
    ├── HeroSection.vue          # Intro + terminal animation
    ├── ServicesSection.vue      # Service cards with "Learn more" popup
    ├── HowWeWorkSection.vue
    ├── ProjectsSection.vue      # Project cards with feature popup
    ├── PricingSection.vue
    ├── ClientsSection.vue       # Scrolling client reviews
    ├── ClientMessageSection.vue # Animated notification cards
    ├── TeamSection.vue
    ├── TechStackSection.vue     # Currently not shown (commented out in App.vue)
    └── FooterSection.vue
```

## Editing content

**All text lives in [`src/translate.js`](src/translate.js)**: change it there, not in the components. Every key exists twice, once under `en` and once under `km`; update both.

Common edits:

| To change | Edit in `translate.js` |
|---|---|
| Prices, plan names, plan features | `pricing.plans` |
| Project descriptions and features | `projects.items` |
| Service popup lists | `services.items.*.features` |
| Team names, roles, bios | `team.members` |
| Client reviews | `clients.reviews` |

Notes:

- **Team roles** are comma-separated. The first role becomes the blue badge, the rest are shown next to it: `role: 'Founder, DevOps, Web Developer'`.
- **Project features** can be a simple list (`features: [...]`) or sections with reports (`groups: [...]`, see the loan system).
- **Avoid these characters** in translated text, because vue-i18n treats them as syntax: `{ } | @`.
- **Images:** team photos go in `src/assets/images/` and are referenced by file name in `TeamSection.vue`. Project images are Unsplash URLs in `ProjectsSection.vue`.

## Animations: how they work

- **`v-scroll-reveal`**: fades an element in as it scrolls into view. It sets inline `transform`, so put it on a **wrapper**, not on an element that has its own hover movement.
- **`v-touch-active`**: on phones (no hover), adds `.is-active` to a card while it crosses the middle of the screen.
- **`group-live:`**: a custom Tailwind variant (defined in `style.css`) meaning "hovered with a mouse, **or** active on a phone". Use it instead of `group-hover:` on cards so the same effect works on both.

```html
<div v-scroll-reveal v-touch-active class="group">
  <div class="group-live:-translate-y-1 group-live:border-blue-500">...</div>
</div>
```

On touch devices, blur effects are turned off in `style.css` to keep scrolling smooth.

## Deploying

The site is static. Build it and serve the `dist/` folder:

```sh
git pull
npm ci
npm run build
```

If the build prints *"browsers data is X months old"*, it is only a warning. Clear it with:

```sh
npm update caniuse-lite baseline-browser-mapping browserslist
```

## Recommended setup

- [VS Code](https://code.visualstudio.com/) with [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [Vue.js devtools](https://devtools.vuejs.org/) browser extension
