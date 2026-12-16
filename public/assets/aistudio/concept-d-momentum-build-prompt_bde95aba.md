# CONCEPT D — "MOMENTUM" — IMPLEMENTATION PROMPT
## Venture Studio Capital Partners · Reference-Layout-Inspired, Fully Scroll-Driven Homepage

Build a **static HTML + CSS + vanilla JS** homepage for "Venture Studio Capital Partners" (public brand name on supplied content: "Venture Studio Capital"), a Mumbai-based DSA and advisory firm that helps businesses obtain loans and investment from banks, NBFCs and investors. Use **GSAP + ScrollTrigger** for motion, **Bootstrap 5.3** for grid and utilities only, **Font Awesome 6** for icons, and **Lenis** for smooth scrolling. The page has **14 sections**. Match every detail exactly.

**Layout source:** the supplied reference layout (a soft, rounded, light finance site: floating hero cards, bank-logo strip, split intro with photo, stacked service rows, stats beside a portrait, arc timeline, CTA card, testimonial spotlight with thumbnails, photo with overlapping feature cards, three-card row, editorial two-column block, light footer). **Take its structure, rhythm, card language and look-and-feel only.** Do not copy its content, imagery, pricing, testimonials, blog or logos. All content comes from the Venture Studio Capital supplied copy below.

**Interaction brief:** every section must be interactive and scroll-driven: floating/parallax cards, sticky card stacks, pinned storytelling, continuously scrolling marquees, scrubbed counters and timelines, carousels with thumbnails, 3D tilt, magnetic buttons. Interaction must always remain **usable, accessible and performant** (fallbacks defined per section).

**Rules for the builder (non-negotiable):**
- Static HTML, CSS and vanilla JavaScript only. No React, Vue, Angular, jQuery, WordPress or PHP.
- No inline CSS (`style=""`) and no inline JavaScript (`onclick=""`, `<script>` blocks). All CSS and JS in external files.
- All colours, spacing, type sizes, radii, shadows and durations come from CSS variables. No raw hex inside component rules.
- Never invent statistics, certifications, testimonials, pricing, rates, approvals, client names or file data. Mark every gap **[PLACEHOLDER]** with an HTML comment `<!-- PLACEHOLDER: ... -->`. Decorative "illustrative" UI must be labelled "Illustrative" and contain no invented numbers.
- The financial disclaimer in the footer must always be visible.
- Semantic HTML5, one `<h1>`, keyboard-first, WCAG 2.2 AA. Every auto-moving element needs a pause control (§4.5).

---

## A. LAYOUT ANALYSIS (reference → this site)

**Look and feel to reproduce:** white page; soft-grey (`#F5F7FA`) **rounded cards** (24px) and **large rounded containers** (32px); pill buttons with an arrow-in-circle; centred two-line section titles with one accent-coloured phrase; people-centred photography with rounded corners; floating white stat cards with soft shadows; generous but compact spacing; friendly, clean sans-serif; one accent colour used for icon circles, active states and highlights (the reference uses green; **here the accent is brand blue**, with red reserved for primary CTAs).

| # | Reference section | Reference structure | This site (content from our copy) | Scroll-driven interaction |
|---|---|---|---|---|
| 01 | Header | Logo, centred nav, outline button + filled pill | Logo, nav (Loans, How it works, About Us, Our Team, Banks), phone pill + Apply Now | Hide on scroll down / show on scroll up; shrink; progress ring |
| 02 | Hero | Left H1 + text + 2 buttons; right floating cluster (tilted card, chart cards, avatar pill) | H1 "Need a business loan?" + CTAs; floating cluster of 5 cards built from supplied facts | Load pop-in, continuous float, mouse-parallax, scroll disperse |
| 03 | Logo strip | Grey full-width logo row | **Banks we work with**: 11 bank names | Infinite marquee, scroll-velocity speed, pause control |
| 04 | Intro "Dedicated to…" | Left text + CTA; right big photo + overlapping card; progress lines | **About Us**: statement + four points | Sticky visual that swaps per point; progress lines fill on scroll |
| 05 | Services (4 wide rows with images) | Stacked grey rows: icon, title, text, images | **5 loan solutions** as wide rows | **Sticky card stack**: each card scales back as the next slides over |
| 06 | Numbers + portrait | 4 stat rows left, tall portrait right | 4 verified facts + portrait | Counters, row stagger, portrait mask + parallax |
| 07 | Process (arc + 4 step cards) | Arc from Start to End, cards below | **How it works**: 3 steps | **Pinned**: arc draws, marker rides the path, steps activate |
| 08 | CTA card | Grey rounded card: heading, 2 buttons, tilted card + hand | Mid-page CTA: "Need a business loan?" + Start now + Call | 3D pointer tilt, image parallax |
| 09 | Testimonials spotlight | Big portrait, heading, quote, thumbnail strip | **Our Team** spotlight: 11 people, bio, thumbnails | **Pinned** scroll-through-people with snap; click/keys; mobile carousel |
| 10 | Overlay feature cards on photo | Large photo, 3 white cards overlapping bottom | **Why apply through us**: 4 cards | **Pinned**: photo scales, cards rise one by one |
| 11 | Pricing (3 cards) | Three tall cards with arrow circles | **Businesses we help**: 7 categories | **Two continuous marquee rows** in opposite directions |
| 12 | Blog (heading left + 2 image cards) | Sticky-feeling editorial two-column | **FAQ** (placeholder): sticky left, accordion right | Sticky heading, accordion, category filter |
| 13 | (CTA card variant) | — | **Final CTA + enquiry** in a large rounded blue container | Staggered field entrance, magnetic button |
| 14 | Footer | Brand, call us, link columns, subscribe, map | Brand, call us, Loans/Company columns, contact, **disclaimer** | Column stagger, back-to-top ring |

**Intentional changes from the reference (flag to client):**
1. **No pricing, testimonials or blog sections:** no content was supplied and none will be invented. Their layouts are reused for Businesses, Team and FAQ.
2. **Banks strip replaces the separate Banking Partners section** (all 11 names plus the disclaimer line live in Section 03), so the supplied "Banks we work with" content is not duplicated. The nav item "Banks" scrolls to it.
3. **Subscribe form and map are omitted** (no newsletter copy; office address needs verification).
4. **Red/blue:** red (#EE2329) never appears as small text or directly on blue surfaces; red-600 is used for pill CTAs on white/grey/white cards only.

---

## 1. TECH STACK AND PROJECT STRUCTURE

| Item | Spec |
|---|---|
| Markup | HTML5 semantic landmarks |
| Grid | Bootstrap 5.3.3 CSS only (`container`, `row`, `col-*`, `g-*`, `d-*`, `order-*`), pinned CDN version. No Bootstrap JS. |
| Icons | Font Awesome Free 6.5.x, pinned |
| Motion | GSAP 3.12.x + ScrollTrigger, pinned, `defer`. No premium plugins; no Flip, MotionPath or SplitText dependency. |
| Smooth scroll | Lenis 1.1.x, pinned, `defer` |
| Fonts | Google Fonts, `display=swap`, `preconnect`: **Plus Jakarta Sans** (500, 600, 700) for headings, figures and buttons; **Inter** (400, 500, 600) for body |

Pin every CDN version and verify current stable versions. No `@latest`.

```text
venture-studio-capital/
├── index.html
├── about.html · services.html · contact.html · privacy-policy.html   (stubs, same header/footer)
├── assets/
│   ├── css/
│   │   ├── tokens.css        (all CSS variables)
│   │   ├── style.css         (base, layout, components)
│   │   ├── responsive.css    (breakpoint overrides only)
│   │   └── animations.css    (initial states, sticky stacks, marquee base, reduced-motion)
│   ├── js/
│   │   ├── boot.js           (tiny, blocking, in <head>)
│   │   ├── main.js           (init, Lenis, header, progress ring, mobile menu)
│   │   ├── animations.js     (all GSAP / ScrollTrigger: hero, stacks, pins, counters)
│   │   ├── marquee.js        (banks + businesses marquees, pause control, velocity)
│   │   ├── interactions.js   (tilt, magnetic, parallax, accordion, spotlight, carousels)
│   │   └── components.js     (enquiry form, validation, success state)
│   ├── images/   (hero/, about/, loans/, stats/, cta/, why/, businesses/, team/)
│   ├── icons/    (favicon, logo-light-bg.svg, logo-dark-bg.svg)
│   └── fonts/
└── README.md
```
**Script order:** `boot.js` in `<head>` (blocking, <1 KB: adds `js` to `<html>`; adds `reduced-motion` when `prefers-reduced-motion: reduce`). End of `<body>`, deferred: Lenis → GSAP → ScrollTrigger → `main.js` → `marquee.js` → `animations.js` → `interactions.js` → `components.js`.

---

## 2. DESIGN TOKENS (`tokens.css`)

```css
:root {
  /* Brand (supplied) */
  --color-brand-blue: #024F9F;
  --color-brand-red: #EE2329;
  --color-surface-base: #FFFFFF;
  --color-text-primary: #171C24;
  --color-text-secondary: #687386;
  --color-surface-soft: #F5F7FA;
  --color-border: #E5E9EF;

  /* Derived (flag to client for approval) */
  --color-brand-blue-700: #013A75;
  --color-blue-tint: rgba(2,79,159,0.08);     /* icon circles, done states */
  --color-blue-tint-strong: rgba(2,79,159,0.14);
  --color-brand-red-600: #D91E24;             /* pill CTA fill with white text (5.0:1) */
  --color-brand-red-700: #B5171C;
  --color-ink-900: #171C24;
  --color-on-dark: #FFFFFF;
  --color-on-dark-muted: rgba(255,255,255,0.78);
  --color-line-on-dark: rgba(255,255,255,0.22);
  --color-overlay-photo: rgba(23,28,36,0.48);
  --color-focus: #024F9F;
  --color-focus-on-dark: #FFFFFF;
  --color-error: #B42318;
  --color-success: #067647;

  /* Typography */
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-body: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --fs-hero: clamp(2.75rem, 5.4vw, 4.75rem);      /* 44 → 76px */
  --fs-h2: clamp(2rem, 3.8vw, 3.25rem);           /* 32 → 52px */
  --fs-h3: clamp(1.375rem, 2vw, 1.75rem);         /* 22 → 28px */
  --fs-card-title: 1.375rem;
  --fs-lead: clamp(1.0625rem, 1.3vw, 1.25rem);
  --fs-body: 1rem; --fs-small: 0.875rem; --fs-eyebrow: 0.8125rem;
  --fs-figure: clamp(2.5rem, 4vw, 3.5rem);
  --lh-tight: 1.08; --lh-heading: 1.15; --lh-body: 1.65;
  --ls-hero: -0.035em; --ls-h2: -0.03em;

  /* Spacing (4px base) */
  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px; --space-5: 24px;
  --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px; --space-10: 128px;

  /* Layout */
  --container-max: 1240px;
  --gutter-x: 20px;                   /* ≥768: 32px, ≥1200: 40px */
  --section-pad-y: 72px;              /* ≥768: 96px, ≥1200: 120px */
  --header-h: 76px;                   /* scrolled: 64px */
  --mobile-bar-h: 60px;

  /* Radius / shadow / motion */
  --radius-sm: 12px; --radius-md: 20px; --radius-lg: 24px; --radius-xl: 32px; --radius-pill: 999px;
  --shadow-float: 0 20px 50px rgba(23,28,36,0.12);
  --shadow-card: 0 1px 2px rgba(23,28,36,0.05), 0 8px 24px rgba(23,28,36,0.06);
  --shadow-hover: 0 24px 60px rgba(23,28,36,0.16);
  --dur-fast: 250ms; --dur-normal: 450ms; --dur-reveal: 900ms;
  --ease-out: cubic-bezier(0.22, 0.61, 0.36, 1);
  --ease-inout: cubic-bezier(0.65, 0, 0.35, 1);
}
@media (min-width: 768px)  { :root { --gutter-x: 32px; --section-pad-y: 96px; } }
@media (min-width: 1200px) { :root { --gutter-x: 40px; --section-pad-y: 120px; } }
```

### Contrast rules (testable)
- `--color-brand-red` (#EE2329) ≈ 4.3:1 on white: **never** small text, **never** a fill behind white text (use `--color-brand-red-600`), and never touching a blue surface. Allowed for dots, the hero spark mark, and large accents ≥ 24px.
- `--color-brand-blue` on white ≈ 8:1: allowed for text and icons on white/soft grey. On dark/photo overlays use white.
- White on `--color-brand-blue` ≈ 8:1. `--color-text-secondary` ≥ 4.5:1 on white and soft grey. Text over photos sits on a `--color-overlay-photo` scrim or inside a white card, never directly on a busy image.

### Section background rhythm (fixed)
| # | Section | Background |
|---|---|---|
| 01 | Header | white (sticky) |
| 02 | Hero | white |
| 03 | Banks strip | `--color-surface-soft` band, full-bleed |
| 04 | About Us | white |
| 05 | Loan solutions | white (cards: soft grey) |
| 06 | Numbers | white |
| 07 | How it works | white |
| 08 | Mid-page CTA | white page, soft-grey rounded container |
| 09 | Our Team spotlight | white |
| 10 | Why apply through us | white page, photo + white cards |
| 11 | Businesses we help | soft grey band |
| 12 | FAQ | white |
| 13 | Final CTA + enquiry | white page, **blue** rounded container |
| 14 | Footer | `--color-surface-soft` |

---

## 3. GLOBAL COMPONENT RULES

Every interactive component defines **default, hover, focus-visible, active, disabled, loading, error**; mark non-applicable states "n/a" in a CSS comment.

### 3.1 Layout and section header
`.vsc-container`: `max-width: var(--container-max)`, centred, `padding-inline: var(--gutter-x)`. Every `<section>` has `padding-block: var(--section-pad-y)` and an anchor `id`.
**Section header (reference style):** centred, max-width 760px; optional **pill label** (Inter 500 `--fs-eyebrow`, 1px `--color-border`, `--radius-pill`, padding 6px 14px, 6px `--color-brand-blue` dot before) → **H2** (Plus Jakarta Sans 600, `--fs-h2`, `--lh-heading`, `--ls-h2`, two lines, with the **accent phrase in `--color-brand-blue`**) → optional subtitle (`--fs-lead`, secondary colour). Gaps 16 / 16 / 56px to content. Where noted, the header is left-aligned (Sections 04, 09, 12).

### 3.2 Buttons and arrow circles
Shared: Plus Jakarta Sans 600, 15px, height 52px, padding-inline 28px, `--radius-pill`, inline-flex, gap 12px, min target 44×44.
| Variant | Default | Hover | Active | Focus-visible | Disabled | Loading |
|---|---|---|---|---|---|---|
| `.btn-vsc-primary` | bg `--color-brand-red-600`, white; trailing 28px white circle with red-600 `fa-arrow-right` | bg `--color-brand-red-700`; arrow circle rotates `-45deg → 0` (0.45s `--ease-out`); **text roll** | scale .98 | 3px outline `--color-focus` (white on blue/dark), 3px offset | bg `--color-border`, text secondary | spinner replaces label, `aria-busy` |
| `.btn-vsc-outline` | transparent, 1.5px border `--color-brand-blue`, text blue | bg blue, white text | blue-700 | outline | n/a | spinner |
| `.btn-vsc-light` (on blue/dark) | bg white, text `--color-text-primary`; arrow circle blue | bg `--color-surface-soft` | scale .98 | white outline | n/a | spinner |
| `.btn-vsc-outline-light` | transparent, 1.5px white border, white text | bg white, text blue | n/a | white outline | n/a | n/a |
| `.arrow-circle` (card links) | 48px circle, bg `--color-brand-blue`, white `fa-arrow-up-right` (rotated -45° via CSS) | bg `--color-brand-blue-700`, scale 1.08, arrow rotates to `0` | scale .96 | outline | n/a | n/a |
**Text roll (pointer, motion allowed):** label duplicated in a clipped flex column (`overflow:hidden; height:1.2em`); on hover/focus-visible both translate `-50%` over 0.45s `--ease-out`; duplicate is `aria-hidden`. **Magnetic hover** (`(hover:hover) and (pointer:fine)`, motion allowed): on primary buttons in Sections 02, 08, 13 only; `gsap.quickTo` x/y, strength 0.25, max 8px, 0.4s `power3.out`; reset on leave; disabled on keyboard focus. Phone CTAs are `<a href="tel:+918657716161">`.

### 3.3 Cards
Soft: bg `--color-surface-soft`, `--radius-lg`, padding 32px (mobile 24px). White floating: bg white, `--radius-md`, `--shadow-float`. Hover (only `@media (hover:hover)`): `translateY(-6px)`, `--shadow-hover`, 0.35s. Whole-card links use one stretched `<a>` (`::after` inset 0): one tab stop per card.

### 3.4 Form fields
Label above (Inter 500 14px); required marked `*` plus `aria-required`. Field: height 54px, bg white, 1px `--color-border`, `--radius-sm`, padding-inline 16px, Inter 400 **16px minimum**. Hover: border `--color-text-secondary`. Focus-visible: border `--color-brand-blue` + 3px ring `rgba(2,79,159,0.25)`. Error: border + message in `--color-error` with `fa-circle-exclamation`, `aria-describedby`, `aria-invalid`. Disabled: bg `--color-surface-soft`. Fields only sit on white surfaces (inside a white card).

### 3.5 Imagery
Reference style: **people-centred, warm, real**. Direction: Indian business owners in real workplaces (factory floor, shop, construction site, sugar mill, school office), bankers/CAs at work, the Venture Studio Capital team. **Authentic, licensed, no handshake stock, no 3D finance icons, no cartoons.** Rounded corners (`--radius-lg`, `--radius-md` inside cards). A light consistent grade (slightly cool, +contrast); no heavy filters. All images have `width`/`height`. Until photos exist, use `.img-placeholder` blocks (bg `--color-border`, `fa-image`, intended filename) at final ratios.

---

## 4. GLOBAL MOTION SYSTEM

### 4.1 Setup (`animations.js`)
```js
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });
const mm = gsap.matchMedia();

mm.add({
  motion:  "(prefers-reduced-motion: no-preference)",
  reduce:  "(prefers-reduced-motion: reduce)",
  pinOK:   "(min-width: 1100px) and (min-height: 700px)",
  fine:    "(hover: hover) and (pointer: fine)"
}, (ctx) => {
  const { reduce, pinOK, fine } = ctx.conditions;
  if (reduce) { /* final states only; no transforms, pins, marquees, floats */ return; }
  initHeader(); initHero(fine); initAbout(); initLoanStack(); initNumbers();
  pinOK ? initProcessPin() : initProcessList();
  initCtaTilt(fine);
  pinOK ? initTeamPin() : initTeamCarousel();
  pinOK ? initWhyPin()  : initWhyCarousel();
  initFaq(); initFinalCta(); initFooter();
  /* marquee.js initialises Sections 03 and 11 independently */
});
window.addEventListener("load", () => ScrollTrigger.refresh());
document.fonts && document.fonts.ready.then(() => ScrollTrigger.refresh());
```

### 4.2 Global rules
- Animate only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`, and (accordion only) `height`.
- Default reveal: `gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 82%", once: true } })`. Default stagger group: `[data-stagger-item]` of `[data-stagger]`: `y 40, autoAlpha 0, duration 0.9, stagger 0.1`, `start: "top 80%"`.
- Line-mask reveals: headings pre-split in HTML as `<span class="line"><span class="line__inner">…</span></span>`; animate `.line__inner` `yPercent 110 → 0`. No SplitText.
- Image reveal: wrapper `clip-path: inset(0 0 100% 0) → inset(0)` 1.2s `power4.inOut`; inner `<img>` `scale 1.15 → 1` 1.4s.
- `will-change` only during tweens. Initial hidden states live in CSS under `html.js:not(.reduced-motion)`, so content is visible with JS off or reduced motion.
- **Pins** (`pin: true`, `pinSpacing: true`, `anticipatePin: 1`, `invalidateOnRefresh: true`, `scrub: 0.5`) run **only** when `pinOK` (≥1100px wide AND ≥700px tall) and motion is allowed. Everything else uses the stated fallback (sticky, native scroll-snap, or flowing list).
- After any layout-changing action call `ScrollTrigger.refresh()` once on the next frame.
- Floating loops, marquees and velocity listeners are **paused when offscreen** (`ScrollTrigger` `onToggle`) and when the tab is hidden (`visibilitychange`).

### 4.3 Lenis
Enabled only when motion is allowed. `{ lerp: 0.1, smoothWheel: true, syncTouch: false }`. Wire exactly: `lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);`. Anchors: `lenis.scrollTo(target, { offset: -(headerHeight + 8), duration: 1.1 })`. Without Lenis: CSS `scroll-padding-top: calc(var(--header-h) + 8px)`. `lenis.stop()/start()` while the mobile menu is open.

### 4.4 Pinned and sticky accessibility (required)
1. DOM order = reading order; all pinned/stacked content is real, readable text (no `display:none` on off-state items).
2. A visually-hidden-until-focused **skip link** before each pinned block ("Skip team spotlight", "Skip process steps", "Skip feature cards").
3. `focusin` on an item inside a pinned timeline scrolls to that item's progress position: `target = st.start + (index / (count - 1)) * (st.end - st.start)` via `lenis.scrollTo(target, { immediate: true })`.
4. Pins disabled on <1100px wide, <700px tall, landscape phones, and under reduced motion.

### 4.5 Marquees and auto-moving content (WCAG 2.2.2)
Every continuously moving element (Sections 02 floats, 03, 11) must have a **visible Pause / Play button** (`<button aria-pressed>` with `fa-pause`/`fa-play`, 44×44, bottom-right of the band). Pausing stops the animation **and** switches the track into **manual mode**: transform removed, wrapper `overflow-x: auto; scroll-snap-type: x proximity`, so keyboard and touch users can scroll natively. Focus entering any link inside a marquee pauses it automatically. Hover pauses the hovered row (pointer devices). Reduced motion: marquees render in manual mode by default, with no auto-movement.

### 4.6 Other global rules
Skip link ("Skip to main content") first in DOM. **No preloader.** **Back-to-top ring:** 48px fixed circle bottom-right (above the mobile bar), appears after 600px; an SVG ring `stroke-dashoffset` scrubs with page progress; click scrolls to top (Lenis). Link hover: 1px underline `scaleX 0→1`. Hover-only styling lives in `@media (hover:hover)` and every hover effect has a focus-visible equivalent.

---

## SECTION 01 — HEADER (sticky, white)

**Structure:** `<header>` fixed, height `--header-h`, bg white, inside `.vsc-container`: logo left, nav centre, actions right.
- **Logo:** `logo-light-bg.svg`, height 40px (mobile 32px). **[PLACEHOLDER: logo not supplied → text wordmark "Venture Studio Capital" in Plus Jakarta Sans 700 20px, `--color-brand-blue`.]** Preserve proportions; clear space = half logo height.
- **Nav (≥992px):** `Loans`, `How it works`, `About Us`, `Our Team`, `Banks`. Plus Jakarta Sans 500 15px, `--color-text-primary`, gap 32px. Hover: text blue + a 6px blue dot appears under the label (`scale 0 → 1`, 0.25s). **Active (scroll-spy):** blue text + dot.
- **Actions:** `.btn-vsc-outline` height 46px with `fa-phone` "+91 86577 16161" (≥1200px; below that an icon-only 46px outline circle) and **Apply Now** `.btn-vsc-primary` (height 46px).
**Scroll behaviour:** after 80px: height `76 → 64`, 1px bottom border `--color-border`, soft shadow. **Hide on scroll down** (`yPercent -100`, 0.35s `power2.inOut`) and **show on scroll up** (`yPercent 0`), implemented from Lenis/ScrollTrigger `self.direction`; never hidden while the mobile menu is open or within 80px of the top; always shown when a header element has focus.
**Mobile (<992px):** logo + 44px `Call` circle + 44px menu button (bars → X). Menu sheet: fixed below header, white, padding 24px; links Plus Jakarta Sans 600 28px with 1px separators; items stagger `y 16 → 0, 0.05`; bottom: phone, email, full-width Apply Now. Focus trap, Esc closes, Lenis stopped. **Bottom bar (<768px):** fixed, `--mobile-bar-h` + safe-area, white, top hairline; `Call` (outline) + `Apply` (primary); appears after the hero CTAs leave the viewport; hidden while `#enquiry` is in view.

---

## SECTION 02 — HERO (white, floating card cluster)

**Layout (≥992px):** `row align-items-center`. Left `col-lg-6`; right `col-lg-6` = the **cluster stage** (relative, aspect 560:540, `perspective: 1200px`). Padding-top `calc(var(--header-h) + 56px)`, padding-bottom 80px, min-height `100svh` (min 680px).

**Left content:**
1. Pill label: `DSA loan partner · Mumbai`. *Derived from supplied footer copy.*
2. **H1** (`<h1>`, Plus Jakarta Sans 600, `--fs-hero`, `--lh-tight`, `--ls-hero`): "Need a business" / "loan?" The word **"loan?"** is `--color-brand-blue`, followed by a small **spark mark** (inline SVG, 28px, three short strokes in `--color-brand-red`, `aria-hidden`, decorative punctuation).
3. Supporting line **[PLACEHOLDER, awaiting approval]**: "Bankers, CAs and lawyers on one team, taking your business loan from first call to disbursement." (`--fs-lead`, secondary, max 46ch, mt 24px).
4. CTAs (mt 36px, gap 16px): **Check my eligibility** (`.btn-vsc-primary`, magnetic, → `#enquiry`) and **Call +91 86577 16161** (`.btn-vsc-outline`, `tel:`).
5. Micro-line (13px, secondary): "Final approval is always by the bank."

**Cluster stage: five cards** (all `.cluster-card`, `data-depth` for parallax; coordinates are % of the stage, desktop):
| Card | Position | Content (supplied facts only) |
|---|---|---|
| **A: Tilted feature card** (reference: tilted credit card) | top-right, 58% × 46%, `rotateY(-14deg) rotateX(8deg) rotateZ(-4deg)` | Solid `--color-brand-blue`, white text, `--radius-lg`. `AVAILABLE NOW` (with a red 6px dot) + five items (Business Loan, Collateral-Free Loan, Working Capital Loan, Project Loan, Equity Funding), each with `fa-check`, and the link "Apply in 2 minutes →" in a white pill. Straightens (`rotate 0`) on hover/focus-within. Text must stay legible at rest (max tilt as specified). |
| **B: Banks card** (reference: savings chart) | left-middle, 40% × 26% | White floating card. "**13+**" (Plus Jakarta Sans 700, 40px, tabular) + "Banks in our network" + a row of 11 small dots (one per listed bank; they light up blue sequentially on load, 0.06s stagger). `<!-- VERIFY 13+ vs 11 -->` |
| **C: Lead-partner card** (reference: "20+ years" with person) | bottom-centre, 36% × 40% | White card: "**35 yrs**" + "Banking experience, lead partner" + a portrait circle (56px, Ravi Anjankar, **[PLACEHOLDER portrait]**) + "Ravi Anjankar, Managing Partner". |
| **D: Digital-file card** (reference: bar chart card) | right-bottom, 34% × 34% | White card: "Track your file from your phone" (from supplied "Send papers, track your file and get updates from your phone.") + three rounded bars of rising height (decorative) labelled `1 2 3`, tag "Illustrative". No numbers or statuses. |
| **E: Team pill** (reference: avatar stack pill) | left-top, auto-width | White pill: three overlapping 32px circles with `fa-landmark`, `fa-calculator`, `fa-scale-balanced` (blue tint bg, blue icons) + "Bankers · CAs · Lawyers" + a 28px arrow circle. |

**Load timeline** (`defaults: { ease: "power3.out" }`):
| t (s) | Target | Animation | Dur |
|---|---|---|---|
| 0.00 | Pill label | `autoAlpha 0, y 16 → 0` | 0.6 |
| 0.10 | H1 `.line__inner` | `yPercent 110 → 0`, stagger 0.1 | 0.9 |
| 0.35 | Spark mark | `scale 0 → 1, rotate -30 → 0`, `back.out(2)` | 0.6 |
| 0.55 | Supporting line, CTAs, micro-line | `autoAlpha 0, y 24 → 0`, stagger 0.1 | 0.7 |
| 0.30 | Card A | `autoAlpha 0, scale 0.8, y 80 → 0` (keeps its tilt), `back.out(1.4)` | 1.1 |
| 0.50 | Cards B, C, D, E | `autoAlpha 0, y 48 → 0, scale 0.92 → 1`, stagger 0.12 | 0.9 |
| 1.00 | B's 11 dots | fill blue, stagger 0.06 | 0.3 each |

**Continuous float (after entrance, motion + fine or coarse pointer):** each card loops `y: ±8px` and `rotation: ±1°` with `sine.inOut`, `yoyo: true`, `repeat: -1`, durations 4.2 / 5.0 / 4.6 / 5.4 / 3.8s, negative start offsets so phases differ. Paused offscreen, when hovered (that card only), and when the Pause control (§4.5) is toggled (the hero control is a small 36px button, bottom-left of the stage).
**Pointer parallax (`fine` only):** pointer position over the hero maps to x/y offsets on each card via `gsap.quickTo` (`duration 0.6`, `power3.out`) with `depth × 40px` (A 0.04, B 0.08, C 0.06, D 0.10, E 0.12); card A also adds `rotateY ±4°`. Reset on leave.
**Scroll disperse (`scrub: 0.6`, `start: "top top"`, `end: "bottom top"`):** A `y -80, rotate -6`; B `x -60, y -30`; C `y 70`; D `x 60, y 40`; E `x -80, y -50`; left text `y -40`, `autoAlpha 1 → 0.3`.

**Responsive:**
- **Tablet (768–991px):** text first; stage below at full width (max 600px), cards same layout, no pointer parallax.
- **Mobile (<768px):** order: pill → H1 (44px) → supporting line → **two full-width stacked CTAs** → cluster as a **horizontal scroll-snap row of the 5 cards** (card width 78%, gap 12px, tilt removed from card A, floating disabled, `scroll-snap-type: x mandatory`) with dot indicators. Entrance: text lines + CTAs + card row fade (no per-card pop).
**Reduced motion:** static cluster, no tilt animation (keep the fixed tilt), no floats.

---

## SECTION 03 — BANKS STRIP (soft-grey band, infinite marquee)

**Layout:** full-bleed band, bg `--color-surface-soft`, padding-block 40px. Above the marquee (container, flex between): label "Banks we work with" (Plus Jakarta Sans 600 18px) and the note "We help you apply to these lenders. Final approval is always by the bank." (14px, secondary) with the Pause control (§4.5) at the far right. Anchor `id="banks"`.
**Marquee:** a row of 11 items, each a white pill (`--radius-pill`, height 64px, padding-inline 28px, 1px `--color-border`) with `fa-building-columns` (blue) + bank name (Inter 600 18px). Names: State Bank of India · Bank of Baroda · Bank of India · Punjab National Bank · HDFC Bank · ICICI Bank · Axis Bank · IDBI Bank · Cosmos Bank · Utkarsh SFB · J&K Bank. Gap 16px. **Names only**: no logos or "official partner" wording `<!-- PLACEHOLDER: logos pending permission -->`.
**DOM:** the real `<ul>` of 11 once; a duplicated `aria-hidden="true"` copy follows in the same track so the loop is seamless.
**Motion:** `gsap.to(track, { xPercent: -50, duration: 45, ease: "none", repeat: -1 })` (track = original + duplicate, so -50% is one full cycle). Edge fade: CSS mask `linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)`. **Scroll-velocity coupling:** a `ScrollTrigger.create({ onUpdate })` reads `self.getVelocity()`; `timeScale = 1 + clamp(|v| / 800, 0, 3)`, direction follows scroll direction (`dir = self.direction`), then eases back to `1` over 0.8s (`gsap.to(tween, { timeScale: 1, duration: 0.8 })`). Hover pauses (`timeScale 0` over 0.4s); resumes on leave. Entrance: band `autoAlpha 0, y 24`, items stagger once (`autoAlpha 0, x 24`, 0.05).
**Responsive:** same on all breakpoints; item height 56px on mobile; base duration 35s. **Reduced motion / paused:** manual mode (native horizontal scroll).

---

## SECTION 04 — ABOUT US (white, sticky visual that swaps)

**Header (left-aligned, `col-lg-6`, above the panels):** pill label "About Us" · H2 "Dedicated to **clear advice**" is **not** supplied copy: use the supplied statement instead: H2 (Plus Jakarta Sans 600, `--fs-h2`) "About Us"; paragraph (`--fs-lead`): "Venture Studio Capital is a Mumbai company. We help business owners with loans, investment, and bank, tax or legal problems." Button: **Check my eligibility** (`.btn-vsc-primary`).
**Layout (≥992px):** `row g-5`. Left `col-lg-6`: after the header block, **four panels** `<article>`, each min-height 62vh, flex column, justify centre, with a 1px left rail (`--color-border`) and a node (14px circle) on it: number `01–04` (Plus Jakarta Sans 600 14px, blue), title (Plus Jakarta Sans 600, `--fs-h3`), text (`--fs-lead`, secondary, max 36ch).
1. **Experienced people** — Former bankers, CAs, lawyers and government officers.
2. **One team for everything** — Loans, tax, legal and paperwork, all in one place.
3. **Strong bank network** — We work with 13+ banks and many investors.
4. **Clear advice** — We explain everything in simple words.
Right `col-lg-6`: **sticky visual** (`position: sticky; top: calc(var(--header-h) + 24px); height: min(640px, calc(100svh - var(--header-h) - 48px))`): rounded `--radius-xl` photo stack (4 images, one per point **[PLACEHOLDER: about/01…04.webp]**), a white **overlay card** at top-right (reference: "Navigate Your Path" card; 220px wide, `--radius-md`, `--shadow-float`) showing the active point number + title, and **four thin progress lines** at the bottom-left (reference: bottom lines; each 64px × 4px, `--radius-pill`, track `rgba(255,255,255,0.4)`, fill white).
**Scroll behaviour:** each panel has a `ScrollTrigger` (`start: "top 55%"`, `end: "bottom 55%"`, `onToggle` sets active index). Active panel: node fills blue, panel `opacity 0.45 → 1`; the visual crossfades (`autoAlpha`, 0.6s) with a clip wipe (`clip-path inset(0 0 100% 0) → inset(0)`, 0.9s `power4.inOut`) plus inner `scale 1.1 → 1`; the overlay card text swaps (mask roll 0.4s); progress line *i* fills (`scaleX`, scrubbed across that panel's scroll range) while earlier lines stay full and later lines empty. The rail between nodes draws (`scaleY`) as scrolling passes.
**Interaction:** clicking/tapping a progress line or pressing a panel's number scrolls to that panel. Panels are not links (no extra tab stops) except the skip behaviour via the button.
**Tablet/Mobile (<992px):** no sticky. Intro block, then four panels stacked; each panel shows its own image (aspect 16:10, rounded) above the text; panels reveal `y 32`. **Reduced motion:** all four panels and images visible, no wipe.

---

## SECTION 05 — LOAN SOLUTIONS (white, sticky card stack)

**Header (centred):** pill label "Loans" · H2 "What do you need?" (accent phrase "**do you need?**" in blue) · subtitle "Pick one. We will call you back."
**Stack:** `.loan-stack` contains five `.loan-card` articles. A sticky counter pill "01 / 05" (white, `--shadow-card`, top-left of the stack, `position: sticky; top: calc(var(--header-h) + 8px)`, z above cards) updates as cards arrive.
**Card (soft grey, `--radius-xl`, min-height 440px desktop):** `position: sticky; top: calc(var(--header-h) + 56px + var(--i) * 18px)` where `--i` = 0…4 (set by a class, never inline style); z-index ascending. Two columns (`1fr 1fr`, gap 48px, padding 40px). Left: icon circle (64px, bg `--color-blue-tint`, blue icon 26px) → title (Plus Jakarta Sans 600, 32px) → description (`--fs-lead`, secondary, max 34ch) → `.btn-vsc-primary` "Apply now" (sets Loan type then scrolls to `#enquiry`); at the card's bottom-left a number `01` (outlined, 72px). Right: image (aspect 5:4, `--radius-lg`, **[PLACEHOLDER: loans/<slug>.webp]**) with a small white chip on it showing the loan name.
| # | Title | Icon | Description (supplied copy, verbatim) |
|---|---|---|---|
| 01 | Collateral-Free Loan | `fa-unlock` | Loan without giving your house or property as security. |
| 02 | Working Capital | `fa-coins` | Money for daily business: stock, salaries and bills. |
| 03 | Project Loan | `fa-building` | Big loan for a new factory, plant or project. |
| 04 | Equity Funding | `fa-chart-pie` | Money from investors for a share in your company. No monthly EMI. |
| 05 | Loan Takeover | `fa-right-left` | Move your existing loan to another bank on better terms. |

**Scroll behaviour (all breakpoints; CSS `sticky`, no GSAP pin, so it works on iOS):** for each card *i* except the last: `ScrollTrigger` with `trigger: card[i+1]`, `start: "top bottom"`, `end: "top " + stickyTopOfCard[i+1]`, `scrub: true`; animate card[i]'s inner wrapper `scale 1 → 0.94`, `y 0 → -16`, and an overlay (`::after`-equivalent element, `--color-text-primary` at 0 → 0.10 opacity). Each card also enters with `y 80 → 0` on its own trigger only the first time. Counter updates via `onToggle`/`onUpdate`. The container has `padding-bottom: 96px` so the last card rests naturally.
**Hover (pointer):** image `scale 1.05` (0.6s), arrow circle rotates; the card does not lift (it is a stacking element).
**CTA below the stack (centred, mt 56px):** `.btn-vsc-outline` "Check my eligibility".
**Tablet:** card min-height 400, padding 32. **Mobile (<768px):** sticky offsets `top: calc(var(--header-h) + 8px + var(--i) * 12px)`; single column: text first, then image (aspect 16:10); min-height 520px; padding 24px; the counter pill stays. **Reduced motion:** no scale/overlay scrub; cards flow normally (remove `position: sticky` via the `reduced-motion` class).

---

## SECTION 06 — NUMBERS (white, stat rows + portrait)

**Header (left-aligned, `col-lg-6`):** H2 (**[PLACEHOLDER heading for approval]**) "People who work on loans **every day**".
**Layout (≥992px):** `row g-5 align-items-center`. Left `col-lg-6`: four stat rows (soft-grey cards, `--radius-lg`, padding 24px 28px, flex, gap 24px, mb 16px). Each: figure (Plus Jakarta Sans 700, `--fs-figure`, blue, `font-variant-numeric: tabular-nums`, width 40%) + label (Inter 500 16px, `--color-text-primary`, max 26ch). Right `col-lg-6`: tall portrait (aspect 4:5, `--radius-xl`) **[PLACEHOLDER: stats/team-portrait.webp]** with a white chip at bottom-left "Bankers · CAs · Lawyers".
| Figure | Label | Source |
|---|---|---|
| **13+** | Banks in our network | About Us copy |
| **11** | Specialists on the team | Team section |
| **35 yrs** | Banking experience of our lead Managing Partner | Ravi Anjankar |
| **20+** | Years in banking, audit or finance for several senior partners | Sandeep Maheshwari, CA Rajeshri Mundra, CA Sameer Malishe `<!-- VERIFY wording -->` |
**Motion:** rows enter from the left (`x -48, autoAlpha 0`, stagger 0.12, `start: "top 80%"`); counters `gsap.to(obj, { val, duration: 1.8, ease: "power2.out", snap: { val: 1 } })`, one per row, delay = row start + 0.1, suffix ("+", " yrs") fades in at completion; each row's left edge shows a 4px blue bar that `scaleY 0 → 1` as its counter runs. **Scroll-linked highlight:** as the section passes (`start: "top 60%"`, `end: "bottom 40%"`, `scrub: true`) the "active" row advances (bg `--color-brand-blue`, white text, 0.4s transition; the others revert), so the rows light up in sequence like a progress indicator. Hover (pointer) also activates that row. Portrait: `clip-path inset(0 0 100% 0) → inset(0)` plus parallax `yPercent -8 → 8` (`scrub: 0.6`); the chip slides in (`x -24`).
**Responsive:** tablet: stats 2×2 grid above the portrait (aspect 16:10); mobile: single-column rows, figure 36px, portrait aspect 4:3 below; the scroll-linked highlight stays. **Reduced motion:** final values printed; no highlight animation, row 1 in the active style.

---

## SECTION 07 — HOW IT WORKS (white, pinned arc timeline)

**Header (centred):** pill label "Process" · H2 "How it **works**" · subtitle "3 simple steps."
**Desktop layout (pinned, `pinOK`):** stage `height: min(640px, calc(100svh - var(--header-h) - 32px))`. Top: a wide **arc SVG** (`viewBox="0 0 1200 140"`, path `M10,130 C10,50 110,20 200,20 L1000,20 C1090,20 1190,50 1190,130`, `pathLength="1"`), stroke 2px `--color-border` (track) plus a blue progress path over it, small labels "Start" (left end) and "End" (right end) (Inter 500 13px). A 14px blue **marker dot** rides the path. Below: three cards in a row (`col-4` equivalent, gap 24px, each soft grey, `--radius-lg`, min-height 300px, padding 28px): top-left icon circle (56px), top-right "Step - 01" (Inter 500 13px), bottom: title (Plus Jakarta Sans 600 24px) + text (Inter 400 16px).
1. `fa-phone-volume` **Call or apply** — Tell us the loan you need and the amount.
2. `fa-folder-open` **Share your papers** — We tell you which documents to send and check them for you.
3. `fa-circle-check` **Loan approved and disbursement** — Once the documents are verified, we help you get the money disbursed.
After the cards (in the stage): `.btn-vsc-primary` "Start now" → `#enquiry`, fades in at the end.
**Card states:** *inactive* (soft grey, text primary/secondary, icon tint circle), *active* (bg `--color-brand-blue`, white text, icon circle white with blue icon, `--shadow-float`, `y -8`), *done* (bg `--color-blue-tint`, blue text, `fa-check` badge top-right).
**Pin timeline:** `trigger: stage`, `start: "top top+=" + headerHeight + 16`, `end: "+=260%"`, `pin: true`, `scrub: 0.5`. Timeline (total 3, `ease: "none"` for the path, `power2.inOut` for cards): progress path `strokeDashoffset 1 → 0` over 0–3; the marker moves along the path (`onUpdate` sets `cx/cy` from `path.getPointAtLength(progress × length)`); card 1 becomes active at 0.0, done at 1.0 (card 2 active at 1.0), card 2 done at 2.0 (card 3 active at 2.0); card 3 active stays; "Start now" `autoAlpha 0 → 1, y 24 → 0` over 2.6–3. State changes are 0.4s tweens of bg, colour and `y`.
**A11y:** steps are a real `<ol>`; "Skip process steps" link; `focusin` scrolls to the step's progress (§4.4).
**Tablet/Mobile (unpinned):** vertical list with a left rail (2px) whose blue progress `scaleY` scrubs (`start: "top 70%"`, `end: "bottom 55%"`); cards stacked full width (min-height auto), each becomes active as it crosses the viewport centre (same state styles), "Start now" below. The arc is hidden. **Reduced motion:** all cards in the *done* style, button visible.

---

## SECTION 08 — MID-PAGE CTA (soft-grey rounded container)

**Layout:** container `.cta-card`: bg `--color-surface-soft`, `--radius-xl`, padding 64px (mobile 28px), overflow hidden, `row align-items-center`. Left `col-lg-6`: H2 (`--fs-h2`) "Need a business **loan?**" · text "Pick one. We will call you back." (`--fs-lead`, secondary) · buttons: **Start now** (`.btn-vsc-primary`, magnetic, → `#enquiry`) and **Call +91 86577 16161** (`.btn-vsc-outline`, `tel:`). Right `col-lg-6`: visual stage (aspect 5:4): a photo (hands with phone/documents **[PLACEHOLDER: cta/hands.webp]**, rounded `--radius-lg`) with a **tilted white chip card** overlapping top-right ("Apply in 2 minutes" + `fa-arrow-right` circle) at `rotate(-6deg)`.
**Interaction:** **3D pointer tilt (`fine` only):** the visual stage tilts toward the pointer (`rotateX/rotateY` max ±6°, `gsap.quickTo` 0.5s `power3.out`), the chip card translates with depth 1.6×; reset on leave. **Scroll:** photo parallax `yPercent -10 → 10` (`scrub: 0.6`); container `scale 0.96 → 1` and `autoAlpha 0.6 → 1` over `start: "top 90%"`, `end: "top 55%"` (`scrub: true`); heading lines mask-rise on enter.
**Responsive:** tablet: stacked, visual below (aspect 16:10); mobile: padding 28px, full-width buttons, no tilt. **Reduced motion:** static.

---

## SECTION 09 — OUR TEAM (white, pinned spotlight with thumbnails)

**Header (left aligned in the right column, as in the reference):** pill label "Our Team" · H2 "**Our** Team" · subtitle "The people who will work on your loan."
**Desktop layout (pinned, `pinOK`):** stage `height: min(680px, calc(100svh - var(--header-h) - 32px))`. `row`: left `col-lg-6` = **portrait stack** (aspect 6:5, `--radius-xl`, 11 absolutely-stacked images **[PLACEHOLDER: initials avatars on `--color-border` until supplied]**) with a white caption chip at bottom-left (name + designation) and a counter chip "03 / 11" top-right. Right `col-lg-6`: header, then the **active person block**: designation chip (blue tint bg, blue text, 13px 600), name (Plus Jakarta Sans 600, `--fs-h3` ×1.4), bio (`--fs-lead` ×1.1, `--color-text-primary`, max 30ch lines), decorative large `fa-quote-left`? **No** (not a testimonial): use a 56px arrow-circle pair (prev / next) instead. Under both columns: **thumbnail strip**: 11 buttons (64×64, `--radius-sm`, greyscale 100%, opacity .6; active: colour, opacity 1, 2px `--color-brand-blue` ring, `scale 1.08`).
**People (order, supplied copy verbatim; verify against live site):**
1. **Ravi Anjankar** — Managing Partner — Ex-banker with 35 years of experience across top banks.
2. **Prince Tyagi** — Managing Partner — Leads Venture Studio Capital and helps business owners raise loans and investment.
3. **CS Madhu Tyagi** — Managing Partner — Company Secretary who keeps company papers and filings correct.
4. **Sandeep Maheshwari** — President — More than 20 years in banking and finance.
5. **CA Rajeshri Mundra** — FCA · CA · CS · CWA · FADP — Chartered Accountant and Company Secretary with over 20 years of experience.
6. **CA Sameer Malishe** — Project & Compliance — Over 20 years of bank audit experience.
7. **CA Nishad Katkar** — Branch In-Charge, Pune — Chartered Accountant and forensic auditor who has done more than 100 stock audits.
8. **CA Bhushan Chhajed** — Senior Advisor — 12+ years in tax and finance. Prepares the numbers and project reports your loan needs.
9. **Ravindra Kumar** — Technology & Strategy — IIT Delhi and IIM Ahmedabad alumnus, former CTO of Ola.
10. **Rohit K Hobsaar** — Global Business Development — 22+ years building business across Europe, Asia and the USA.
11. **Akshat Shastri** — Market Expansion — Helps small businesses, startups and MSMEs grow into new markets.
`<!-- VERIFY all names, designations and bios -->`.

**Pin timeline:** `trigger: stage`, `start: "top top+=" + headerHeight + 16`, `end: "+=700%"` (≈70vh per person), `pin: true`, `scrub: 0.4`, `snap: { snapTo: 1/10, duration: { min: 0.2, max: 0.5 }, ease: "power1.inOut", delay: 0.05 }`. `onUpdate` computes `index = Math.round(progress × 10)`; when it changes: portrait crossfade with a clip wipe (`clip-path inset(0 0 0 100%) → inset(0)`, 0.7s `power4.inOut`, inner `scale 1.12 → 1`), name/bio/designation swap with a mask roll (out 0.25s, in 0.45s, stagger 0.06), counter digit roll, caption chip swap; the thumbnail strip `scrollLeft` follows so the active thumbnail is centred (0.5s). Prev/next arrows and thumbnails are real buttons: clicking sets `window.scrollTo`/`lenis.scrollTo` to `st.start + (i / 10) × (st.end - st.start)` (0.9s), which updates everything consistently. **←/→ keys** while focus is within the spotlight move one person.
**A11y:** all 11 person blocks exist in the DOM as a `<ol>` (non-active ones `aria-hidden="true"` and `inert` **only while pinned**); an `aria-live="polite"` region announces "Person 3 of 11: CS Madhu Tyagi, Managing Partner"; thumbnails have `aria-label="Show CA Nishad Katkar"` and `aria-current="true"` when active; "Skip team spotlight" link before the stage.
**Tablet/Mobile (unpinned):** a **native scroll-snap carousel** (`scroll-snap-type: x mandatory`, each slide 88% wide, gap 16px): portrait (aspect 4:3) above name, designation, bio; prev/next arrow circles; thumbnail strip below (horizontally scrollable, 56px) synced via `IntersectionObserver` (active slide → active thumb) and click-to-scroll. Slide entrance: text `y 24`. **Reduced motion:** the carousel layout on all widths (no pin, no wipes).

---

## SECTION 10 — WHY APPLY THROUGH US (white, pinned photo + rising cards)

**Header (centred):** H2 "Why apply **through us?**" (no subtitle).
**Desktop layout (pinned, `pinOK`):** stage `height: min(680px, calc(100svh - var(--header-h) - 32px))`. A large photo (`--radius-xl`, full container width, height 72% of the stage; **[PLACEHOLDER: why/office-team.webp]**; scrim `--color-overlay-photo`). Four **white feature cards** overlap the photo's bottom edge (each `col-3` equivalent, gap 20px, `--radius-md`, padding 28px, `--shadow-float`, min-height 220px, extending ~35% below the photo): icon circle (56px, `--color-blue-tint`, blue icon), title (Plus Jakarta Sans 600 20px), text (Inter 400 16px, secondary).
1. `fa-user-tie` **Experienced team** — Bankers, CAs and lawyers who work on loans every day.
2. `fa-layer-group` **Everything in one place** — Loan, tax, legal and paperwork. No need to go anywhere else.
3. `fa-mobile-screen-button` **Everything is easy and digital** — Send papers, track your file and get updates from your phone.
4. `fa-bolt` **Quick approval and disbursement** — Fast processing so your money reaches you on time.
(No "guaranteed" or time-promise wording; final approval is by the bank.)
**Pin timeline:** `trigger: stage`, `start: "top top+=" + headerHeight + 16`, `end: "+=220%"`, `pin: true`, `scrub: 0.5`. Timeline (total 4): photo `scale 1.18 → 1` and inner `yPercent -4 → 4` over 0–4 (`ease: "none"`); card *i* (0…3) rises at position `i × 0.9`: `yPercent 140 → 0`, `autoAlpha 0 → 1`, `rotate 3 → 0`, duration 1, `ease: "power3.out"`; the title above the photo `y 0 → -12` slightly.
**Hover (pointer, after pin):** card `translateY(-8px)`, `--shadow-hover`, icon circle fills blue with a white icon (0.3s).
**A11y:** cards are `<article>` in DOM order, readable without scroll; "Skip feature cards" link.
**Tablet/Mobile (unpinned):** photo (aspect 16:10, no overlap) then a **native scroll-snap carousel** of the 4 cards (card width 82%, gap 12px) with dot indicators and prev/next buttons; cards `y 24` reveal. **Reduced motion:** the stacked-grid layout (2×2 on tablet, 1 column on mobile) with no pin.

---

## SECTION 11 — BUSINESSES WE HELP (soft-grey band, two opposing marquee rows)

**Header (centred):** pill label "Who we help" · H2 "We help these **businesses**". Pause control (§4.5) at the band's top-right.
**Rows:** two rows of the same 7 cards (row 1 order as listed, row 2 reversed), row gap 20px. **Card** (white, `--radius-lg`, width 320px, height 200px, padding 28px, `--shadow-card`, flex column, justify space-between): top-left icon circle (56px, `--color-blue-tint`, blue icon); bottom-left name (Plus Jakarta Sans 600 22px, max 16ch); bottom-right `.arrow-circle` (the card is one stretched link to `#enquiry`, setting the form's Business type via `data-business`; accessible name "Apply now as: <name>").
Cards: `fa-briefcase` Small & Medium Businesses (MSMEs) · `fa-industry` Factories · `fa-store` Traders & shops · `fa-helmet-safety` Builders · `fa-rocket` Startups · `fa-wheat-awn` Sugar mills · `fa-school` Schools & institutions.
**Motion:** row 1 `xPercent 0 → -50`, row 2 `xPercent -50 → 0`; durations 50s and 62s, `ease: "none"`, `repeat: -1`; each track = group + `aria-hidden` duplicate (cloned cards `tabindex="-1"`, links `aria-hidden`). Velocity coupling as in Section 03 (rows speed up with scroll speed and keep scroll direction). Hover on a row pauses it (0.4s ease to timeScale 0) and the hovered card lifts `y -8` with `--shadow-hover`, arrow circle rotates; focus entering a card pauses both rows and puts the band into manual mode (§4.5). Edge fade masks. Entrance: band `autoAlpha 0`, rows `y 40`, stagger 0.15.
**Responsive:** tablet: card width 280px; mobile: card width 250px, height 176px, base durations 38s / 46s. **Reduced motion / paused:** manual mode, rows as two native horizontal scroll-snap strips.

---

## SECTION 12 — FAQ (white, sticky heading + accordion) **[PLACEHOLDER CONTENT]**

**Layout (≥992px):** `row g-5`. Left `col-lg-5`: **sticky** (`top: calc(var(--header-h) + 32px)`): pill label "FAQ", H2 (**[PLACEHOLDER]**) "Questions, answered **simply**", text "Not finding your answer? Call us." (derived) and `.btn-vsc-outline` **Call +91 86577 16161**. Right `col-lg-7`: category chips (`aria-pressed` toggles: **All** · **Approval & banks** · **Documents & process** · **Fees**; pill, height 40px) then accordion rows (soft-grey cards, `--radius-md`, padding 24px, mb 12px): `<h3><button aria-expanded aria-controls>` Plus Jakarta Sans 600 18px + a 36px circle `fa-plus`; panel text Inter 400 16px, secondary.
1. **Do you guarantee approval?** *(Approval & banks)* — "No. Loans and investment are given by banks, NBFCs and investors based on their own checks and rules. We do not guarantee approval or any interest rates."
2. **Who gives the loan?** *(Approval & banks)* — "Banks, NBFCs and investors. We help you apply to them and prepare your file. Final approval is always by the bank."
3. **What documents will I need?** *(Documents & process)* — "After you call or apply, we tell you which documents to send and check them for you."
4. **Do you charge a fee?** *(Fees)* — **[PLACEHOLDER: client to supply fee policy; do not publish a guess.]**
**Behaviour:** one open at a time; Enter/Space toggles; Arrow Up/Down move between triggers; Home/End jump. Open row: bg white with a 1px `--color-brand-blue` border, circle fills blue with `fa-minus` (rotate 180°, 0.35s). Panel `height 0 → auto` (GSAP 0.4s `power2.inOut`) + inner text `autoAlpha`; then `ScrollTrigger.refresh()`. Category filter: non-matching rows `autoAlpha 0, y 12` then `hidden` (0.25s), matching rows re-stagger in (0.06). Hover: border `--color-brand-blue`. Focus-visible: 3px outline. **Scroll:** rows stagger in (`y 28`, 0.08); the sticky left block fades slightly (`autoAlpha 1 → 0.85`) at the end.
**Tablet/Mobile:** stacked; heading block static; chips become a horizontal scroll-snap row; row padding 20px, question 17px. **Reduced motion:** instant toggles.

---

## SECTION 13 — FINAL CTA + ENQUIRY (blue rounded container)

**Anchor:** `id="enquiry"`. **Container:** bg `--color-brand-blue`, `--radius-xl`, padding 72px (mobile 28px), white type, overflow hidden. A faint oversized outlined shape (the spark mark, 480px, stroke `rgba(255,255,255,0.10)`) sits bottom-left (decorative, parallax `yPercent 10 → -10`).
**Layout (≥992px):** `row g-5`. Left `col-lg-5`: H2 (white, `--fs-h2`) "Need a loan? Talk to us today." · text "Tell us what you need and how much. Our team will call you back." (`--color-on-dark-muted`, `--fs-lead`) · **Apply Now** (`.btn-vsc-light`, magnetic; focuses the first field) and **+91 86577 16161** (`.btn-vsc-outline-light`, `tel:`) · `fa-envelope` project@venturestudiocapital.com. Right `col-lg-7`: **white form card** (`--radius-lg`, padding 36px).
**Form fields (only what is needed to qualify and call back):**
| Field | Type | Required | Notes |
|---|---|---|---|
| Full name | text, `autocomplete="name"` | Yes | min 2 chars |
| Mobile number | `type="tel"`, `inputmode="numeric"`, `autocomplete="tel-national"` | Yes | `^(\+91[\s-]?)?[6-9]\d{9}$`; helper "We will call you on this number." |
| Loan type | `<select>` | Yes | Collateral-Free Loan · Working Capital · Project Loan · Equity Funding · Loan Takeover · Business Loan · Not sure |
| Business type | `<select>` | No | the 7 categories |
| Loan amount needed | text, `inputmode="numeric"` | No | "Approx. amount (optional)" |
| City | text, `autocomplete="address-level2"` | No | |
| Consent | checkbox | Yes | "I agree that Venture Studio Capital may call me about my enquiry. Read our [Privacy Policy]." |
Submit: `.btn-vsc-primary` "Request a call back" (full width, 56px; **red-600 on the white card only**). Under it (13px): "We do not guarantee approval or interest rates." Honeypot: hidden `website` field (`tabindex="-1"`, `autocomplete="off"`); reject if filled.
**Validation:** on blur and submit; errors per §3.4; on submit with errors focus moves to the first invalid field and an `aria-live="assertive"` summary announces "Please fix N fields". **Submit:** `fetch` POST to `data-endpoint` **[PLACEHOLDER: no backend supplied]**; loading spinner, fields `readonly`. **Success:** card content crossfades (0.4s) to `fa-circle-check` (`--color-success`, 48px), H3 "Thank you. We will call you back.", text "Our team will call you on the number you shared." + `tel:` link; focus moves to the heading (`tabindex="-1"`). **Error:** `role="alert"` banner "We could not send your request. Please call +91 86577 16161." with Retry. Nothing stored client-side.
**Prefill:** when arriving from Section 05 (`data-loan`) or 11 (`data-business`), the matching select is pre-set and a 0.6s highlight ring pulses on that field.
**Motion:** container `scale 0.96 → 1`, `autoAlpha` (scrub `start: "top 92%"`, `end: "top 60%"`); heading lines mask-rise; text and buttons stagger 0.1; form card `y 48 → 0`; fields stagger 0.06; magnetic buttons. **Tablet:** stacked. **Mobile:** padding 20px, form card padding 24px, numeric keypad for mobile + amount, full-width buttons; the bottom bar hides while this section is in view.

---

## SECTION 14 — FOOTER (soft-grey)

**Layout:** bg `--color-surface-soft`, padding-top 88px. Row: `col-lg-4` brand block (logo `logo-light-bg.svg` **[PLACEHOLDER]**, text "DSA loan partner for business loans, collateral-free loans, working capital and funding. Based in Mumbai.", then a "Call us" line: `fa-phone` +91 86577 16161), `col-6 col-lg-2` **Loans** (Collateral-Free Loan · Working Capital · Project Loan · Equity Funding), `col-6 col-lg-2` **Company** (Contact / Apply · About Us · Privacy Policy), `col-lg-4` **Contact** (`fa-envelope` project@venturestudiocapital.com · `fa-location-dot` "Rautra Karia Complex (name unclear in source), Mumbai, Maharashtra, India" **[VERIFY building name]**). Column headings Plus Jakarta Sans 600 16px.
- **Disclaimer** (full width, mt 56px, white `--radius-md` card, padding 24px, Inter 400 14px, **always visible**): "Venture Studio Capital is a DSA and advisory firm. Loans and investment are given by banks, NBFCs and investors, based on their own checks and rules. We do not guarantee approval or any interest rates."
- **Bottom row** (mt 32px, 1px top border): "© 2026 Venture Studio Capital. All rights reserved. Mumbai, India." No social links, newsletter or map (not supplied); `<!-- PLACEHOLDER: map and social once address and profiles are verified -->`.
**Link states:** default `--color-text-secondary`; hover `--color-brand-blue` + underline slide; focus-visible 3px outline; active blue-700.
**Motion:** columns stagger 0.1, `y 24`, `start: "top 92%"`; brand block oversized outline spark mark parallax. **Mobile:** brand block first; Loans/Company become accordions (§12 rules); contact and disclaimer always expanded.

---

## 5. RESPONSIVE BREAKPOINTS

| Name | Range | Notes |
|---|---|---|
| Mobile | <768px | bottom Call/Apply bar; swipe carousels (hero cards, team, why); sticky loan stack with tighter offsets; **no pins**; marquees kept (smaller, paused offscreen) |
| Tablet | 768–991px | 2-column layouts; no pins; carousels |
| Desktop | ≥992px | sticky visuals, header hide/show, pointer effects |
| Pin tier | ≥1100px wide **and** ≥700px tall | pins for Sections 07, 09, 10 |
Test widths 360, 390, 768, 1024, 1100, 1280, 1440, 1920, plus 1366×650 and 812×375 (no pins there). Never allow horizontal page scroll (marquee tracks are clipped by their wrappers). Use `100svh`, not `100vh`.

---

## 6. ACCESSIBILITY ACCEPTANCE CRITERIA (pass/fail)

1. **Contrast:** text ≥ 4.5:1 (≥ 3:1 for ≥ 24px or ≥ 18.66px bold, and UI boundaries); text on photos only on scrim or inside white cards. *Fail* if red is small text or touches blue.
2. **Keyboard:** all controls reachable in DOM order; focus ring ≥ 3px and ≥ 3:1; menus, accordion, filters, carousels, spotlight and marquee controls fully keyboard-operable.
3. **Moving content (2.2.2):** every marquee/float has a visible pause control; pausing switches to native scroll; focus pauses marquees.
4. **Pinned sections:** skip links, `focusin` scroll-to-progress, no content hidden from AT; pins disabled by size, height, orientation and reduced motion.
5. **Reduced motion:** no transforms, pins, parallax, tilt, marquees or smooth scroll; all content visible; counters final.
6. **Spotlight and carousels:** `aria-live` announcements, `aria-current` on thumbnails, labelled prev/next buttons, scroll-snap works by touch and keyboard.
7. **Forms:** programmatic labels, `aria-describedby` errors, success announced via focus move/`aria-live`.
8. **Touch:** targets ≥ 44×44; no hover-only information; team bios and card text always readable.
9. **Semantics:** one `<h1>`; no skipped levels; `<ol>` for steps and people; landmarks; descriptive link names (visually-hidden suffixes where needed).
10. **No-JS:** all content visible; carousels and marquees show as native horizontal scroll lists; `tel:`/`mailto:`/anchors work.

---

## 7. PERFORMANCE

LCP element is the H1 (≤ 2.5s on 4G mid-range Android); hero cluster uses no large images (portrait circle only). Images WebP, below-fold `loading="lazy"`, `decoding="async"`, explicit size, ≤ 140 KB each. Only listed font weights. App JS under ~80 KB excluding libraries. **Animation budget:** max ~12 concurrent tweens in view; floats and marquees stop offscreen and on hidden tabs; no layout reads in `onUpdate`; use `transform` only; `ScrollTrigger.batch` for repeated reveals. Low-end fallback: if `navigator.hardwareConcurrency <= 2` or `saveData` is on, disable pointer parallax, floats and velocity coupling, and keep pins off. Targets: CLS < 0.05, INP < 200ms, Lighthouse mobile Performance ≥ 80 (interactive-motion allowance), Accessibility ≥ 95, SEO ≥ 95.

---

## 8. SEO

`<title>` "Business Loans in Mumbai | Venture Studio Capital" **[PLACEHOLDER copy for approval]**; meta description 150–160 chars from supplied wording (no rate/approval claims); canonical; Open Graph + Twitter tags (image placeholder); JSON-LD `FinancialService`/`Organization` with only verified data. `<h1>` is the hero heading. Conversion tracking (recommendation): `tel:` clicks, Apply Now/Start now clicks, form start, submit, success, and which loan/business card started the enquiry.

---

## 9. CONTENT AND TONE

Plain words, short sentences, active voice (as in supplied copy). Preferred CTAs: "Apply now", "Check my eligibility", "Call +91 86577 16161", "Start now", "Request a call back". **Never** use "guaranteed", "instant approval", "lowest rates", "100%", unverified numbers, pricing or regulatory claims. Buttons and links describe actions; never "Submit", "Click here", "Learn more".

---

## 10. ANTI-PATTERNS (prohibited)

- Raw hex in component CSS; one-off spacing/type outside tokens; inline styles/scripts; jQuery.
- Copying the reference's content, images, pricing, testimonials or logos; inventing pricing, testimonials, blog posts or statistics; fake dashboards with real-looking data.
- Red small text, red fills behind white text other than `--color-brand-red-600`, or red touching blue.
- Pins on mobile/tablet/short viewports; more than the three specified pins; scroll-jacking; auto-moving content without a pause control; hover-only information.
- Hiding the disclaimer, team bios or CTAs; text over unscrimmed photos; handshake stock imagery.
- Motion that blocks content, stutters on low-end Android, or runs offscreen.

---

## 11. MISSING ASSETS / OPEN ITEMS (build with flagged placeholders)

1. Logo (light-background and dark-background versions). 2. **Photography** (people-centred, licensed or commissioned): about ×4, loans ×5, stats portrait, CTA hands, why-office, 11 team portraits. 3. Bank logos + permission (names only for now). 4. VERIFY: "13+ banks" vs 11 listed names; "20+" stat wording; office address; team designations; email. 5. FAQ answer on fees; any regulatory statement. 6. Form backend endpoint. 7. Privacy Policy and Terms content. 8. Approval of: hero supporting line, Section 06 heading, pill labels, derived tokens (`--color-blue-tint`, red-600/700, `--color-overlay-photo`), the Banks-strip merge, and omission of pricing/testimonials/blog/newsletter/map.

---

## 12. QA CHECKLIST

- [ ] All 14 sections present in order with the specified backgrounds; reference layout structure honoured, content is ours only.
- [ ] Supplied copy matches the source exactly; every placeholder is flagged in code; no invented numbers anywhere.
- [ ] Tokens only; no hex outside `tokens.css`; no inline CSS/JS.
- [ ] Hero: load timeline order, 5-card cluster, float, pointer parallax (fine only), scroll disperse; mobile swipe row works.
- [ ] Banks and Businesses marquees: seamless loop, velocity coupling, hover/focus pause, Pause button → manual native scroll, reduced motion = manual.
- [ ] Loan stack: cards stick with correct offsets on desktop and iOS Safari, previous cards scale back, counter correct, last card rests without a gap.
- [ ] About: sticky visual swaps per panel; progress lines fill; click on a line scrolls to the panel.
- [ ] Counters run once with correct final values; scroll-linked row highlight advances in order.
- [ ] Three pins (07, 09, 10) work with Lenis: no jump, correct pin spacing after `ScrollTrigger.refresh()`, disabled <1100px / <700px tall / reduced motion; skip links and `focusin` scroll-to-progress work.
- [ ] Team spotlight: snap per person, thumbnails/arrows/keys all sync, `aria-live` announcements, mobile carousel synced.
- [ ] FAQ accordion + category filter pass keyboard tests.
- [ ] Form: validation, loading, success, error, honeypot, consent, prefill from loan/business cards.
- [ ] `tel:`/`mailto:` work on mobile; bottom bar never covers content or the form; back-to-top ring works.
- [ ] Disclaimer visible in the footer at every breakpoint; no horizontal scroll at 360px.
- [ ] Contrast, focus, moving-content and reduced-motion criteria (§6) pass.
- [ ] Tested on a low-end Android device: scrolling stays smooth with marquees, floats and pins.
