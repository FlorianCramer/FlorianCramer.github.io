# Design System – Light UI Edition (Tailwind CSS)

> Eine vollständig überarbeitete Version des xAI-Inspirationssystems: **helles, kaltes, professionelles UI** mit Tailwind CSS, Dark-Mode-Toggle, runden Formen, dezenten Schatten und leichten Animationen – minimalistisch und branding-fokussiert.

---

## 1. Visuelles Thema & Atmosphäre

Das Designsystem ist **hell, kalt und minimalistisch** – ein professionelles Interface, das Klarheit und technische Präzision ausstrahlt, ohne verspielt zu wirken. Grundlage ist ein **kühler, heller Hintergrund** (`#f8fafc` / `slate-50`) mit einem **einzigen Branding-Akzent** in kühlem Blau (`#2563eb` / `blue-600`). Alles andere bleibt in einer **streng reduzierten Farbpalette** aus Slate-Tönen.

Das UI wirkt **ruhig, aufgeräumt und vertrauenswürdig** – wie ein professionelles SaaS- oder Enterprise-Tool. Statt harter Kanten und brutalistischer Strenge setzt das System auf **abgerundete Ecken, weiche Übergänge und dezente Tiefe**. Animationen sind **subtil und funktional**, niemals dekorativ.

**Kernmerkmale:**
- Helles, kaltes UI mit Slate-Grau und einem blauen Branding-Akzent
- Tailwind CSS als einzige Styling-Grundlage (Utility-First)
- Dark-Mode-Toggle via Tailwind `dark:`-Klassen
- Runde Radien (`rounded-lg` bis `rounded-2xl`) – keine scharfen Kanten
- Dezente, weiche Schatten für Tiefe
- Leichte Hover- und Fokus-Animationen (`transition`, `duration-200`)
- Tooltips für alle interaktiven Elemente
- Minimalistisch, professionell, kein „Spaß-Design"
- Großzügige, aber konsistente Abstände (8px-Grid)

---

## 2. Farbpalette & Rollen

| Kategorie            | Rolle              | Farbe                                    | Verwendung                                                  |
|----------------------|--------------------|------------------------------------------|-------------------------------------------------------------|
| Branding             | Brand Blue         | `blue-600` / `#2563eb`                   | Primärer Akzent für CTAs, Links, Fokus und aktive Zustände. |
| Branding             | Brand Blue Hover   | `blue-700` / `#1d4ed8`                   | Hover-Zustand für primäre Buttons.                          |
| Branding             | Brand Blue Subtle  | `blue-50` / `#eff6ff`                    | Sehr dezente Hintergründe für Badges und Info-Boxen.        |
| Neutral (Light Mode) | Background         | `slate-50` / `#f8fafc`                   | Seitenhintergrund – kühl, hell, nicht reinweiß.             |
| Neutral (Light Mode) | Surface            | `#ffffff`                                | Karten, Panels und Inputs.                                  |
| Neutral (Light Mode) | Border Default     | `slate-200` / `#e2e8f0`                  | Standardrahmen.                                             |
| Neutral (Light Mode) | Border Strong      | `slate-300` / `#cbd5e1`                  | Fokus-/Hover-Rahmen.                                        |
| Neutral (Dark Mode)  | Background Dark    | `slate-950` / `#020617`                  | Seitenhintergrund.                                          |
| Neutral (Dark Mode)  | Surface Dark       | `slate-900` / `#0f172a`                  | Karten und Panels.                                          |
| Neutral (Dark Mode)  | Border Dark        | `slate-800` / `#1e293b`                  | Standardrahmen.                                             |
| Neutral (Dark Mode)  | Border Dark Strong | `slate-700` / `#334155`                  | Hover-/Fokus-Rahmen.                                        |
| Text                 | Text Primary       | `slate-900` / `#0f172a`                  | Überschriften und Haupttext.                                |
| Text                 | Text Secondary     | `slate-600` / `#475569`                  | Beschreibungen und Labels.                                  |
| Text                 | Text Muted         | `slate-400` / `#94a3b8`                  | Platzhalter, Meta und Captions.                             |
| Text                 | Text Inverted      | `#ffffff`                                | Text auf Brand Blue.                                        |
| Funktional           | Success            | `emerald-600` / `#059669`                | Nur wenn inhaltlich nötig.                                  |
| Funktional           | Warning            | `amber-500` / `#f59e0b`                  | Nur wenn inhaltlich nötig.                                  |
| Funktional           | Danger             | `red-600` / `#dc2626`                    | Nur wenn inhaltlich nötig.                                  |
| Funktional           | Focus Ring         | `blue-500` / `#3b82f6` bei 40 % Opazität | Fokusindikator.                                             |

> **Regel:** Maximal **ein Branding-Akzent** (Blue). Statusfarben nur bei echtem funktionalem Bedarf.

---

## 3. Typografie

### Font Family
- **Display / Headings:** `Inter`, Fallback: `system-ui, -apple-system, "Segoe UI", sans-serif`
- **Body:** `Inter`, identisch
- **Mono (Code, Badges, Meta):** `JetBrains Mono`, Fallback: `ui-monospace, SFMono-Regular, Menlo, monospace`

### Hierarchie

| Rolle           | Font           | Größe           | Gewicht | Line Height | Tracking | Transform |
|-----------------|----------------|-----------------|---------|-------------|----------|-----------|
| Display Hero    | Inter          | 56px (3.5rem)   | 600     | 1.1         | -0.02em  | none      |
| Section Heading | Inter          | 32px (2rem)     | 600     | 1.2         | -0.01em  | none      |
| Subheading      | Inter          | 20px (1.25rem)  | 500     | 1.4         | normal   | none      |
| Body            | Inter          | 16px (1rem)     | 400     | 1.6         | normal   | none      |
| Label / Caption | Inter          | 14px (0.875rem) | 500     | 1.5         | normal   | none      |
| Small / Meta    | Inter          | 12px (0.75rem)  | 400     | 1.5         | normal   | none      |
| Code / Badge    | JetBrains Mono | 12px            | 500     | 1.4         | 0.02em   | uppercase |

### Prinzipien
- **Klare Hierarchie statt extremer Größen:** Große Headlines, aber nie größer als nötig – maximale Lesbarkeit.
- **Gewichte 400–600:** Kein Bold-Overkill, kein Light-Gimmick.
- **Sans-Serif für alles Lesbare**, Mono nur für Code, Badges und Meta-Infos.
- **Konsistente Zeilenhöhen:** 1.6 für Body, 1.2 für Headings.

---

## 4. Komponenten

### Buttons

**Primary**
```html
<button class="
  inline-flex items-center justify-center gap-2
  rounded-lg bg-blue-600 px-5 py-2.5
  text-sm font-medium text-white
  shadow-sm
  transition-all duration-200 ease-out
  hover:bg-blue-700 hover:shadow-md hover:-translate-y-px
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40 focus-visible:ring-offset-2
  active:translate-y-0 active:shadow-sm
  disabled:opacity-50 disabled:pointer-events-none
">
  Get Started
</button>
```
- Radius: `rounded-lg` (8px)
- Shadow: `shadow-sm` → `hover:shadow-md`
- Animation: sanftes Anheben (`-translate-y-px`)

**Secondary / Outline**
```html
<button class="
  inline-flex items-center justify-center gap-2
  rounded-lg border border-slate-300 bg-white px-5 py-2.5
  text-sm font-medium text-slate-700
  shadow-sm
  transition-all duration-200
  hover:bg-slate-50 hover:border-slate-400 hover:text-slate-900
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/40
  dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200
  dark:hover:bg-slate-800 dark:hover:border-slate-600
">
  Learn More
</button>
```

**Ghost / Text Link**
```html
<a class="
  rounded-md px-2 py-1
  text-sm font-medium text-slate-600
  transition-colors duration-200
  hover:text-blue-600 hover:bg-blue-50
  dark:text-slate-400 dark:hover:text-blue-400 dark:hover:bg-blue-950/40
">
  Documentation
</a>
```

### Karten & Container
```html
<div class="
  rounded-xl border border-slate-200 bg-white p-6
  shadow-sm
  transition-all duration-200
  hover:shadow-md hover:border-slate-300
  dark:border-slate-800 dark:bg-slate-900
  dark:hover:border-slate-700
">
  ...
</div>
```
- Radius: `rounded-xl` (12px)
- Shadow: `shadow-sm`, Hover: `shadow-md`
- Kein hartes Anheben – nur weiche Schatten

### Navigation
```html
<nav class="
  sticky top-0 z-40 w-full
  border-b border-slate-200 bg-white/80 backdrop-blur
  dark:border-slate-800 dark:bg-slate-950/80
">
  <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
    <span class="text-sm font-semibold tracking-tight text-slate-900 dark:text-white">Brand</span>
    <div class="flex items-center gap-6">
      <a class="text-sm text-slate-600 hover:text-blue-600 transition-colors" href="#">Docs</a>
      <button class="...primary...">Sign in</button>
    </div>
  </div>
</nav>
```

### Badges / Tags
```html
<span class="
  inline-flex items-center rounded-md
  bg-blue-50 px-2 py-0.5
  text-xs font-medium text-blue-700
  dark:bg-blue-950/50 dark:text-blue-300
">
  Beta
</span>
```

### Inputs & Formulare
```html
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
<input class="
  mt-1.5 block w-full rounded-lg
  border border-slate-300 bg-white px-3.5 py-2.5
  text-sm text-slate-900 placeholder:text-slate-400
  shadow-sm
  transition-all duration-200
  focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20
  dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500
" placeholder="you@example.com" />
```

### Tooltips
Tailwind + native `title`-Attribut oder mit `group-hover`:

```html
<div class="relative inline-block group">
  <button class="...">Info</button>
  <span class="
    pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2
    whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1
    text-xs font-medium text-white opacity-0 shadow-md
    transition-opacity duration-150
    group-hover:opacity-100
    dark:bg-slate-100 dark:text-slate-900
  ">
    Weitere Informationen
  </span>
</div>
```

---

## 5. Layout-Prinzipien

### Abstände (8px-Grid)
- Skala: `4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px`
- Sektion-Padding: `py-16` bis `py-24` (64–96px)
- Karten-Padding: `p-6` (24px)
- Stack-Gaps: `gap-4` bis `gap-8`

### Container
- Max-Breite: `max-w-6xl` (1152px)
- Horizontal-Padding: `px-6` (24px)
- Zentriert mit `mx-auto`

### Whitespace
- Großzügig, aber nicht leer – Inhalte atmen, bleiben aber verbunden.
- Vertikaler Rhythmus priorisiert, keine horizontale Überladung.

### Radien
| Token          | Wert   | Verwendung                  |
|----------------|--------|-----------------------------|
| `rounded-md`   | 6px    | Buttons klein, Inputs klein |
| `rounded-lg`   | 8px    | Standard-Buttons, Inputs    |
| `rounded-xl`   | 12px   | Karten, Panels              |
| `rounded-2xl`  | 16px   | Große Container, Modals     |
| `rounded-full` | 9999px | Avatare, Pill-Badges        |

### Breakpoints
Tailwind-Standard: `sm:640, md:768, lg:1024, xl:1280, 2xl:1536`

---

## 6. Tiefe & Schatten

| Level    | Tailwind                  | Verwendung                |
|----------|---------------------------|---------------------------|
| Flat     | kein Shadow               | Hintergrund, Body         |
| Surface  | `shadow-sm`               | Karten, Inputs, Buttons   |
| Elevated | `shadow-md`               | Hover-Zustände, Dropdowns |
| Overlay  | `shadow-lg`               | Modals, Popover           |
| Focus    | `ring-2 ring-blue-500/40` | Tastatur-Fokus            |

**Philosophie:** Tiefe entsteht durch **weiche, dezente Schatten**, **abgerundete Ecken** und **sanfte Übergänge** – niemals durch harte Kanten oder starke Kontraste. Schatten sind immer **niedrig-opak** und **weich** (`shadow-sm`/`shadow-md`).

---

## 7. Dark Mode

Tailwind `dark:`-Klassen, umschaltbar via `class`-Strategie:

```html
<html class="dark">
```
```js
// Toggle
document.documentElement.classList.toggle('dark');
```

**Regeln:**
- Immer beide Zustände stylen: `bg-white dark:bg-slate-900`
- Brand Blue bleibt in beiden Modi gleich (`blue-600` / `blue-500` im Dark Mode für Kontrast)
- Text: `text-slate-900 dark:text-white`
- Borders: `border-slate-200 dark:border-slate-800`

**Dark-Mode-Toggle-Button:**
```html
<button
  onclick="document.documentElement.classList.toggle('dark')"
  class="
    rounded-lg p-2 text-slate-600
    transition-colors duration-200
    hover:bg-slate-100 hover:text-slate-900
    dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white
  "
  title="Dark Mode umschalten"
>
  <!-- Icon -->
</button>
```

---

## 8. Animationen & Interaktionen

- **Übergänge:** Immer `transition-all duration-200 ease-out`
- **Buttons:** sanftes Anheben `hover:-translate-y-px` + Schattenwechsel
- **Links:** Farbwechsel `hover:text-blue-600`
- **Karten:** Schattenwechsel `hover:shadow-md`, Border-Aufhellung
- **Fokus:** `ring-2 ring-blue-500/40` – sichtbar, aber dezent
- **Kein Bounce, kein Scale-Overkill, keine verspielten Effekte**

---

## 9. Do's & Don'ts

### Do
- Helles, kaltes Slate-Grau als Basis (`slate-50` / `slate-900`)
- **Ein** Branding-Akzent: Blue (`blue-600`)
- Runde Radien (`rounded-lg` bis `rounded-2xl`)
- Dezente, weiche Schatten (`shadow-sm`, `shadow-md`)
- Leichte Hover-Animationen (`transition`, `-translate-y-px`)
- Tooltips für alle interaktiven Icons/Buttons
- Dark Mode über `dark:`-Klassen
- Konsistente 8px-Abstände
- Inter für alles, JetBrains Mono nur für Code/Meta

### Don't
- Keine grellen Farben oder mehrere Akzente
- Keine scharfen Kanten (`rounded-none` vermeiden)
- Keine harten, dunklen Schatten
- Keine übertriebenen Animationen (Bounce, Scale, Rotation)
- Keine verspielten Illustrationen oder Emojis im UI
- Keine uneinheitlichen Radien oder Abstände
- Keine Farbverläufe als Dekoration
- Kein Dark Mode ohne Light-Mode-Pendant

---

## 10. Agent Prompt Guide

### Schnellreferenz Farben
- Brand: `blue-600` (`#2563eb`), Hover `blue-700`
- Background Light: `slate-50` / Surface `white`
- Background Dark: `slate-950` / Surface `slate-900`
- Text: `slate-900` (Light) / `white` (Dark)
- Text Secondary: `slate-600` / `slate-400`
- Border: `slate-200` / `slate-800`
- Focus Ring: `ring-2 ring-blue-500/40`

### Beispiel-Prompts
- **Hero:** „Erstelle eine Hero-Sektion mit `bg-slate-50 dark:bg-slate-950`. Headline in Inter 56px font-semibold `text-slate-900 dark:text-white`, zentriert. Subtitle 18px `text-slate-600 dark:text-slate-400`, max-w-2xl. Zwei Buttons: Primary (`rounded-lg bg-blue-600 text-white px-5 py-2.5 shadow-sm hover:bg-blue-700 hover:shadow-md hover:-translate-y-px transition-all duration-200`) und Secondary (Outline mit `border border-slate-300 bg-white hover:bg-slate-50`)."
- **Karte:** „`rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 dark:border-slate-800 dark:bg-slate-900`. Titel Inter 20px font-semibold, Body 16px `text-slate-600 dark:text-slate-400`. Mit Tooltip am Info-Icon."
- **Formular:** „Label 14px font-medium `text-slate-700 dark:text-slate-300`. Input `rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200`."
- **Dark-Mode-Toggle:** „Button mit `rounded-lg p-2 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors`, Icon wechselt zwischen Sun/Moon, `title`-Attribut als Tooltip."

### Iterations-Guide
1. Immer `slate-50` / `slate-950` als Basis – nie reines Schwarz/Weiß
2. Nur **ein** Akzent: `blue-600`
3. Radien: `rounded-lg` / `rounded-xl` – nie scharf
4. Schatten: `shadow-sm` → `hover:shadow-md` – immer weich
5. Übergänge: `transition-all duration-200 ease-out`
6. Hover: Farbe + Schatten + minimales Anheben
7. Dark Mode: konsequent `dark:`-Klassen
8. Tooltips für alle Icons und unklare Aktionen
9. Abstände: 8px-Grid, großzügig aber konsistent
10. Keine verspielten Effekte – professionell und minimalistisch