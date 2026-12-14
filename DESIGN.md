# EduAI — UI Design System

The reference for building screens that match the existing product. Written for
anyone building a new page — in particular the **Class 9–10 Science Labs** — who
needs it to look native to the app.

UI only. No backend, no data layer.

---

## 1. Stack

| | |
|---|---|
| Framework | React 18 + TypeScript |
| Styling | **Tailwind CSS v4** (`@import "tailwindcss"` — no `tailwind.config.js`) |
| Tokens | CSS custom properties inside `@theme` in `src/index.css` |
| Icons | [`lucide-react`](https://lucide.dev) |
| Routing | `react-router-dom` (HashRouter) |

Tailwind v4 has **no config file**. Design tokens are declared as CSS variables
in the `@theme` block of `src/index.css` and become utilities automatically —
`--color-batch-3-sky` gives you `bg-batch-3-sky`, `text-batch-3-sky`, etc.

Custom component classes live in `@layer components` in the same file.

---

## 2. Typography

### Fonts

Loaded in `index.html`. Copy this exactly:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=Courier+Prime&display=swap" rel="stylesheet" />
```

Declared as tokens:

```css
@theme {
  --font-display: "Outfit", sans-serif;
  --font-sans:    "Inter", sans-serif;
  --font-mono:    "Courier Prime", monospace;
}
```

| Token | Utility | Family | Use for |
|---|---|---|---|
| `--font-display` | `font-display` | **Outfit** | Headings, page titles, big numbers, brand |
| `--font-sans` | `font-sans` | **Inter** | Body text, labels, buttons, everything default |
| `--font-mono` | `font-mono` | **Courier Prime** | Equations, telemetry readouts, code, IDs |

`Inter` is the body default — set on `<body>`, so you rarely write `font-sans`.
Reach for `font-display` deliberately on headings.

Also loaded: **Material Symbols Outlined** (legacy, used in a few older screens).
Prefer `lucide-react` for anything new.

### Type scale in practice

There is no rigid scale; these are the sizes actually in use. Stay on them.

| Role | Classes |
|---|---|
| Page hero title | `text-3xl font-bold tracking-tight md:text-4xl` |
| Panel / card title | `text-lg font-bold text-slate-900` |
| Section title inside a panel | `text-[15px] font-bold text-slate-900` |
| Body copy | `text-sm leading-6 text-slate-500` |
| Dense body / card copy | `text-[13px] leading-5 text-slate-500` |
| Caption / meta | `text-xs text-slate-400` |
| Eyebrow (all-caps label) | `text-[11px] font-bold uppercase tracking-[0.12em]` |
| Chip / tag | `text-[11px] font-semibold` |

**Rules**

- Headings get negative tracking: `tracking-tight`, or `tracking-[-0.02em]`.
- Eyebrows get positive tracking: `tracking-[0.12em]` or `[0.14em]`, always
  `uppercase` + `font-bold`.
- Weights used: `500 / 600 / 700 / 800`. Avoid 400 for anything but body copy.

---

## 3. Color

### 3.1 Token palette (`@theme`)

```css
@theme {
  --color-batch-1-amber:  #F59E0B;   /* Classes 1–4  */
  --color-batch-1-orange: #F97316;
  --color-batch-2-indigo: #6366F1;   /* Classes 5–8  */
  --color-batch-2-violet: #8B5CF6;
  --color-batch-3-sky:    #0EA5E9;   /* Classes 9–10 */
  --color-batch-3-cyan:   #06B6D4;
  --color-batch-4-purple: #8B5CF6;
  --color-batch-4-slate:  #475569;
  --color-teacher-indigo: #4F46E5;
  --color-parent-emerald: #10B981;
  --color-parent-teal:    #14B8A6;
  --color-status-completed: #22C55E;
  --color-status-alert:     #E11D48;
  --color-surface-dark:     #030712;
}
```

### 3.2 Neutrals — use `slate`, never `gray`

> **This is the single most important rule in this document.**

The app uses Tailwind's **`slate-*`** scale everywhere. `slate` is cool and
slightly blue-tinted; `gray` is neutral. They have identical lightness steps, so
mixing them doesn't look "broken" — it looks subtly *wrong*, and switching
between two screens that disagree reads as a jarring "wrong app" flash.

```
✅ bg-slate-50  text-slate-500  border-slate-200
❌ bg-gray-50   text-gray-500   border-gray-200
```

Common neutrals in use:

| Purpose | Class |
|---|---|
| Page background | `bg-[#f5f7f6]` (Class 9–10 shell) / `#f8fafc` (app base) |
| Panel surface | `bg-white` |
| Subtle fill / chip | `bg-slate-50` |
| Divider | `border-slate-100` |
| Panel border | `border-slate-200` |
| Body text | `text-slate-700` |
| Secondary text | `text-slate-500` |
| Muted / caption | `text-slate-400` |
| Heading text | `text-slate-900` |
| Dark surface | `bg-slate-950` |

### 3.3 Class 9–10 (Batch 3) accent — **teal**

Science Labs lives in the Class 9–10 portal, whose accent is **teal**, on a
white/slate shell:

```js
teal: {
  sidebarBg:   'bg-white border-r border-slate-200 shadow-sm',
  activeItem:  'bg-teal-700 text-white shadow-md shadow-teal-700/15',
  hoverItem:   'hover:bg-teal-50 text-slate-700',
  textColor:   'text-slate-700',
  logoBg:      'bg-slate-900 text-white',
  accentColor: 'text-teal-700',
}
```

Note the older `--color-batch-3-sky/cyan` tokens exist for legacy screens, but
the **live Class 9–10 accent is `teal-700`** with `teal-300` for accents on dark
surfaces. Build new Science Lab work in teal.

### 3.4 Per-subject colors (inside Science Labs)

Each lab subject carries its own gradient and soft chip. These are fixed —
reuse them exactly:

| Subject | Gradient (`tone`) | Soft chip (`soft`) |
|---|---|---|
| Physics | `from-blue-600 to-cyan-500` | `bg-blue-50 text-blue-700` |
| Chemistry | `from-violet-600 to-fuchsia-500` | `bg-violet-50 text-violet-700` |
| Biology | `from-emerald-600 to-teal-500` | `bg-emerald-50 text-emerald-700` |

### 3.5 Other portal accents (for reference)

| Portal | Accent |
|---|---|
| Classes 1–4 | `amber-500` on amber/orange gradient sidebar |
| Classes 5–8 | `indigo-600` on indigo/violet gradient sidebar |
| Classes 9–10 | `teal-700` on white sidebar |
| Teacher | `indigo-600` |
| School Admin | `rose-600` |
| Super Admin | `slate-800` |
| Lab In-charge | `teal-600` |

---

## 4. Shape, elevation, spacing

| Property | Value |
|---|---|
| Panel radius | `rounded-2xl` (1rem) — via `.portal-panel` |
| Hero / feature radius | `rounded-[28px]` |
| Card radius | `rounded-2xl`, inner tiles `rounded-xl` |
| Icon tile radius | `rounded-2xl` (48px tile) / `rounded-xl` (smaller) |
| Chip / tag radius | `rounded-lg` |
| Pill / badge radius | `rounded-full` |
| Page gap | `gap-6` between major sections |
| Grid gap | `gap-5` for card grids |
| Panel padding | `p-5` |
| Hero padding | `px-6 py-8 md:px-9` |

**Shadows are soft and low-contrast.** Never use Tailwind's default heavy
shadows on light surfaces.

```css
/* the house shadow, from .portal-panel */
box-shadow: 0 1px 2px rgba(15, 23, 42, 0.025),
            0 8px 24px rgba(15, 23, 42, 0.025);
```

Hover lift: `hover:-translate-y-1 hover:shadow-lg transition duration-200`.

---

## 5. Core component classes

Defined in `@layer components` in `src/index.css`. Use these instead of
re-inventing card styles.

### `.portal-panel` — the standard surface

Every card, table container and section wrapper.

```css
.portal-panel {
  overflow: hidden;
  border: 1px solid rgb(226 232 240 / 0.92);
  border-radius: 1rem;
  background: white;
  box-shadow: 0 1px 2px rgba(15,23,42,.025), 0 8px 24px rgba(15,23,42,.025);
}
```

```jsx
<section className="portal-panel">
  <div className="border-b border-slate-100 px-5 py-4">
    <h2 className="text-[15px] font-bold text-slate-900">Quick launch</h2>
    <p className="mt-1 text-xs text-slate-400">Continue directly into a focused experiment.</p>
  </div>
  {/* body */}
</section>
```

### `.portal-page-header`

Page-top header block with a subtle indigo radial wash.

### `.portal-eyebrow`

```css
color: #6366f1; font-size: .65rem; font-weight: 800;
letter-spacing: .14em; text-transform: uppercase;
```

### `.portal-toolbar`

Filter/action bar — white 92%, `rounded-2xl`, hairline border.

### `.portal-table`

`thead` on `#f8fafc`, `th` height `2.9rem`, rows hover to `#f8fafc` with an
`inset 3px 0 0 #6366f1` left marker.

### `.badge` + `.pill-*`

```jsx
<span className="badge pill-sky">Physics</span>
```

Every pill is built the same way from a token — 12% fill, solid text, 25% border:

```css
.pill-sky {
  background-color: color-mix(in srgb, var(--color-batch-3-sky) 12%, transparent);
  color: var(--color-batch-3-sky);
  border: 1px solid color-mix(in srgb, var(--color-batch-3-sky) 25%, transparent);
}
```

Available: `pill-amber` `pill-indigo` `pill-sky` `pill-green` `pill-slate` `pill-purple` `pill-rose`

### `.status-*` — dot + label

`status-completed` (green) · `status-progress` (amber) · `status-review`
(violet) · `status-notstarted` (grey). Each renders a 6px dot via `::before`.

### `.progress-bar` / `.progress-fill`

8px track, `#e5e7eb`, fully rounded. Set the fill's width and color inline.

### Other utilities

| Class | Effect |
|---|---|
| `.bento-card` | White, `rounded-3xl`, `p-6`, soft shadow |
| `.card-interactive` | `-4px` lift + shadow on hover |
| `.glass` | White 70% + `blur(20px)` |
| `.hero-orb` | Absolute blurred circle, `blur(80px)`, `opacity .6` |
| `.no-scrollbar` | Hides scrollbar, keeps scrolling |
| `.anim-float` | 4s vertical bob |
| `.anim-fade-up` | 0.6s enter, `cubic-bezier(.16,1,.3,1)` |

---

## 6. Icons

`lucide-react` only, for anything new.

| Context | Size |
|---|---|
| Card header tile | `size={25}` inside a `h-12 w-12` rounded tile |
| Inline list item | `size={18}` |
| Meta / trust row | `size={15}` |
| Eyebrow / chip | `size={13}` |
| Button trailing arrow | `size={16}` |

Arrows animate on hover:

```jsx
<ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
```

---

## 7. The Science Labs page — exact anatomy

`src/routes/batch3/ScienceLabs.tsx`. Three stacked blocks in a
`flex flex-col gap-6`. Match this structure.

### 7.1 Dark hero

Full-width `slate-950` slab with teal accents and two decorative shapes.

```jsx
<section className="relative overflow-hidden rounded-[28px] bg-slate-950 px-6 py-8 text-white shadow-xl shadow-slate-900/10 md:px-9">
  {/* decorative: right panel wash + outlined ring */}
  <div className="absolute inset-y-0 right-0 hidden w-1/3 border-l border-white/10 bg-teal-500/10 md:block" />
  <div className="absolute -right-12 -top-16 h-44 w-44 rounded-full border-[24px] border-teal-400/15" />

  <div className="relative z-10 max-w-2xl">
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-teal-300">
      <Sparkles size={13} /> Class 9–10 Science Studio
    </div>
    <h1 className="text-3xl font-bold tracking-tight md:text-4xl">Learn science by doing it.</h1>
    <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">…</p>
    <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-300">
      <span className="inline-flex items-center gap-1.5">
        <BrainCircuit size={15} className="text-teal-300" /> Interactive simulations
      </span>
      {/* … */}
    </div>
  </div>
</section>
```

**Hero recipe:** `bg-slate-950` · `rounded-[28px]` · eyebrow pill in
`text-teal-300` on `bg-white/10` · body in `text-slate-300` · icons in
`text-teal-300` · decorative shapes at low opacity, always behind `z-10` content.

### 7.2 Subject cards — 3-up grid

```jsx
<div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
  <Link className="group portal-panel flex flex-col p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
    {/* 1. soft icon tile */}
    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
      <Orbit size={25} />
    </div>

    {/* 2. title + copy */}
    <h2 className="mt-5 text-lg font-bold text-slate-900">Physics Lab</h2>
    <p className="mt-2 min-h-12 text-[13px] leading-5 text-slate-500">…</p>

    {/* 3. experiment chips */}
    <div className="mt-5 flex flex-wrap gap-2">
      <span className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-[11px] font-semibold text-slate-500">
        Projectile motion
      </span>
    </div>

    {/* 4. gradient CTA footer */}
    <div className="mt-5 flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-sm font-bold text-white">
      Open lab <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
    </div>
  </Link>
</div>
```

Four-part rhythm, `mt-5` between parts: **icon tile → title+copy → chips →
gradient CTA**. `min-h-12` on the description keeps all three cards aligned when
copy lengths differ.

### 7.3 Quick launch strip

A `.portal-panel` with a bordered header, then a responsive divided grid:

```jsx
<div className="grid grid-cols-1 divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
```

Note the divider flips from horizontal to vertical as the grid reflows.

---

## 8. Embedding a standalone lab

The Physics / Chemistry / Biology labs were built as **separate full-screen
apps**. They are embedded, not rewritten — their source stays byte-identical to
upstream so it remains diffable. `src/index.css` normalises them at the boundary
under the `.lab-embed` scope.

The portal mounts them like this:

```jsx
<main className="lab-embed relative flex-1 min-h-0 w-full overflow-hidden font-sans text-slate-800" data-batch="3">
```

`.lab-embed` does three jobs. **If you build a new lab, honour these or it will
not fit the shell:**

**1. Size to the container, not the viewport.** Standalone apps use
`h-screen` / `w-screen`, which would push the page around:

```css
.lab-embed .h-screen     { height: 100% !important; }
.lab-embed .min-h-screen { min-height: 100% !important; }
.lab-embed .w-screen     { width: 100% !important; }
```

→ Prefer `h-full` and `min-h-0` in new work so no override is needed.

**2. Normalise fonts.** Labs hardcode their own Inter stacks; these are beaten
back onto the app's tokens, with monospace preserved for equations and readouts:

```css
.lab-embed, .lab-embed * { font-family: var(--font-sans) !important; }
.lab-embed .font-mono, .lab-embed .font-mono * { font-family: var(--font-mono) !important; }
```

**3. Remap `gray-*` → `slate-*`.** The Chemistry lab used Tailwind's `gray`
scale while the rest of the app uses `slate`. Every `bg-`, `text-` and `border-`
gray step is remapped to its slate equivalent.

> **Build new labs in `slate-*` from the start** and this override becomes
> unnecessary. This is the one mistake most likely to make a new lab look
> "not part of the app".

---

## 9. Accessibility & motion

Global focus ring, already set on `:focus-visible`:

```css
outline: 3px solid rgba(99, 102, 241, 0.22);
outline-offset: 2px;
```

- Never remove focus outlines. Interactive elements need `cursor-pointer`.
- Decorative shapes get `aria-hidden` and `pointer-events-none`.
- Keep body text at `text-slate-500` or darker on white — `text-slate-400` is
  for captions only.
- Wide content (tables, canvases) scrolls inside its own `overflow-x-auto`
  container; the page body must never scroll sideways.

---

## 10. Checklist for a new Science Lab screen

- [ ] `slate-*` everywhere — **no `gray-*`**
- [ ] Teal accent (`teal-700`, `teal-300` on dark), not sky or cyan
- [ ] Sections wrapped in `.portal-panel`, page in `flex flex-col gap-6`
- [ ] Headings `font-display` / `font-bold` with `tracking-tight`
- [ ] Eyebrows `uppercase` + `tracking-[0.12em]` + `font-bold` + `text-[11px]`
- [ ] Soft house shadows, not Tailwind defaults
- [ ] `lucide-react` icons at the sizes in §6
- [ ] Hover states: `-translate-y-1` lift on cards, `translate-x-1` on arrows
- [ ] Sizes to its container (`h-full`, `min-h-0`) — never `h-screen`
- [ ] Responsive: 1 col → `sm:` 2 col → `lg:` 3–4 col

---

## Reference files

| File | Contains |
|---|---|
| `index.html` | Google Fonts links |
| `src/index.css` | `@theme` tokens, all `.portal-*` / `.pill-*` / `.status-*` classes, `.lab-embed` rules |
| `src/routes/batch3/ScienceLabs.tsx` | The Science Labs page in full |
| `src/routes/batch3/Layout.tsx` | Class 9–10 portal shell |
| `src/components/shared/Sidebar.tsx` | `themeClasses` — every portal accent |
