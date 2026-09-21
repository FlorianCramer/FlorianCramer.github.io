window.SITE = {
  meta: {
    siteUrl: "https://floriancramer.github.io",
    title: "Florian Cramer | Softwareentwicklung und OpenWarnDE",
    description:
      "Portfolio von Florian Cramer: Fachinformatiker für Anwendungsentwicklung, OpenWarnDE-Entwickler und Feuerwehrmitglied.",
    locale: "de_DE",
    updated: "21. September 2026",
  },

  owner: {
    name: "Florian Cramer",
    role: "Fachinformatiker für Anwendungsentwicklung",
    email: "cramerflorian057@gmail.com",
    portrait: "/assets/img/profile.png",
    portraitAlt: "Portrait von Florian Cramer",
    address: {
      street: "",
      postalCode: "",
      city: "",
      country: "Deutschland",
    },
    phone: "",
    vatId: "",
    register: "",
  },

  hosting: {
    product: "GitHub Pages",
    provider: "GitHub, Inc.",
    privacyUrl:
      "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement",
    pagesUrl:
      "https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages",
    dpfUrl: "https://www.dataprivacyframework.gov/",
    dpoEmail: "dpo@github.com",
    privacyEmail: "privacy@github.com",
  },

  links: {
    github: "https://github.com/FlorianCramer",
    openwarnRepo: "https://github.com/FlorianCramer/OpenWarnDE",
    openwarnApp: "https://openwarnde.web.app/",
    linkedin: "https://www.linkedin.com/in/florian-cramer-07727a291/",
    authorityList:
      "https://www.bfdi.bund.de/DE/Service/Anschriften/Laender/Laender-node.html",
  },

  navigation: [
    { label: "Profil", href: "/#profil" },
    { label: "Projekt", href: "/#openwarn" },
    { label: "Kompetenzen", href: "/#kompetenzen" },
    { label: "Werdegang", href: "/#weg" },
    { label: "Kontakt", href: "/#kontakt" },
  ],

  hero: {
    eyebrow: "FIAE-Azubi · Leipzig · seit 2024",
    title: "Software, die Informationen",
    titleAccent: "verständlich nutzbar macht.",
    intro:
      "Ich bin Florian Cramer und entwickle Anwendungen mit Fokus auf Datenbanken, Kartenvisualisierung und klaren digitalen Abläufen. Mein aktuelles Eigenprojekt ist OpenWarnDE.",
    primary: { label: "Projekt ansehen", href: "#openwarn" },
    secondary: { label: "GitHub-Profil", hrefKey: "github" },
  },

  facts: {
    label: "Aktueller Fokus",
    value: "Daten & Softwareentwicklung",
    items: [
      { term: "Ausbildung", detail: "Fachinformatiker für Anwendungsentwicklung" },
      { term: "Praxis", detail: "SQL, PostgreSQL, Unternehmenssoftware" },
      { term: "Eigenprojekt", detail: "OpenWarnDE · Open Source" },
    ],
  },

  position: {
    eyebrow: "Arbeitsweise",
    title: "Technisches Denken mit praktischem Bezug.",
    paragraphs: [
      "Ich arbeite mich strukturiert in komplexe Themen ein, ordne Daten und übersetze Anforderungen in nachvollziehbare Lösungen. Dabei verbinde ich meine Ausbildung in der Softwareentwicklung mit meiner Erfahrung im Feuerwehr- und Katastrophenschutz.",
      "Mein Anspruch: solide Grundlagen, klare Kommunikation und Software, deren Zweck auch außerhalb des Codes verständlich bleibt.",
    ],
  },

  project: {
    id: "openwarn",
    eyebrow: "01 · Fallstudie",
    title: "OpenWarnDE",
    status: "In Entwicklung",
    lead: "Eine Open-Source-Plattform für Warn- und Gefährdungsinformationen mit regionaler Auswertung und Kartenvisualisierung.",
    body: "OpenWarnDE sammelt öffentliche Daten, bereitet sie auf und macht sie in einer webbasierten Oberfläche zugänglich. Das Projekt ist zugleich technische Vertiefung und praktische Auseinandersetzung mit Informationsflüssen im Einsatzumfeld.",
    primary: { label: "Web-App öffnen", hrefKey: "openwarnApp" },
    secondary: { label: "Repository ansehen", hrefKey: "openwarnRepo" },
    focusTitle: "Schwerpunkte",
    focus: [
      "3D-Karten mit MapLibre GL JS",
      "Geodaten und Overpass-Abfragen",
      "Regionale Filter- und Warnlogik",
      "Firebase Hosting und Backend-Konzept",
    ],
    techTitle: "Technologien",
    tech: ["React", "TypeScript", "Python", "MapLibre", "Firebase", "Capacitor"],
    note: "OpenWarnDE ist ein Lern- und Entwicklungsprojekt, keine zertifizierte oder produktiv eingesetzte Einsatzsoftware.",
  },

  skills: {
    id: "kompetenzen",
    eyebrow: "02 · Kompetenzprofil",
    title: "Werkzeuge und Erfahrung",
    intro:
      "Ein realistischer Überblick über die Bereiche, in denen ich heute arbeite und mich gezielt weiterentwickle.",
    items: [
      {
        title: "Daten & Backend",
        text: "SQL, PostgreSQL, Trigger und Datenbanklogik aus der Berufspraxis. Ergänzt durch Python und die Planung von Firebase-Schnittstellen.",
        lines: [
          { name: "SQL / PostgreSQL", level: "Berufspraxis" },
          { name: "Python", level: "Projektpraxis" },
        ],
      },
      {
        title: "Web & Karten",
        text: "Entwicklung von webbasierten Oberflächen mit React und TypeScript sowie Visualisierung von Geodaten mit MapLibre GL JS.",
        lines: [
          { name: "React / TypeScript", level: "Projektpraxis" },
          { name: "HTML / CSS / JavaScript", level: "Grundlagen" },
        ],
      },
      {
        title: "Methodik",
        text: "Strukturierte Problemanalyse, eigenständiges Lernen und ein klarer Blick auf den Anwendungsfall hinter einer technischen Lösung.",
        lines: [
          { name: "Git / Open Source", level: "Projektpraxis" },
          { name: "Linux / APIs", level: "Grundlagen" },
        ],
      },
    ],
  },

  timeline: {
    id: "weg",
    eyebrow: "03 · Werdegang",
    title: "Vom Einsatzgeschehen zur Software.",
    items: [
      {
        time: "seit 08/2024",
        title: "Fachinformatiker für Anwendungsentwicklung",
        meta: "Levelbuild AG · Leipzig",
        text: "Praxisnahe Ausbildung mit Schwerpunkt auf Datenbanken, Backend-Logik und Unternehmenssoftware.",
      },
      {
        time: "seit 2023",
        title: "Aktives Mitglied der Feuerwehr",
        meta: "",
        text: "Erfahrung im Einsatz- und Katastrophenschutz. Dieser praktische Kontext prägt meine Anforderungen an Warninformationen und technische Abläufe.",
      },
      {
        time: "seit 06/2026",
        title: "OpenWarnDE · Eigenprojekt",
        meta: "",
        text: "Selbstständige Vertiefung in TypeScript, React, Python, Geodaten und API-Integration.",
      },
    ],
  },

  contact: {
    id: "kontakt",
    eyebrow: "04 · Kontakt",
    title: "Lass uns über Software sprechen.",
    text: "Für fachlichen Austausch, Fragen zum Projekt oder berufliche Kontakte erreichst du mich über meine Profile.",
    channels: [
      { label: "E-Mail", type: "email" },
      { label: "LinkedIn", hrefKey: "linkedin" },
      { label: "GitHub", hrefKey: "github" },
    ],
  },

  footer: {
    note: "Statische Seite",
  },

  notFound: {
    eyebrow: "404",
    title: "Diese Seite gibt es nicht.",
    text: "Der aufgerufene Pfad ist nicht Teil dieser Website. Zurück zur Startseite oder zu den rechtlichen Angaben.",
  },
};
