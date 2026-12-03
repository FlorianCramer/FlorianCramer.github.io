# Florian Cramer Portfolio

Statische Portfolio-Website ohne Build-Schritt. Das Projekt ist für das Benutzer-Repository `FlorianCramer.github.io` und damit für `https://floriancramer.github.io/` vorbereitet.

## GitHub Pages aktivieren

1. Repository exakt `FlorianCramer.github.io` nennen und den Branch `main` verwenden.
2. Den Projektinhalt in dieses Repository pushen. Dieses lokale Arbeitsverzeichnis enthält aktuell noch keinen Commit.
3. Unter **Settings > Pages** bei **Build and deployment** die Quelle **Deploy from a branch**, Branch `main` und Ordner `/ (root)` auswählen.
4. Nach dem Deployment `https://floriancramer.github.io/` öffnen. Die erste Veröffentlichung kann einige Minuten dauern.

Für ein Benutzer-Repository darf die Adresse nicht mit einem zusätzlichen Repository-Unterpfad ergänzt werden. Die Datei `.nojekyll` verhindert, dass GitHub Pages die statischen Dateien unnötig durch Jekyll verarbeitet.

## Inhalt an einer Stelle ändern

Alle Texte, Links, Profilangaben und Kontaktdaten stehen in [`content/site.js`](content/site.js). Die HTML-Dateien sind nur Hüllen. Nach einer Änderung an `content/site.js` genügt ein Push, es gibt keinen Build.

Die ladungsfähige Postanschrift ist derzeit absichtlich nicht eingetragen. Das Impressum weist deshalb ausdrücklich darauf hin, dass es für einen beruflichen oder geschäftsmäßigen Betrieb ohne diese Angabe nicht vollständig ist. „Adresse auf Anfrage“ ersetzt die Anschrift nicht. Das ist keine Rechtsberatung; vor einer beruflichen Nutzung sollte der Text fachlich geprüft und die Anschrift ergänzt werden.

## Struktur

```text
.
├── index.html                 # Startseite
├── impressum/index.html       # /impressum/
├── datenschutz/index.html     # /datenschutz/ inklusive KI-Transparenz
├── 404.html
├── content/site.js            # einziger inhaltlicher Pflegepunkt
├── assets/css/style.css       # Designsystem aus dem Styleguide, ohne Tailwind-CDN
├── assets/js/app.js           # Darstellung aus content/site.js
├── assets/fonts/              # Inter und JetBrains Mono, lokal
├── assets/img/profile.png
├── styleguide.md
└── .nojekyll
```

## Betrieb und Datenschutz

- Kein Framework und keine Build-Pipeline.
- Schriften und Icons kommen aus dem Repository. Es gibt keine Anfrage an Google Fonts oder ein Icon-CDN.
- Die Darstellung folgt der Systemeinstellung. `localStorage` wird erst geschrieben, wenn der Darstellungs-Schalter benutzt wird.
- Die Datenschutzerklärung beschreibt nur GitHub Pages, lokale Theme-Speicherung und die tatsächlich verlinkten externen Ziele.
- Es gibt auf dieser Seite kein Kontaktformular, keine Analyse, keine Werbung und keinen Newsletter.
