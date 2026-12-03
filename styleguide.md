# Design System - Light UI Edition (Tailwind CSS) v2

> Überarbeitete Version des hellen, kalten, professionellen UI-Systems - erweitert um **Floating Bars**, **Barrierefreiheit (WCAG 2.2 AA)**, **SEO- und GEO-Optimierung** sowie eine stärkere **Benutzerfreundlichkeit**. Optimiert für einen **persönlichen Developer-Blog mit Profil**.

---

## 0. Änderungen in v2 (Changelog)

- **Neu:** Floating Navigation Bar (Desktop) + Floating Bottom Bar (Mobile)
- **Neu:** Floating "Back to Top" & "Share" Actions
- **Neu:** Vollständige Barrierefreiheit (WCAG 2.2 AA, Tastatur, Screenreader, `prefers-reduced-motion`)
- **Neu:** SEO-Guidelines (Semantik, Meta, Structured Data, Open Graph)
- **Neu:** GEO-Optimierung (Generative Engine Optimization - für LLMs & AI-Suche)
- **Neu:** Blog-spezifische Komponenten (Article Card, Prose, TOC, Author Bio, Reading Progress)
- **Verbessert:** Fokus-Management, Skip-Links, Tooltip-A11y, größere Touch-Targets

---

## 1. Visuelles Thema & Atmosphäre

Das Designsystem bleibt **hell, kalt und minimalistisch** - professionell, klar, technisch präzise. Basis: **kühler, heller Hintergrund** (`#f8fafc` / `slate-50`) mit **einem Branding-Akzent** in kühlem Blau (`#2563eb` / `blue-600`).

**Kernmerkmale (v2):**

- Helles, kaltes UI mit Slate-Grau und blauem Branding-Akzent
- Tailwind CSS als einzige Styling-Grundlage
- Dark-Mode-Toggle via `dark:`-Klassen
- Runde Radien (`rounded-lg` bis `rounded-2xl`)
- Dezente, weiche Schatten
- Leichte Hover- und Fokus-Animationen (`duration-200`)
- **Floating Bars** für Navigation und Kontext-Aktionen
- **Barrierefrei nach WCAG 2.2 AA** (Kontrast, Tastatur, Fokus, ARIA)
- **SEO- & GEO-optimiert** (Semantik, Structured Data, zitierbare Inhalte)
- Minimalistisch, professionell - kein „Spaß-Design"
- 8px-Grid, großzügige Abstände

---

## 2. Farbpalette & Rollen

| Kategorie       | Rolle              | Farbe                         | Verwendung                          |
| --------------- | ------------------ | ----------------------------- | ----------------------------------- |
| Branding        | Brand Blue         | `blue-600` / `#2563eb`        | CTAs, Links, Fokus, aktive Zustände |
| Branding        | Brand Blue Hover   | `blue-700` / `#1d4ed8`        | Hover                               |
| Branding        | Brand Blue Subtle  | `blue-50` / `#eff6ff`         | Badges, Info-Boxen                  |
| Neutral (Light) | Background         | `slate-50` / `#f8fafc`        | Seitenhintergrund                   |
| Neutral (Light) | Surface            | `#ffffff`                     | Karten, Panels, Inputs              |
| Neutral (Light) | Border Default     | `slate-200` / `#e2e8f0`       | Standardrahmen                      |
| Neutral (Light) | Border Strong      | `slate-300` / `#cbd5e1`       | Fokus-/Hover                        |
| Neutral (Dark)  | Background Dark    | `slate-950` / `#020617`       | Seitenhintergrund                   |
| Neutral (Dark)  | Surface Dark       | `slate-900` / `#0f172a`       | Karten, Panels                      |
| Neutral (Dark)  | Border Dark        | `slate-800` / `#1e293b`       | Standardrahmen                      |
| Neutral (Dark)  | Border Dark Strong | `slate-700` / `#334155`       | Hover/Fokus                         |
| Text            | Text Primary       | `slate-900` / `#0f172a`       | Überschriften, Haupttext            |
| Text            | Text Secondary     | `slate-600` / `#475569`       | Beschreibungen, Labels              |
| Text            | Text Muted         | `slate-400` / `#94a3b8`       | Platzhalter, Meta                   |
| Text            | Text Inverted      | `#ffffff`                     | Text auf Brand Blue                 |
| Funktional      | Success            | `emerald-600` / `#059669`     | Nur bei Bedarf                      |
| Funktional      | Warning            | `amber-500` / `#f59e0b`       | Nur bei Bedarf                      |
| Funktional      | Danger             | `red-600` / `#dc2626`         | Nur bei Bedarf                      |
| Funktional      | Focus Ring         | `blue-500` / `#3b82f6` @ 40 % | Fokusindikator                      |

> **Regel:** Max. **ein Branding-Akzent**. Statusfarben nur bei echtem Bedarf.

### Kontrast-Anforderungen (WCAG 2.2 AA)

| Kombination                         | Mindest-Kontrast | Status                               |
| ----------------------------------- | ---------------- | ------------------------------------ |
| Body-Text (Slate-900 auf Slate-50)  | 4.5:1            | ✅ ~15:1                             |
| Secondary (Slate-600 auf White)     | 4.5:1            | ✅ ~7:1                              |
| Muted (Slate-400 auf White)         | 4.5:1            | ⚠️ nur für Nicht-Essentielles (Meta) |
| Weiß auf Blue-600                   | 4.5:1            | ✅ ~4.6:1                            |
| Fokus-Ring Blue-500/40 auf Slate-50 | 3:1 (UI)         | ✅                                   |

> **Regel:** `slate-400` **niemals** für essenziellen Text. Für Body immer `slate-600`+.

---

## 3. Typografie

### Font Family

- **Display / Headings / Body:** `Inter`, Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`
- **Mono (Code, Badges, Meta):** `JetBrains Mono`, Fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`

### Hierarchie

| Rolle           | Font           | Größe           | Gewicht | Line Height | Tracking |
| --------------- | -------------- | --------------- | ------- | ----------- | -------- |
| Display Hero    | Inter          | 56px (3.5rem)   | 600     | 1.1         | -0.02em  |
| Section Heading | Inter          | 32px (2rem)     | 600     | 1.2         | -0.01em  |
| Subheading      | Inter          | 20px (1.25rem)  | 500     | 1.4         | normal   |
| Body            | Inter          | 16px (1rem)     | 400     | 1.6         | normal   |
| Label / Caption | Inter          | 14px (0.875rem) | 500     | 1.5         | normal   |
| Small / Meta    | Inter          | 12px (0.75rem)  | 400     | 1.5         | normal   |
| Code / Badge    | JetBrains Mono | 12px            | 500     | 1.4         | 0.02em   |

### Barrierefreiheit Typografie

- **Basis-Schriftgröße ≥ 16px** (Body), nie kleiner als 14px für essenziellen Text
- **Zeilenlänge:** 60-75 Zeichen (`max-w-prose` ≈ 65ch) für Lesbarkeit
- **Text-Resize:** Layout funktioniert bei 200 % Zoom ohne horizontales Scrollen
- **Keine Text-als-Bild** - immer echter Text
- **Unterstrichene Links im Fließtext** (nicht nur Farbe als Unterscheidung)

---

## 4. Komponenten

### 4.1 Buttons

**Primary**

```html
<button
    class="
  inline-flex items-center justify-center gap-2
  min-h-11 rounded-lg bg-blue-600 px-5 py-2.5
  text-sm font-medium text-white
  shadow-sm
  transition-all duration-200 ease-out
  hover:bg-blue-700 hover:shadow-md hover:-translate-y-px
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2
  active:translate-y-0 active:shadow-sm
  disabled:opacity-50 disabled:pointer-events-none
"
>
    Get Started
</button>
```

> **A11y:** `min-h-11` (44px) = WCAG 2.5.8 Touch-Target. Fokus immer via `focus-visible`.

**Secondary / Outline**

```html
<button
    class="
  inline-flex items-center justify-center gap-2
  min-h-11 rounded-lg border border-slate-300 bg-white px-5 py-2.5
  text-sm font-medium text-slate-700 shadow-sm
  transition-all duration-200
  hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2
  dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200
  dark:hover:bg-slate-800 dark:hover:border-slate-600
"
>
    Learn More
</button>
```

**Ghost / Text Link**

```html
<a
    href="#"
    class="
  inline-flex items-center rounded-md px-2 py-1 min-h-11
  text-sm font-medium text-slate-600 underline-offset-4
  transition-colors duration-200
  hover:text-blue-600 hover:bg-blue-50 hover:underline
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
  dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-blue-950/40
"
>
    Documentation
</a>
```

### 4.2 Karten & Container

```html
<article
    class="
  rounded-xl border border-slate-200 bg-white p-6
  shadow-sm
  transition-all duration-200
  hover:shadow-md hover:border-slate-300
  dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700
"
>
    ...
</article>
```

### 4.3 Navigation (klassisch, sticky)

```html
<header>
    <a
        href="#main"
        class="
    sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50
    rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white
    focus-visible:ring-2 focus-visible:ring-blue-500/40
  "
        >Zum Inhalt springen</a
    >

    <nav
        aria-label="Hauptnavigation"
        class="
    sticky top-0 z-40 w-full
    border-b border-slate-200 bg-white/80 backdrop-blur
    dark:border-slate-800 dark:bg-slate-950/80
  "
    >
        <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
            <a href="/" class="text-sm font-semibold tracking-tight text-slate-900 dark:text-white"
                >Brand</a
            >
            <div class="flex items-center gap-6">
                <a href="/blog" class="text-sm text-slate-600 hover:text-blue-600 transition-colors"
                    >Blog</a
                >
                <button type="button" class="...primary...">Contact</button>
            </div>
        </div>
    </nav>
</header>
```

---

## 5. Floating Bars (NEU)

Floating Bars sind **schwebende, abgerundete Container** mit `backdrop-blur`, dezentem Schatten und hoher Z-Ebene. Sie ersetzen schwere, volle Leisten und erhöhen die Benutzerfreundlichkeit - besonders auf Blog-Artikeln.

### 5.1 Floating Top Navigation (Desktop)

Schwebt mittig oben, mit Pill-Form und Glas-Effekt. Enthält Logo, Hauptlinks, Theme-Toggle und CTA.

```html
<nav
    aria-label="Hauptnavigation"
    class="
  fixed top-4 left-1/2 z-50 -translate-x-1/2
  hidden md:flex items-center gap-2
  rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-md
  px-3 py-2 shadow-lg
  dark:border-slate-800/80 dark:bg-slate-900/70
"
>
    <a
        href="/"
        class="
    rounded-lg px-3 py-2 text-sm font-semibold text-slate-900
    hover:bg-slate-100 transition-colors
    dark:text-white dark:hover:bg-slate-800
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
  "
        >dev.blog</a
    >

    <span aria-hidden="true" class="h-5 w-px bg-slate-200 dark:bg-slate-700"></span>

    <ul class="flex items-center gap-1" role="list">
        <li>
            <a
                href="/blog"
                aria-current="page"
                class="
      rounded-lg px-3 py-2 text-sm font-medium text-slate-600
      hover:text-blue-600 hover:bg-blue-50 transition-colors
      dark:text-slate-300 dark:hover:text-blue-400 dark:hover:bg-blue-950/40
    "
                >Blog</a
            >
        </li>
        <li><a href="/projects" class="...">Projekte</a></li>
        <li><a href="/about" class="...">Über</a></li>
    </ul>

    <span aria-hidden="true" class="h-5 w-px bg-slate-200 dark:bg-slate-700"></span>

    <button
        type="button"
        onclick="document.documentElement.classList.toggle('dark')"
        aria-label="Dunkelmodus umschalten"
        title="Dunkelmodus umschalten"
        class="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900
           dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
           transition-colors"
    >
        <svg aria-hidden="true" class="h-5 w-5" ...><!-- Sun/Moon --></svg>
    </button>
</nav>
```

> **Hinweis:** Der `main`-Content braucht `pt-24` (Desktop), damit die Floating Bar nichts verdeckt. Auf Mobile entfällt die Top-Bar zugunsten der Bottom-Bar.

### 5.2 Floating Bottom Bar (Mobile)

Ersetzt die klassische Mobile-Navigation. Große Touch-Targets, Icons + Labels, aktive Zustände.

```html
<nav
    aria-label="Mobile Hauptnavigation"
    class="
  fixed bottom-4 left-1/2 z-50 -translate-x-1/2
  flex md:hidden items-center gap-1
  rounded-2xl border border-slate-200/80 bg-white/85 backdrop-blur-md
  px-2 py-2 shadow-lg
  dark:border-slate-800/80 dark:bg-slate-900/85
"
>
    <a
        href="/"
        class="
    flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5
    text-xs font-medium text-slate-600
    min-w-14 min-h-11 justify-center
    hover:bg-slate-100 transition-colors
    dark:text-slate-400 dark:hover:bg-slate-800
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
  "
    >
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
        <span>Home</span>
    </a>
    <a
        href="/blog"
        aria-current="page"
        class="
    flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5
    text-xs font-medium text-blue-600 bg-blue-50
    min-w-14 min-h-11 justify-center
    dark:text-blue-400 dark:bg-blue-950/50
    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
  "
    >
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
        <span>Blog</span>
    </a>
    <!-- ...Projekte, Über, Suche -->
</nav>
```

### 5.3 Floating Action Bar (Artikel - Desktop)

Schwebt rechts mittig, bietet Kontext-Aktionen: **Share, Bookmark, Back-to-Top, TOC**.

```html
<aside
    aria-label="Artikel-Aktionen"
    class="
  fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-2
  lg:flex
  rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-md
  p-1.5 shadow-lg
  dark:border-slate-800 dark:bg-slate-900/80
"
>
    <button
        type="button"
        aria-label="Artikel teilen"
        title="Teilen"
        class="rounded-xl p-2.5 text-slate-600 hover:bg-slate-100 hover:text-blue-600
           dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 transition-colors"
    >
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
    </button>
    <button type="button" aria-label="Artikel merken" title="Merken" class="...">
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
    </button>
    <button
        type="button"
        aria-label="Zum Seitenanfang"
        title="Nach oben"
        onclick="window.scrollTo({top:0,behavior:'smooth'})"
        class="..."
    >
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
    </button>
</aside>
```

### 5.4 Floating Reading Progress (Artikel)

Schwebt als dünner Balken unten auf Artikel-Seiten - dezent, nicht ablenkend.

```html
<div
    aria-hidden="true"
    class="
  fixed bottom-0 left-0 right-0 z-50 h-0.5 bg-slate-200/60 dark:bg-slate-800/60
"
>
    <div
        id="reading-progress"
        class="h-full bg-blue-600 transition-[width] duration-150"
        style="width:0%"
    ></div>
</div>
```

```js
// Reading progress
addEventListener(
    'scroll',
    () => {
        const h = document.documentElement;
        const p = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
        document.getElementById('reading-progress').style.width = `${p}%`;
    },
    { passive: true },
);
```

### Floating-Bar-Regeln

- **Immer abgerundet** (`rounded-2xl`), `backdrop-blur`, `shadow-lg`
- **Z-Ebene:** `z-40` (Content-Actions) bis `z-50` (Haupt-Navigation)
- **Inhalt nie verdecken:** `scroll-margin-top` + `pt` auf Layout-Ebene
- **Alle Floating Bars sind rein navigatorisch** - kein Auto-Hide ohne Nutzer-Aktion
- **A11y:** `aria-label`, `aria-current`, `title` als Tooltip, Fokus-Ring, Touch-Target ≥ 44px
- **Mobile:** maximal eine Bottom-Bar gleichzeitig (kein Konflikt mit Tastatur)

---

## 6. Blog- & Profil-Komponenten (NEU)

### 6.1 Article Card

```html
<article
    class="
  group relative rounded-xl border border-slate-200 bg-white p-6
  shadow-sm transition-all duration-200
  hover:shadow-md hover:border-slate-300
  dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700
"
>
    <p class="font-mono text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">
        <time datetime="2025-03-14">14. März 2025</time> · 8 Min. Lesezeit
    </p>
    <h2 class="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
        <a
            href="/blog/post-slug"
            class="
      before:absolute before:inset-0 before:content-['']
      rounded focus-visible:outline-none
    "
            >Titel des Artikels</a
        >
    </h2>
    <p class="mt-2 text-base text-slate-600 dark:text-slate-400">
        Kurze Zusammenfassung des Artikels - 1-2 Sätze, die den Inhalt präzise beschreiben.
    </p>
    <ul class="mt-4 flex flex-wrap gap-2" role="list" aria-label="Tags">
        <li>
            <span
                class="rounded-md bg-blue-50 px-2 py-0.5 font-mono text-xs text-blue-700
      dark:bg-blue-950/50 dark:text-blue-300"
                >typescript</span
            >
        </li>
    </ul>
</article>
```

> **A11y:** Der `before:`-Overlay-Link macht die ganze Karte klickbar, ohne nested interactive elements - Fokus bleibt eindeutig.

### 6.2 Author Bio (Profil)

```html
<section
    aria-labelledby="author-heading"
    class="
  mt-16 rounded-2xl border border-slate-200 bg-white p-6
  shadow-sm dark:border-slate-800 dark:bg-slate-900
"
>
    <h2 id="author-heading" class="sr-only">Über den Autor</h2>
    <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
        <img
            src="/avatar.jpg"
            alt="Porträt von Max Mustermann"
            width="64"
            height="64"
            class="h-16 w-16 rounded-full object-cover ring-2 ring-white dark:ring-slate-800"
        />
        <div>
            <p class="text-base font-semibold text-slate-900 dark:text-white">Max Mustermann</p>
            <p class="text-sm text-slate-600 dark:text-slate-400">
                Full-Stack Developer · schreibt über TypeScript, DX und Systemdesign.
            </p>
            <a
                href="/about"
                class="mt-1 inline-block text-sm font-medium text-blue-600 underline-offset-4 hover:underline
        dark:text-blue-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 rounded"
            >
                Mehr über mich →
            </a>
        </div>
    </div>
</section>
```

### 6.3 Prose (Artikel-Body)

```html
<article
    class="prose prose-slate max-w-prose
  dark:prose-invert
  prose-headings:font-semibold prose-headings:tracking-tight
  prose-a:text-blue-600 prose-a:underline-offset-4 hover:prose-a:underline
  prose-code:font-mono prose-code:text-sm
  prose-pre:rounded-xl prose-pre:border prose-pre:border-slate-200
  dark:prose-pre:border-slate-800
"
>
    <!-- Inhalt -->
</article>
```

> **A11y:** `max-w-prose` (~65ch) für Lesbarkeit; `prose-invert` im Dark Mode; Link-Unterstreichung nie nur über Farbe.

### 6.4 Table of Contents (TOC)

```html
<nav
    aria-labelledby="toc-heading"
    class="
  rounded-xl border border-slate-200 bg-slate-50 p-4
  dark:border-slate-800 dark:bg-slate-900/50
"
>
    <h2 id="toc-heading" class="text-sm font-semibold text-slate-900 dark:text-white">Inhalt</h2>
    <ol class="mt-2 space-y-1 text-sm">
        <li>
            <a
                href="#section-1"
                class="text-slate-600 hover:text-blue-600 underline-offset-4 hover:underline
      dark:text-slate-400 dark:hover:text-blue-400"
                >Einleitung</a
            >
        </li>
        <!-- ... -->
    </ol>
</nav>
```

---

## 7. Barrierefreiheit (WCAG 2.2 AA) - verbindlich

### 7.1 Grundprinzipien

- **Semantisches HTML:** `<header>`, `<nav>`, `<main>`, `<article>`, `<aside>`, `<footer>`, `<section>` mit `aria-labelledby`
- **Eine `<h1>` pro Seite**, lückenlose Heading-Hierarchie (h1 → h2 → h3)
- **Skip-Link** als erstes fokussierbares Element
- **Sprache** im `<html lang="de">` (bzw. `en`)

### 7.2 Tastatur & Fokus

- **Alle** interaktiven Elemente per Tab erreichbar, in logischer Reihenfolge
- **Sichtbarer Fokus** überall: `focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2`
- **Kein `outline: none`** ohne gleichwertigen Ersatz
- **Fokus-Falle** nur in Modals (mit `inert` auf Rest + Escape zum Schließen)
- **Floating Bars:** `scroll-margin-top` auf Ziel-Anker, damit nichts verdeckt wird

### 7.3 ARIA-Regeln

- **Natives HTML bevorzugen** - ARIA nur wenn nötig
- **`aria-label`** für Icon-Only-Buttons (Theme-Toggle, Share, Back-to-Top)
- **`aria-current="page"`** für aktiven Navigations-Link
- **`aria-expanded`** + `aria-controls` für aufklappbare Elemente
- **`aria-live="polite"`** für Statusmeldungen (z. B. „Artikel geteilt")
- **Dekorative Icons:** `aria-hidden="true"` + `focusable="false"`
- **Tooltips:** nicht nur via `title` - zusätzlich `aria-describedby` auf sichtbares Tooltip-Element

### 7.4 Tooltip (barrierefrei)

```html
<span class="relative inline-block group">
    <button
        type="button"
        aria-describedby="tip-share"
        class="rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800
           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40"
    >
        <svg aria-hidden="true" class="h-5 w-5" ...></svg>
        <span class="sr-only">Teilen</span>
    </button>
    <span
        id="tip-share"
        role="tooltip"
        class="
    pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2
    whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1
    text-xs font-medium text-white opacity-0 shadow-md
    transition-opacity duration-150
    group-hover:opacity-100 group-focus-within:opacity-100
    dark:bg-slate-100 dark:text-slate-900
  "
        >Teilen</span
    >
</span>
```

> Tooltip erscheint bei **Hover und Fokus** (`group-focus-within`).

### 7.5 Bewegung & Präferenzen

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
        scroll-behavior: auto !important;
    }
}
```

### 7.6 Formulare

- **Sichtbare Labels** (kein Placeholder-als-Label)
- **Fehler:** Text + Icon, nicht nur Farbe; `aria-invalid` + `aria-describedby`
- **Pflichtfelder** mit `required` und sichtbarem Hinweis

```html
<label for="email" class="block text-sm font-medium text-slate-700 dark:text-slate-300">
    E-Mail <span class="text-red-600" aria-hidden="true">*</span>
</label>
<input
    id="email"
    name="email"
    type="email"
    required
    aria-describedby="email-help email-error"
    class="mt-1.5 block w-full min-h-11 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5
    text-sm text-slate-900 placeholder:text-slate-400 shadow-sm
    transition-all duration-200
    focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20
    dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
/>
<p id="email-help" class="mt-1 text-xs text-slate-500 dark:text-slate-400">
    Wir nutzen deine E-Mail nur für Antworten.
</p>
<p id="email-error" class="mt-1 hidden text-xs text-red-600" role="alert">
    Bitte gib eine gültige E-Mail-Adresse ein.
</p>
```

### 7.7 Checkliste (WCAG 2.2 AA)

- [ ] Kontrast Text ≥ 4.5:1, UI-Komponenten ≥ 3:1
- [ ] Alle Funktionen per Tastatur bedienbar
- [ ] Fokus sichtbar & logisch
- [ ] `alt`-Texte für alle inhaltstragenden Bilder (dekorative: `alt=""`)
- [ ] Formulare mit Labels & Fehlermeldungen
- [ ] Sprache (`lang`) gesetzt
- [ ] `prefers-reduced-motion` respektiert
- [ ] Touch-Targets ≥ 24×24px (WCAG 2.2), ideal ≥ 44×44px
- [ ] Zoom 200 % ohne Verlust
- [ ] Kein Autoplay mit Ton

---

## 8. SEO-Optimierung

### 8.1 Semantik & Struktur

- **Eine `<h1>`**, sprechende `<title>` (50-60 Zeichen), `<meta name="description">` (150-160 Zeichen)
- **Sprechende URLs:** `/blog/typescript-generics-guide` statt `/p/123`
- **Saubere Heading-Hierarchie**
- **Interne Verlinkung** mit beschreibenden Linktexten (kein „hier klicken")

### 8.2 Meta & Open Graph

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>TypeScript Generics - praxisnaher Guide | Max Mustermann</title>
    <meta
        name="description"
        content="Ein praxisnaher Leitfaden zu TypeScript Generics: Constraints, Infer, Utility Types - mit Code-Beispielen aus echten Projekten."
    />
    <link rel="canonical" href="https://example.com/blog/typescript-generics-guide" />

    <!-- Open Graph -->
    <meta property="og:type" content="article" />
    <meta property="og:title" content="TypeScript Generics - praxisnaher Guide" />
    <meta
        property="og:description"
        content="Constraints, Infer, Utility Types - mit Code-Beispielen."
    />
    <meta property="og:url" content="https://example.com/blog/typescript-generics-guide" />
    <meta property="og:image" content="https://example.com/og/typescript-generics.png" />
    <meta property="og:locale" content="de_DE" />

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />

    <!-- Theme -->
    <meta name="theme-color" content="#2563eb" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#020617" media="(prefers-color-scheme: dark)" />
</head>
```

### 8.3 Structured Data (JSON-LD)

```html
<script type="application/ld+json">
    {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "headline": "TypeScript Generics - praxisnaher Guide",
        "description": "Ein praxisnaher Leitfaden zu TypeScript Generics.",
        "datePublished": "2025-03-14",
        "dateModified": "2025-03-20",
        "author": {
            "@type": "Person",
            "name": "Max Mustermann",
            "url": "https://example.com/about",
            "jobTitle": "Full-Stack Developer",
            "sameAs": [
                "https://github.com/maxmustermann",
                "https://www.linkedin.com/in/maxmustermann"
            ]
        },
        "publisher": { "@type": "Person", "name": "Max Mustermann" },
        "mainEntityOfPage": "https://example.com/blog/typescript-generics-guide",
        "image": "https://example.com/og/typescript-generics.png",
        "keywords": ["TypeScript", "Generics", "Webentwicklung"]
    }
</script>
```

Zusätzlich auf der **Profil-/About-Seite**: `Person`-Schema mit `name`, `jobTitle`, `url`, `sameAs` (GitHub, LinkedIn, Mastodon), `knowsAbout`.

### 8.4 Technisches SEO

- **`sitemap.xml`** + **`robots.txt`**
- **RSS/Atom-Feed** für den Blog
- **`rel="canonical"`** auf jeder Seite
- **Breadcrumb-Schema** (`BreadcrumbList`)
- **Bilder:** `loading="lazy"` (außer Above-the-fold), `width`/`height` gegen CLS, `alt`-Texte
- **Performance:** LCP < 2.5s, CLS < 0.1, INP < 200ms (Core Web Vitals)
- **Font-Preload** für Inter, `font-display: swap`

---

## 9. GEO-Optimierung (Generative Engine Optimization)

Ziel: Inhalte sollen von **LLMs und AI-Suchen** (ChatGPT, Perplexity, Google SGE) korrekt **gefunden, zitiert und zusammengefasst** werden.

### 9.1 Zitierbare Struktur

- **Klare, direkte Antworten** am Anfang von Abschnitten („Answer-first")
- **Kurze, prägnante Definitionen** - je 1-2 Sätze
- **Listen, Tabellen, Code-Blöcke** statt langer Fließtexte
- **Eindeutige Zwischenüberschriften** (Frageformate: „Was sind TypeScript Generics?")
- **Fakten mit Quellen** (Links, Daten, Versionen)

### 9.2 Semantische Klarheit

- **Entitäten benennen:** Personen, Firmen, Technologien explizit ausschreiben (nicht „es")
- **Konsistente Terminologie** (immer „TypeScript", nicht abwechselnd „TS")
- **Kontext:** Wer, was, wann, warum - besonders im ersten Absatz
- **Aktualitäts-Signal:** `dateModified` sichtbar im UI + im Schema

### 9.3 Struktur für AI-Parsing

```html
<article itemscope itemtype="https://schema.org/BlogPosting">
    <header>
        <h1 itemprop="headline">TypeScript Generics - praxisnaher Guide</h1>
        <p class="text-slate-600 dark:text-slate-400" itemprop="description">
            <strong>Kurz:</strong> Generics erlauben typsichere, wiederverwendbare Funktionen und
            Typen in TypeScript - mit Platzhaltern für konkrete Typen.
        </p>
    </header>

    <section aria-labelledby="what-are-generics">
        <h2 id="what-are-generics">Was sind TypeScript Generics?</h2>
        <p>Generics sind Typparameter, die erst bei der Verwendung konkretisiert werden …</p>
    </section>

    <!-- FAQ-Sektion für Featured Snippets & AI-Antworten -->
    <section aria-labelledby="faq">
        <h2 id="faq">Häufige Fragen</h2>
        <details>
            <summary>Wann sollte ich Generics einsetzen?</summary>
            <p>
                Wenn eine Funktion mit mehreren Typen identisch arbeitet und die Beziehung zwischen
                Eingabe und Ausgabe erhalten bleiben soll.
            </p>
        </details>
    </section>
</article>
```

### 9.4 GEO-Best-Practices

- **FAQ-Schema** (`FAQPage`) für häufige Fragen - ideal für AI-Snippets
- **`HowTo`-Schema** für Tutorials
- **Kurze Absätze** (2-4 Sätze), **Aufzählungen** wo sinnvoll
- **Code-Beispiele** in `<pre><code>` mit Sprachangabe (`language-ts`)
- **`<dl>`** für Glossar-/Defininitionen-Listen (z. B. im Profil: Skills, Stack)
- **Eindeutige Autoren-Signatur** (Person-Schema + sichtbarer Author-Block) - stärkt E-E-A-T
- **`dateModified` im UI sichtbar** („Aktualisiert am …")

---

## 10. Layout-Prinzipien

### Abstände (8px-Grid)

- Skala: `4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px`
- Sektion-Padding: `py-16` bis `py-24`
- Karten-Padding: `p-6`
- Stack-Gaps: `gap-4` bis `gap-8`
- **Floating Bars:** `top-4` / `bottom-4` / `right-6`, `p-1.5`-`p-3`

### Container

- Max-Breite: `max-w-6xl` (1152px); Prose: `max-w-prose` (~65ch)
- Horizontal-Padding: `px-6`
- Zentriert mit `mx-auto`
- **Layout-Offset für Floating Bars:** `pt-24` (Desktop), `pb-24` (Mobile) auf `<main>`

### Radien

| Token          | Wert   | Verwendung                                 |
| -------------- | ------ | ------------------------------------------ |
| `rounded-md`   | 6px    | Kleine Badges                              |
| `rounded-lg`   | 8px    | Buttons, Inputs                            |
| `rounded-xl`   | 12px   | Karten, Panels                             |
| `rounded-2xl`  | 16px   | Große Container, **Floating Bars**, Modals |
| `rounded-full` | 9999px | Avatare, Pill-Badges                       |

### Breakpoints

Tailwind-Standard: `sm:640, md:768, lg:1024, xl:1280, 2xl:1536`

---

## 11. Tiefe & Schatten

| Level        | Tailwind                          | Verwendung                         |
| ------------ | --------------------------------- | ---------------------------------- |
| Flat         | kein Shadow                       | Hintergrund, Body                  |
| Surface      | `shadow-sm`                       | Karten, Inputs, Buttons            |
| Elevated     | `shadow-md`                       | Hover-Zustände, Dropdowns          |
| **Floating** | **`shadow-lg` + `backdrop-blur`** | **Floating Bars, Modals, Popover** |
| Focus        | `ring-2 ring-blue-500/40`         | Tastatur-Fokus                     |

**Philosophie:** Tiefe durch **weiche, dezente Schatten**, **abgerundete Ecken** und **sanfte Übergänge** - niemals harte Kanten. Floating Bars nutzen zusätzlich **`backdrop-blur-md`** für den Glas-Effekt.

---

## 12. Dark Mode

Tailwind `dark:`-Klassen, umschaltbar via `class`-Strategie:

```html
<html class="dark" lang="de"></html>
```

```js
// Toggle + Persistenz + System-Präferenz
const root = document.documentElement;
const stored = localStorage.getItem('theme');
if (stored === 'dark' || (!stored && matchMedia('(prefers-color-scheme: dark)').matches)) {
    root.classList.add('dark');
}
document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
        root.classList.toggle('dark');
        localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
    });
});
```

**Regeln:**

- Immer beide Zustände stylen: `bg-white dark:bg-slate-900`
- Brand Blue bleibt (`blue-600` / im Dark `blue-500` für Kontrast)
- Text: `text-slate-900 dark:text-white`
- Borders: `border-slate-200 dark:border-slate-800`
- **Toggle-Button:** `aria-label` + `title` + sichtbarer Fokus-Ring

---

## 13. Animationen & Interaktionen

- **Übergänge:** `transition-all duration-200 ease-out`
- **Buttons:** `hover:-translate-y-px` + Schattenwechsel
- **Links:** `hover:text-blue-600` + Unterstreichung
- **Karten:** `hover:shadow-md`, Border-Aufhellung
- **Fokus:** `ring-2 ring-blue-500/40`
- **Floating Bars:** sanftes Einblenden (`opacity-0 → opacity-100`), kein Bounce
- **`prefers-reduced-motion`** respektieren (siehe 7.5)
- **Kein Bounce, kein Scale-Overkill, keine verspielten Effekte**

---

## 14. Do's & Don'ts

### Do

- Helles, kaltes Slate-Grau (`slate-50` / `slate-950`)
- **Ein** Branding-Akzent: Blue (`blue-600`)
- Runde Radien (`rounded-lg` bis `rounded-2xl`)
- Dezente Schatten (`shadow-sm`, `shadow-md`; Floating: `shadow-lg`)
- Leichte Hover-Animationen (`transition`, `-translate-y-px`)
- **Floating Bars** für Navigation & Kontext-Aktionen (abgerundet, `backdrop-blur`)
- **Tooltips** für alle Icon-Buttons - mit `aria-describedby`
- **Skip-Link** + sichtbarer Fokus überall
- **Semantisches HTML** + ARIA nur wo nötig
- **Structured Data** (JSON-LD) auf allen Seiten
- **Answer-first**-Absätze, FAQ-Sektionen, `dateModified`
- Dark Mode via `dark:`-Klassen
- 8px-Abstände, Inter für alles, JetBrains Mono für Code/Meta
- `prefers-reduced-motion` respektieren

### Don't

- Keine grellen Farben oder mehrere Akzente
- Keine scharfen Kanten (`rounded-none`)
- Keine harten, dunklen Schatten
- Keine übertriebenen Animationen (Bounce, Scale, Rotation)
- Keine verspielten Illustrationen oder Emojis im UI
- Keine uneinheitlichen Radien/Abstände
- Keine Farbverläufe als Dekoration
- Kein Dark Mode ohne Light-Pendant
- **Kein `outline: none`** ohne Ersatz
- **Kein Placeholder als Label**
- **Keine `slate-400`-Farbe für essenziellen Text** (Kontrast)
- **Keine Icon-Only-Buttons ohne `aria-label`**
- **Keine Floating Bars ohne Layout-Offset** (verdecken sonst Content)
- **Kein Autoplay** mit Ton
- **Keine Bilder ohne `alt`** (dekorative: `alt=""`)

---

## 15. Agent Prompt Guide

### Schnellreferenz

- **Brand:** `blue-600` (`#2563eb`), Hover `blue-700`
- **Background Light:** `slate-50` / Surface `white`
- **Background Dark:** `slate-950` / Surface `slate-900`
- **Text:** `slate-900` (Light) / `white` (Dark)
- **Text Secondary:** `slate-600` / `slate-400` (nie für Body)
- **Border:** `slate-200` / `slate-800`
- **Focus Ring:** `ring-2 ring-blue-500/40 ring-offset-2`
- **Floating Bar:** `rounded-2xl bg-white/80 backdrop-blur-md shadow-lg border border-slate-200/80`
- **Touch-Target:** `min-h-11` (44px)

### Beispiel-Prompts

- **Hero:** „Erstelle eine Hero-Sektion mit `bg-slate-50 dark:bg-slate-950`. Headline Inter 56px `font-semibold text-slate-900 dark:text-white`, zentriert. Subtitle 18px `text-slate-600 dark:text-slate-400`, `max-w-prose`. Zwei Buttons: Primary (`rounded-lg bg-blue-600 text-white px-5 py-2.5 min-h-11 shadow-sm hover:bg-blue-700 hover:shadow-md hover:-translate-y-px transition-all duration-200 focus-visible:ring-2 focus-visible:ring-blue-500/40`) und Secondary (Outline). Skip-Link als erstes Element."

- **Floating Top Nav:** „`fixed top-4 left-1/2 -translate-x-1/2 z-50 hidden md:flex items-center gap-2 rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-md px-3 py-2 shadow-lg dark:border-slate-800/80 dark:bg-slate-900/70`. Links mit `aria-current="page"` für aktiv, Theme-Toggle mit `aria-label`, alle Touch-Targets ≥ 44px. `<main>` bekommt `pt-24`."

- **Floating Bottom Bar (Mobile):** „`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex md:hidden gap-1 rounded-2xl border bg-white/85 backdrop-blur-md px-2 py-2 shadow-lg`. Jeder Link `flex flex-col items-center min-w-14 min-h-11 rounded-xl text-xs`, aktiver Zustand `text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/50`. Icons `aria-hidden`, sichtbares Label."

- **Article Card:** „`group relative rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all duration-200 dark:border-slate-800 dark:bg-slate-900`. Titel-Link mit `before:absolute before:inset-0` für ganze Karten-Klickbarkeit. Meta in `font-mono text-xs uppercase`, Tags als Badges."

- **Barrierefreier Tooltip:** „Wrapper `relative inline-block group`. Button mit `aria-describedby="tip-x"`, Icon `aria-hidden`, zusätzlich `<span class="sr-only">`. Tooltip `<span id="tip-x" role="tooltip">` mit `group-hover:opacity-100 group-focus-within:opacity-100`."

- **SEO-Head:** „`<title>` 50-60 Zeichen, `meta description` 150-160 Zeichen, `link rel=canonical`, Open-Graph-Tags, Twitter-Card, `theme-color` für Light/Dark. JSON-LD `BlogPosting` mit `author` als `Person`, `datePublished`, `dateModified`, `mainEntityOfPage`."

- **GEO-Absatz:** „Answer-first: erster Satz beantwortet die Frage direkt. Danach 2-3 Sätze Kontext, dann Liste oder Code. Abschnitt mit `aria-labelledby`, H2 als Frage formuliert. `dateModified` sichtbar im UI."

- **Formular:** „Label 14px `font-medium text-slate-700 dark:text-slate-300`, `for`-Attribut gesetzt. Input `min-h-11 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all`. Fehler mit `role="alert"`, `aria-invalid`, `aria-describedby`."

### Iterations-Guide

1. Immer `slate-50` / `slate-950` als Basis - nie reines Schwarz/Weiß
2. Nur **ein** Akzent: `blue-600`
3. Radien: `rounded-lg` / `rounded-xl` / `rounded-2xl` - nie scharf
4. Schatten: `shadow-sm` → `hover:shadow-md`; Floating: `shadow-lg` + `backdrop-blur-md`
5. Übergänge: `transition-all duration-200 ease-out`
6. Hover: Farbe + Schatten + minimales Anheben
7. Dark Mode: konsequent `dark:`-Klassen
8. **A11y:** Skip-Link, Fokus-Ring, `aria-label` für Icon-Buttons, Touch-Targets ≥ 44px, `prefers-reduced-motion`
9. **SEO:** `<h1>`, `title`, `description`, Canonical, OG, JSON-LD
10. **GEO:** Answer-first, FAQ-Sektion, Entitäten ausschreiben, `dateModified` sichtbar
11. **Floating Bars:** `rounded-2xl`, `backdrop-blur-md`, `shadow-lg`, `z-40`/`z-50`, Layout-Offset
12. Tooltips für alle Icons - mit `aria-describedby`
13. Abstände: 8px-Grid, großzügig aber konsistent
14. Keine verspielten Effekte - professionell, minimalistisch, barrierefrei
