# scroll-driven-animations-showcase

**EN** | [DE](#de)

---

Scroll-driven animations — no JavaScript, no libraries, no build step.  
Just CSS doing things it couldn't do a few years ago.

This is a showcase of native CSS scroll-driven animations using `animation-timeline`. Every effect on the page is driven purely by scroll position — no IntersectionObserver, no `classList.add`, no event listeners. The browser handles all the timing.

Part of the [DevPanicZone](https://github.com/dontdevpanic) series of vanilla CSS experiments.

[![Live Demo](https://img.shields.io/badge/Live-Demo-544caa)](https://dontdevpanic.github.io/scroll-driven-animations-showcase/)

---

## What's in here

| # | Effect | Key property |
|---|--------|-------------|
| 01 | Reveal on scroll — fade, slide, scale, rotate, stagger, word-by-word | `animation-timeline: view(block)` |
| 02 | Parallax — multiple layers at different speeds | `animation-timeline: view(block)` |
| 03 | Color shift — background and text color animate on scroll | `animation-timeline: view(block)` |
| 04 | Counter — numbers count up without JS | `@property` + `counter-reset` |
| 05 | Sticky + morph — element transforms while staying sticky | `animation-timeline: view(block)` |
| 06 | Clip-path reveal — classic text wipe, CSS only | `clip-path: inset()` |
| 07 | Named timeline — one scroll container drives another element | `scroll-timeline-name` |
| 08 | Stacking cards — cards stack and scale as the next slides over | `view-timeline-name` + `exit-crossing` |

---

## File structure

```
scroll-driven-animations-showcase/
├── index.html               (EN)
├── index-de.html            (DE)
├── README.md
└── css/
    ├── style.css
    ├── 01-reveal-on-scroll.css
    ├── 02-parallax.css
    ├── 03-color-shift.css
    ├── 04-counter.css
    ├── 05-sticky-morph-transform.css
    ├── 06-clip-path-reveal.css
    ├── 07-scroll-timeline-name.css
    └── 08-stacking-cards.css
```

---

## How it works

The whole thing boils down to two new CSS properties:

```css
.my-element {
  opacity: 0;
  transform: translateY(70px);
  animation: fade-up linear both;
  animation-timeline: view(block);        /* ties animation to scroll position */
  animation-range: entry 20% cover 45%;  /* when in the scroll timeline to run */
}

@keyframes fade-up {
  to { opacity: 1; transform: translateY(0); }
}
```

`animation-timeline: view(block)` — the animation progress is driven by how far the element has scrolled into the viewport. Every element has its own independent timeline.

`animation-range` — controls *which slice* of the scroll journey runs the animation. `entry` = element entering viewport, `cover` = element fully visible, `exit` = element leaving. The percentages fine-tune exactly when within that phase the animation runs.

No class toggling, no scroll listeners. Assign the class directly to the element, done.

---

## Navigation

Both pages include a numbered dropdown menu (MENU button in the nav) for jumping directly to any section. The nav also includes a DE/EN language switcher and a GitHub link.

---

## Browser support

| Browser | Support |
|---------|---------|
| Chrome | ✅ 115+ |
| Edge | ✅ 115+ |
| Firefox | ⚠️ 110+ (behind flag) |
| Safari | ❌ not yet |

Firefox flag: `layout.css.scroll-driven-animations.enabled`

---

## Production fallback

Wrap in `@supports` so unsupported browsers show elements immediately instead of hiding them forever:

```css
@supports not (animation-timeline: scroll()) {
  .reveal-up,
  .reveal-left,
  .reveal-scale {
    opacity: 1;
    transform: none;
    clip-path: none;
  }
}
```

---

## Accessibility

All animations respect `prefers-reduced-motion: reduce`. Elements are immediately visible, no movement, no clip-path hiding — not as an afterthought, but as part of the base styles.

```css
@media (prefers-reduced-motion: reduce) {
  .reveal-up,
  .reveal-left,
  .reveal-scale,
  .stagger-item,
  .word-reveal span,
  .clip-reveal-block {
    animation: none;
    opacity: 1;
    transform: none;
    clip-path: none;
  }
}
```

---

## Run it

No install, no build step. Clone and open `index.html` in Chrome 115+.

```bash
git clone https://github.com/dontdevpanic/scroll-driven-animations-showcase
```

---

---

<a name="de"></a>

# scroll-driven-animations-showcase

[EN](#) | **DE**

---

Scroll-driven Animations — kein JavaScript, keine Libraries, kein Build-Step.  
Nur CSS, das Dinge kann, die vor ein paar Jahren noch nicht möglich waren.

Ein Showcase nativer CSS Scroll-driven Animations mit `animation-timeline`. Jeder Effekt auf der Seite wird ausschließlich durch die Scroll-Position gesteuert — kein IntersectionObserver, kein `classList.add`, keine Event-Listener. Der Browser übernimmt das gesamte Timing.

Teil der [DevPanicZone](https://github.com/dontdevpanic) Vanilla-CSS-Experimentreihe.

[![Live Demo](https://img.shields.io/badge/Live-Demo-544caa)](https://dontdevpanic.github.io/scroll-driven-animations-showcase/)

---

## Was ist drin

| # | Effekt | Wichtigste Property |
|---|--------|---------------------|
| 01 | Reveal on scroll — fade, slide, scale, rotate, stagger, Wort für Wort | `animation-timeline: view(block)` |
| 02 | Parallax — mehrere Ebenen mit unterschiedlichen Geschwindigkeiten | `animation-timeline: view(block)` |
| 03 | Color shift — Hintergrund- und Textfarbe animieren beim Scrollen | `animation-timeline: view(block)` |
| 04 | Counter — Zahlen zählen hoch, ohne JS | `@property` + `counter-reset` |
| 05 | Sticky + morph — Element transformiert sich während es sticky bleibt | `animation-timeline: view(block)` |
| 06 | Clip-path reveal — klassischer Text-Wipe, nur CSS | `clip-path: inset()` |
| 07 | Named timeline — ein Scroll-Container steuert ein anderes Element | `scroll-timeline-name` |
| 08 | Stacking cards — Karten stapeln und skalieren wenn die nächste drüber scrollt | `view-timeline-name` + `exit-crossing` |

---

## Dateistruktur

```
scroll-driven-animations-showcase/
├── index.html               (EN)
├── index-de.html            (DE)
├── README.md
└── css/
    ├── style.css
    ├── 01-reveal-on-scroll.css
    ├── 02-parallax.css
    ├── 03-color-shift.css
    ├── 04-counter.css
    ├── 05-sticky-morph-transform.css
    ├── 06-clip-path-reveal.css
    ├── 07-scroll-timeline-name.css
    └── 08-stacking-cards.css
```

---

## Wie es funktioniert

Das Ganze läuft auf zwei neuen CSS-Properties hinaus:

```css
.mein-element {
  opacity: 0;
  transform: translateY(70px);
  animation: fade-up linear both;
  animation-timeline: view(block);        /* koppelt Animation an Scroll-Position */
  animation-range: entry 20% cover 45%;  /* wann in der Scroll-Strecke sie läuft */
}

@keyframes fade-up {
  to { opacity: 1; transform: translateY(0); }
}
```

`animation-timeline: view(block)` — der Animationsfortschritt hängt daran, wie weit das Element in den Viewport gescrollt ist. Jedes Element hat seine eigene unabhängige Timeline.

`animation-range` — steuert *welcher Ausschnitt* der Scroll-Strecke die Animation abdeckt. `entry` = Element kommt rein, `cover` = Element vollständig sichtbar, `exit` = Element verlässt den Viewport. Die Prozentwerte bestimmen genau wann innerhalb dieser Phase die Animation läuft.

Kein Klassen-Toggling, keine Scroll-Listener. Klasse direkt aufs Element, fertig.

---

## Navigation

Beide Seiten haben ein nummeriertes Dropdown-Menü (MENU-Button im Nav) um direkt zu einer Section zu springen. Der Nav enthält außerdem einen DE/EN-Sprachumschalter und einen GitHub-Link.

---

## Browser-Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ 115+ |
| Edge | ✅ 115+ |
| Firefox | ⚠️ 110+ (hinter Flag) |
| Safari | ❌ noch nicht |

Firefox-Flag: `layout.css.scroll-driven-animations.enabled`

---

## Fallback für Production

Mit `@supports` absichern, damit Browser ohne Support die Elemente sofort anzeigen statt sie dauerhaft zu verstecken:

```css
@supports not (animation-timeline: scroll()) {
  .reveal-up,
  .reveal-left,
  .reveal-scale {
    opacity: 1;
    transform: none;
    clip-path: none;
  }
}
```

---

## Barrierefreiheit

Alle Animationen respektieren `prefers-reduced-motion: reduce`. Elemente sind sofort sichtbar, keine Bewegung, kein Clip-path-Ausblenden — nicht als Nachgedanke, sondern als Teil der Basis-Styles.

```css
@media (prefers-reduced-motion: reduce) {
  .reveal-up,
  .reveal-left,
  .reveal-scale,
  .stagger-item,
  .word-reveal span,
  .clip-reveal-block {
    animation: none;
    opacity: 1;
    transform: none;
    clip-path: none;
  }
}
```

---

## Starten

Kein Install, kein Build-Step. Klonen und `index.html` in Chrome 115+ öffnen.

```bash
git clone https://github.com/dontdevpanic/scroll-driven-animations-showcase
```