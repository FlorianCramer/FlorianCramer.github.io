(function () {
  "use strict";

  var site = window.SITE;
  if (!site) return;

  var ICONS = {
    moon: '<path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.6a4.8 4.8 0 0 0-1.3-3.3 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.3 2.7 5.2 3 5.2 3a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 3.8 9.6c0 5.1 3.1 6.3 6.1 6.6a3.4 3.4 0 0 0-.9 2.6V22"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    external: '<path d="M7 17 17 7"/><path d="M8 7h9v9"/>',
    arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    arrowDown: '<path d="M12 5v14"/><path d="m6 13 6 6 6-6"/>',
    arrowLeft: '<path d="M19 12H5"/><path d="m11 18-6-6 6-6"/>',
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  };

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        if (attrs[key] == null || attrs[key] === false) return;
        if (key === "className") node.className = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      });
    }
    (children || []).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function icon(name) {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.75");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ICONS[name] || "";
    return svg;
  }

  function hrefFrom(keyOrUrl) {
    if (!keyOrUrl) return "#";
    if (site.links[keyOrUrl]) return site.links[keyOrUrl];
    return keyOrUrl;
  }

  function externalAnchor(href, className, label, iconName) {
    var link = el("a", {
      href: href,
      className: className,
      target: "_blank",
      rel: "noopener noreferrer",
    });
    if (iconName) link.appendChild(icon(iconName));
    link.appendChild(el("span", { text: label }));
    return link;
  }

  function addressLines() {
    var address = site.owner.address || {};
    var lines = [];
    if (address.street) lines.push(address.street);
    var cityLine = [address.postalCode, address.city].filter(Boolean).join(" ");
    if (cityLine) lines.push(cityLine);
    if (address.country) lines.push(address.country);
    return lines;
  }

  function addressComplete() {
    var address = site.owner.address || {};
    return Boolean(address.street && address.postalCode && address.city && address.country);
  }

  function setHead(page) {
    var titles = {
      home: site.meta.title,
      impressum: "Impressum | " + site.owner.name,
      datenschutz: "Datenschutz | " + site.owner.name,
      "not-found": "Seite nicht gefunden | " + site.owner.name,
    };
    var descriptions = {
      home: site.meta.description,
      impressum: "Impressum der Website von " + site.owner.name + ", gehostet über GitHub Pages.",
      datenschutz: "Datenschutzerklärung und KI-Transparenz der Website von " + site.owner.name + ".",
      "not-found": "Die angeforderte Seite existiert nicht.",
    };
    document.title = titles[page] || site.meta.title;
    var description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", descriptions[page] || site.meta.description);
    var canonical = document.querySelector('link[rel="canonical"]');
    var path = page === "home" ? "/" : page === "not-found" ? "/" : "/" + page + "/";
    if (canonical) canonical.setAttribute("href", site.meta.siteUrl + path);
  }

  function renderLogo() {
    return el("a", { href: "/", className: "logo", "aria-label": site.owner.name + " Startseite" }, [
      el("img", {
        className: "logo-avatar",
        src: site.owner.portrait,
        alt: "",
        width: "36",
        height: "36",
      }),
      el("span", { text: site.owner.name }),
    ]);
  }

  function renderThemeButton() {
    return el("button", {
      className: "theme-toggle",
      id: "themeToggle",
      type: "button",
      "aria-label": "Darstellung umschalten",
      title: "Darstellung umschalten",
    }, [
      icon("moon"),
      el("span", { id: "themeLabel", text: "Dunkel" }),
    ]);
  }

  function renderNav(page) {
    var links = el("ul", { className: "nav-links", id: "navLinks", role: "menubar" });
    if (page === "home") {
      site.navigation.forEach(function (item) {
        links.appendChild(el("li", { role: "none" }, [
          el("a", { href: item.href, role: "menuitem", text: item.label }),
        ]));
      });
      links.appendChild(el("li", { role: "none" }, [renderThemeButton()]));
      return el("nav", { className: "navbar", role: "navigation", "aria-label": "Hauptnavigation" }, [
        el("div", { className: "nav-container" }, [
          renderLogo(),
          el("button", {
            className: "hamburger",
            id: "hamburgerBtn",
            type: "button",
            "aria-label": "Menü öffnen oder schließen",
            "aria-expanded": "false",
            title: "Menü",
          }, [el("span"), el("span"), el("span")]),
          links,
        ]),
      ]);
    }

    return el("nav", { className: "navbar", role: "navigation", "aria-label": "Hauptnavigation" }, [
      el("div", { className: "nav-container" }, [
        renderLogo(),
        el("div", { className: "legal-actions" }, [
          el("a", { href: "/", className: "back-link" }, [icon("arrowLeft"), el("span", { text: "Zur Startseite" })]),
          renderThemeButton(),
        ]),
      ]),
    ]);
  }

  function renderHome() {
    var hero = site.hero;
    var facts = el("dl", { className: "fact-list" });
    site.facts.items.forEach(function (item) {
      facts.appendChild(el("div", {}, [
        el("dt", { text: item.term }),
        el("dd", { text: item.detail }),
      ]));
    });

    var skills = el("div", { className: "competency-grid" });
    site.skills.items.forEach(function (item, index) {
      var card = el("article", { className: "competency" }, [
        el("span", { className: "competency-number", text: String(index + 1).padStart(2, "0") }),
        el("h3", { text: item.title }),
        el("p", { text: item.text }),
      ]);
      item.lines.forEach(function (line) {
        card.appendChild(el("div", { className: "skill-line" }, [
          el("span", { text: line.name }),
          el("strong", { text: line.level }),
        ]));
      });
      skills.appendChild(card);
    });

    var timeline = el("div", { className: "timeline" });
    site.timeline.items.forEach(function (item) {
      var body = el("div", {}, [el("h3", { text: item.title })]);
      if (item.meta) body.appendChild(el("p", { className: "meta", text: item.meta }));
      body.appendChild(el("p", { text: item.text }));
      timeline.appendChild(el("article", { className: "timeline-entry" }, [
        el("time", { text: item.time }),
        body,
      ]));
    });

    var channels = el("div", { className: "contact-links" });
    site.contact.channels.forEach(function (channel) {
      var href = channel.type === "email" ? "mailto:" + site.owner.email : hrefFrom(channel.hrefKey);
      var glyph = channel.type === "email" ? "mail" : channel.hrefKey === "linkedin" ? "linkedin" : "github";
      var link = el("a", { className: "contact-link", href: href });
      if (channel.type !== "email") {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.appendChild(icon(glyph));
      link.appendChild(el("span", { text: channel.label }));
      link.appendChild(icon("external"));
      channels.appendChild(link);
    });

    var focus = el("ul", { className: "clean-list" });
    site.project.focus.forEach(function (entry) {
      focus.appendChild(el("li", { text: entry }));
    });
    var tags = el("div", { className: "tag-list" });
    site.project.tech.forEach(function (entry) {
      tags.appendChild(el("span", { text: entry }));
    });

    var githubLink = externalAnchor(hrefFrom(hero.secondary.hrefKey), "btn btn-outline", hero.secondary.label, "github");
    var appLink = externalAnchor(hrefFrom(site.project.primary.hrefKey), "btn btn-primary btn-small", site.project.primary.label, "external");
    var repoLink = externalAnchor(hrefFrom(site.project.secondary.hrefKey), "text-link", site.project.secondary.label, null);
    repoLink.appendChild(icon("arrowRight"));

    return el("main", { id: "inhalt" }, [
      el("section", { className: "hero", id: "profil", "aria-labelledby": "hero-title" }, [
        el("div", { className: "container hero-layout" }, [
          el("div", { className: "hero-copy" }, [
            el("p", { className: "eyebrow", text: hero.eyebrow }),
            el("h1", { id: "hero-title" }, [hero.title, document.createElement("br"), el("span", { text: hero.titleAccent })]),
            el("p", { className: "hero-intro", text: hero.intro }),
            el("div", { className: "hero-actions" }, [
              el("a", { href: hero.primary.href, className: "btn btn-primary" }, [icon("arrowDown"), hero.primary.label]),
              githubLink,
            ]),
          ]),
          el("aside", { className: "hero-aside", "aria-label": "Kurzprofil" }, [
            el("div", { className: "profile-portrait" }, [
              el("img", { src: site.owner.portrait, alt: site.owner.portraitAlt, width: "420", height: "420" }),
            ]),
            el("div", { className: "hero-facts" }, [
              el("div", { className: "fact-label", text: site.facts.label }),
              el("div", { className: "fact-value", text: site.facts.value }),
              el("div", { className: "fact-divider" }),
              facts,
            ]),
          ]),
        ]),
      ]),
      el("section", { className: "section section-bordered", "aria-labelledby": "position-title" }, [
        el("div", { className: "container position-grid" }, [
          el("div", {}, [
            el("p", { className: "eyebrow", text: site.position.eyebrow }),
            el("h2", { id: "position-title", text: site.position.title }),
          ]),
          el("div", { className: "position-copy" }, site.position.paragraphs.map(function (paragraph) {
            return el("p", { text: paragraph });
          })),
        ]),
      ]),
      el("section", { className: "section", id: site.project.id, "aria-labelledby": "openwarn-title" }, [
        el("div", { className: "container" }, [
          el("div", { className: "section-heading split-heading" }, [
            el("div", {}, [
              el("p", { className: "eyebrow", text: site.project.eyebrow }),
              el("h2", { id: "openwarn-title", text: site.project.title }),
            ]),
            el("span", { className: "status-badge" }, [el("span"), site.project.status]),
          ]),
          el("div", { className: "case-study" }, [
            el("div", { className: "case-intro" }, [
              el("p", { className: "lead", text: site.project.lead }),
              el("p", { text: site.project.body }),
              el("div", { className: "case-actions" }, [appLink, repoLink]),
            ]),
            el("div", { className: "case-details" }, [
              el("div", { className: "detail-block" }, [el("h3", { text: site.project.focusTitle }), focus]),
              el("div", { className: "detail-block" }, [el("h3", { text: site.project.techTitle }), tags]),
            ]),
          ]),
          el("p", { className: "project-note" }, [icon("info"), el("span", { text: site.project.note })]),
        ]),
      ]),
      el("section", { className: "section section-soft", id: site.skills.id, "aria-labelledby": "skills-title" }, [
        el("div", { className: "container" }, [
          el("div", { className: "section-heading" }, [
            el("p", { className: "eyebrow", text: site.skills.eyebrow }),
            el("h2", { id: "skills-title", text: site.skills.title }),
            el("p", { className: "section-subhead", text: site.skills.intro }),
          ]),
          skills,
        ]),
      ]),
      el("section", { className: "section", id: site.timeline.id, "aria-labelledby": "weg-title" }, [
        el("div", { className: "container timeline-layout" }, [
          el("div", { className: "section-heading" }, [
            el("p", { className: "eyebrow", text: site.timeline.eyebrow }),
            el("h2", { id: "weg-title", text: site.timeline.title }),
          ]),
          timeline,
        ]),
      ]),
      el("section", { className: "section contact-section", id: site.contact.id, "aria-labelledby": "contact-title" }, [
        el("div", { className: "container contact-layout" }, [
          el("div", {}, [
            el("p", { className: "eyebrow", text: site.contact.eyebrow }),
            el("h2", { id: "contact-title", text: site.contact.title }),
            el("p", { text: site.contact.text }),
          ]),
          channels,
        ]),
      ]),
    ]);
  }

  function section(number, id, title, nodes) {
    return el("section", { id: id, className: "legal-section" }, [
      el("p", { className: "section-number", text: number }),
      el("h2", { text: title }),
    ].concat(nodes));
  }

  function paragraphs(texts) {
    return texts.map(function (text) {
      return el("p", { text: text });
    });
  }

  function bulletList(items) {
    return el("ul", {}, items.map(function (item) {
      return el("li", { text: item });
    }));
  }

  function renderImpressumSections() {
    var lines = addressLines();
    var addressBlock = el("p");
    addressBlock.appendChild(el("strong", { text: site.owner.name }));
    lines.forEach(function (line) {
      addressBlock.appendChild(document.createElement("br"));
      addressBlock.appendChild(document.createTextNode(line));
    });

    var identity = [
      el("h3", { text: "Angaben nach § 5 DDG" }),
      el("p", { text: "Verantwortlich für diese Website ist " + site.owner.name + ". Die Seite ist eine persönliche Portfolio-Präsenz ohne Shop, Nutzerkonto, Formular oder kostenpflichtiges Angebot." }),
      addressBlock,
    ];

    if (!addressComplete()) {
      identity.push(el("div", { className: "address-gap" }, [
        el("strong", { text: "Hinweis zur Anschrift" }),
        el("p", { text: "Eine ladungsfähige Anschrift wird nur nach Anfrage zur Verfügung gestellt." }),
      ]));
    }

    identity.push(el("p", { text: "Es besteht kein Handelsregistereintrag. Eine Umsatzsteuer-Identifikationsnummer nach § 27a UStG ist nicht vergeben. Ein reglementierter Beruf mit Kammer- oder Zulassungspflicht wird über diese Website nicht ausgeübt." }));

    var contactLinks = el("div", { className: "legal-contact" });
    var mail = el("a", { href: "mailto:" + site.owner.email }, [icon("mail"), site.owner.email]);
    contactLinks.appendChild(mail);
    contactLinks.appendChild(externalAnchor(site.links.github, "", "github.com/FlorianCramer", "github"));
    contactLinks.appendChild(externalAnchor(site.links.linkedin, "", "LinkedIn-Profil", "linkedin"));

    return [
      section("01", "anbieter", "Anbieter", identity),
      section("02", "kontakt", "Kontakt", [
        el("p", { text: "Schnelle elektronische Kontaktaufnahme:" }),
        contactLinks,
        site.owner.phone ? el("p", { text: "Telefon: " + site.owner.phone }) : el("p", { text: "Eine Telefonnummer wird nicht vorgehalten. Die E-Mail-Adresse genügt für die unmittelbare Kommunikation." }),
      ]),
      section("03", "haftung-inhalte", "Haftung für Inhalte", paragraphs([
        "Die Inhalte dieser Website wurden sorgfältig erstellt. Für Richtigkeit, Vollständigkeit und Aktualität wird keine Gewähr übernommen.",
        "Für eigene Inhalte bin ich nach den allgemeinen Gesetzen verantwortlich. Eine Pflicht, fremde Informationen fortlaufend zu überwachen, besteht nicht. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben unberührt.",
      ])),
      section("04", "haftung-links", "Haftung für Links", paragraphs([
        "Diese Website verlinkt auf externe Angebote, insbesondere GitHub, LinkedIn und die getrennt betriebene Anwendung OpenWarnDE. Auf deren Inhalte habe ich keinen Einfluss. Für diese Inhalte ist der jeweilige Anbieter verantwortlich.",
        "Bei konkreten Hinweisen auf eine Rechtsverletzung wird der betroffene Link entfernt.",
      ])),
      section("05", "urheberrecht", "Urheberrecht", paragraphs([
        "Texte und das Portrait auf dieser Website unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung oder Verbreitung außerhalb der gesetzlichen Grenzen bedarf der Zustimmung des Rechteinhabers.",
        "Der Quellcode von OpenWarnDE unterliegt der Lizenz des zugehörigen Repositories und nicht automatisch dem Recht an den Texten dieser Portfolio-Seite.",
      ])),
      section("06", "vsbg", "Verbraucherstreitbeilegung", paragraphs([
        "Über diese Website werden keine Verträge mit Verbrauchern geschlossen. Eine Teilnahme an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle findet nicht statt. Eine gesetzliche Teilnahmepflicht nach dem Verbraucherstreitbeilegungsgesetz besteht für dieses Angebot nicht.",
      ])),
    ];
  }

  function renderPrivacySections() {
    var host = site.hosting;
    return [
      section("01", "verantwortlich", "Verantwortlicher", [
        el("p", {}, [
          "Verantwortlicher im Sinne von Art. 4 Nr. 7 DSGVO für die Inhalte und den Betrieb dieser Website ist ",
          el("strong", { text: site.owner.name }),
          ". Kontakt: ",
          el("a", { href: "mailto:" + site.owner.email, text: site.owner.email }),
          ". Weitere Identitätsangaben stehen im ",
          el("a", { href: "/impressum/", text: "Impressum" }),
          ".",
        ]),
        el("p", { text: "Du musst keine personenbezogenen Daten angeben, um die Seite zu lesen. Es gibt kein Konto, kein Formular und keinen Newsletter." }),
      ]),
      section("02", "hosting", "Hosting über GitHub Pages", [
        el("p", {}, [
          "Diese Website ist eine statische Seite und wird ausschließlich über ",
          el("strong", { text: host.product }),
          " von GitHub bereitgestellt.",
        ]),
        el("p", { text: "Beim Abruf verarbeitet GitHub technische Verbindungsdaten, insbesondere die IP-Adresse, nach den eigenen Datenschutzinformationen. Der Seitenbetreiber setzt keine eigene Analyse, Werbung oder Profilbildung ein." }),
        el("p", {}, [
          "Für diese Verarbeitung ist GitHub nach den eigenen Angaben verantwortlich. Maßgeblich ist die ",
          el("a", { href: host.privacyUrl, target: "_blank", rel: "noopener noreferrer", text: "GitHub Privacy Statement" }),
          " sowie der Hinweis zur Datenerhebung in der ",
          el("a", { href: host.pagesUrl, target: "_blank", rel: "noopener noreferrer", text: "Dokumentation zu GitHub Pages" }),
          ".",
        ]),
        el("h3", { text: "Rechtsgrundlage" }),
        el("p", { text: "Die Auslieferung der Seite und die damit verbundene technische Verarbeitung durch den Hoster stützen sich auf Art. 6 Abs. 1 lit. f DSGVO. Berechtigtes Interesse ist der sichere und störungsfreie Betrieb einer statischen Website. Es besteht kein Vertrag über die Website und keine Einwilligung wird dafür eingeholt, weil die Seite ohne optionale Tracker auskommt." }),
      ]),
      section("03", "logfiles", "Verarbeitete technische Daten", [
        el("p", { text: "Der Hoster kann beim Aufruf technische Verbindungsdaten in Sicherheits- und Betriebsprotokollen verarbeiten. Der Seitenbetreiber hat auf diese Protokolle keinen direkten Zugriff und legt dafür keine eigene Speicherdauer fest. Maßgeblich sind die Angaben von GitHub in der Privacy Statement." }),
      ]),
      section("04", "speicherung", "Cookies und lokale Speicherung", [
        el("p", { text: "Diese Website setzt keine Cookies. Es gibt kein Einwilligungsbanner, weil keine nicht notwendigen Speicherzugriffe nach § 25 TDDDG stattfinden, bevor du etwas auswählst." }),
        el("p", { text: "Die helle oder dunkle Darstellung folgt zunächst nur deiner Systemeinstellung und wird dabei nicht gespeichert. Erst wenn du den Schalter in der Navigation benutzt, wird die Auswahl unter dem Schlüssel „theme“ im localStorage deines Browsers abgelegt. Das bleibt auf deinem Gerät, wird nicht an den Server gesendet und dient ausschließlich der von dir gewählten Darstellung. Du kannst den Eintrag in den Browser-Einstellungen löschen." }),
        el("p", { text: "Rechtsgrundlage für diese funktionale Speicherung nach deiner Auswahl ist § 25 Abs. 2 Nr. 2 TDDDG in Verbindung mit Art. 6 Abs. 1 lit. f DSGVO." }),
      ]),
      section("05", "ressourcen", "Schriften, Icons und Drittinhalte", paragraphs([
        "Schriftarten (Inter und JetBrains Mono) liegen lokal im Repository. Beim Laden der Seite wird keine Verbindung zu Google Fonts, Adobe Fonts oder einem Icon-Netzwerk aufgebaut.",
        "Icons sind Teil der Seite und werden nicht von einem CDN nachgeladen. Es werden keine Social-Media-Plugins, keine Kartendienste und keine Analysewerkzeuge eingebettet.",
        "Externe Ziele wie GitHub, LinkedIn oder OpenWarnDE (Firebase Hosting von Google) werden erst aufgerufen, wenn du den jeweiligen Link aktivierst. Ab dann gilt die Datenschutzerklärung des jeweiligen Anbieters. OpenWarnDE ist ein getrenntes Projekt und nicht Bestandteil dieser Portfolio-Website.",
      ])),
      section("06", "drittland", "Übermittlung in Drittländer", [
        el("p", { text: "GitHub kann technische Daten auch außerhalb der Europäischen Union verarbeiten. Einzelheiten zu den hierfür verwendeten Garantien stehen in der Privacy Statement von GitHub. Diese Übermittlung ist eine Folge des gewählten Hostings und kein zusätzliches Tracking dieser Website." }),
      ]),
      section("07", "rechte", "Deine Rechte", [
        el("p", { text: "Gegenüber dem Verantwortlichen stehen dir nach der DSGVO insbesondere zu:" }),
        bulletList([
          "Auskunft über verarbeitete Daten (Art. 15)",
          "Berichtigung (Art. 16)",
          "Löschung (Art. 17)",
          "Einschränkung der Verarbeitung (Art. 18)",
          "Datenübertragbarkeit, soweit anwendbar (Art. 20)",
          "Widerspruch gegen Verarbeitungen auf Grundlage von Art. 6 Abs. 1 lit. f (Art. 21)",
        ]),
        el("p", { text: "Eine Einwilligung wird auf dieser Website nicht eingeholt. Ein Widerruf nach Art. 7 Abs. 3 DSGVO ist deshalb hier gegenstandslos. Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling nach Art. 22 DSGVO statt." }),
        el("p", {}, [
          "Du kannst dich bei einer Datenschutzaufsichtsbehörde beschweren (Art. 77 DSGVO). Zuständig ist die Behörde deines gewöhnlichen Aufenthalts oder des mutmaßlichen Verstoßes. Die Anschriften der Landesbehörden führt der ",
          el("a", { href: site.links.authorityList, target: "_blank", rel: "noopener noreferrer", text: "Bundesbeauftragte für den Datenschutz und die Informationsfreiheit" }),
          ".",
        ]),
        el("p", { text: "Anfragen zum Datenschutz dieser Website richte an " + site.owner.email + ". Anfragen, die allein die Protokolle von GitHub betreffen, kann GitHub als eigener Verantwortlicher direkt beantworten." }),
      ]),
      section("08", "ki", "KI-Transparenz nach der EU-KI-Verordnung", paragraphs([
        "Diese Website ist kein KI-System im Sinne von Art. 3 Nr. 1 der Verordnung (EU) 2024/1689 (KI-Verordnung). Sie liefert fest hinterlegte HTML-, CSS- und JavaScript-Dateien aus und erzeugt beim Besuch keine Inhalte.",
        "Es gibt keine Chatfunktion, keine Bilderkennung, keine biometrische Identifizierung, keine Emotionserkennung und kein Social Scoring. Verbotene Praktiken nach Art. 5 KI-Verordnung werden nicht eingesetzt. Die Seite ist auch kein Hochrisiko-KI-System nach Anhang III.",
        "Gegenüber Besuchern wird kein KI-System betrieben, das mit natürlichen Personen interagiert. Eine Kennzeichnungspflicht nach Art. 50 Abs. 1 KI-Verordnung entsteht dadurch nicht. Die Seite erzeugt keine synthetischen Audio-, Bild- oder Videoinhalte und spielt keine automatisiert erzeugten Texte aus.",
        "Das Portrait ist eine Fotografie einer realen Person und kein Deepfake. Die veröffentlichten Texte verantwortet " + site.owner.name + ". Sie werden nicht als Nachrichten zu Angelegenheiten von öffentlichem Interesse im Sinne von Art. 50 Abs. 4 KI-Verordnung ausgegeben.",
        "Besucherdaten dieser Website werden vom Seitenbetreiber nicht zum Training von KI-Modellen verwendet.",
      ])),
      section("09", "aenderungen", "Änderungen", paragraphs([
        "Diese Hinweise werden angepasst, wenn sich der Betrieb, das Hosting oder die Rechtslage ändert. Maßgeblich ist der im Seitenkopf genannte Stand.",
      ])),
    ];
  }

  function renderLegal(page) {
    var isPrivacy = page === "datenschutz";
    var sections = isPrivacy ? renderPrivacySections() : renderImpressumSections();
    var index = el("aside", { className: "legal-index", "aria-label": "Auf dieser Seite" }, [
      el("p", { text: "Inhalt" }),
    ]);
    sections.forEach(function (block) {
      var heading = block.querySelector("h2");
      index.appendChild(el("a", { href: "#" + block.id, text: heading.textContent }));
    });

    return el("main", { className: "legal-main", id: "inhalt" }, [
      el("div", { className: "container legal-layout" }, [
        el("header", { className: "legal-header" }, [
          el("p", { className: "eyebrow", text: "Rechtliches" }),
          el("h1", {}, isPrivacy
            ? ["Datenschutz &", document.createElement("br"), el("span", { text: "KI-Transparenz" })]
            : ["Impressum"]
          ),
          el("p", {
            text: isPrivacy
              ? "Wie diese statische Website ausgeliefert wird, welche Daten der Hoster sieht und warum hier kein KI-System auf Besucher angewendet wird."
              : "Identität, Kontakt und Verantwortung für diese persönliche Website."
          }),
          el("p", { className: "legal-meta", text: "Stand: " + site.meta.updated }),
        ]),
        el("div", { className: "legal-document" }, [
          index,
          el("div", { className: "legal-content" }, sections),
        ]),
      ]),
    ]);
  }

  function renderNotFound() {
    return el("main", { className: "not-found", id: "inhalt" }, [
      el("div", { className: "container" }, [
        el("p", { className: "eyebrow", text: site.notFound.eyebrow }),
        el("h1", { text: site.notFound.title }),
        el("p", { className: "hero-intro", text: site.notFound.text }),
        el("div", { className: "hero-actions" }, [
          el("a", { href: "/", className: "btn btn-primary", text: "Zur Startseite" }),
          el("a", { href: "/impressum/", className: "btn btn-outline", text: "Impressum" }),
        ]),
      ]),
    ]);
  }

  function renderFooter() {
    var year = new Date().getFullYear();
    return el("footer", {}, [
      el("div", { className: "container footer-inner" }, [
        el("p", { text: "© " + year + " " + site.owner.name }),
        el("div", {}, [
          el("a", { href: "/impressum/", text: "Impressum" }),
          el("a", { href: "/datenschutz/", text: "Datenschutz" }),
          el("a", { href: "/datenschutz/#ki", text: "KI-Transparenz" }),
          el("span", { text: site.footer.note }),
        ]),
      ]),
    ]);
  }

  function currentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function updateThemeButton(theme) {
    var button = document.getElementById("themeToggle");
    if (!button) return;
    var label = document.getElementById("themeLabel");
    button.replaceChild(icon(theme === "dark" ? "sun" : "moon"), button.firstChild);
    if (label) label.textContent = theme === "dark" ? "Hell" : "Dunkel";
    button.title = theme === "dark" ? "Helle Darstellung aktivieren" : "Dunkle Darstellung aktivieren";
  }

  function applyTheme(theme, persist) {
    if (theme === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    if (persist) localStorage.setItem("theme", theme);
    updateThemeButton(theme);
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem("theme"); } catch (error) { saved = null; }
    if (saved === "dark" || saved === "light") applyTheme(saved, false);
    else applyTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light", false);

    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onSystem = function (event) {
      var stored = null;
      try { stored = localStorage.getItem("theme"); } catch (error) { stored = null; }
      if (stored !== "dark" && stored !== "light") applyTheme(event.matches ? "dark" : "light", false);
    };
    if (media.addEventListener) media.addEventListener("change", onSystem);

    var toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
    });
  }

  function initNav() {
    var button = document.getElementById("hamburgerBtn");
    var links = document.getElementById("navLinks");
    if (!button || !links) return;
    button.addEventListener("click", function () {
      var open = links.classList.toggle("active");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("active");
        button.setAttribute("aria-expanded", "false");
      });
    });
  }

  function render() {
    var root = document.getElementById("app");
    if (!root) return;
    var page = root.getAttribute("data-page") || "home";
    setHead(page);
    root.textContent = "";
    var main = page === "impressum" || page === "datenschutz"
      ? renderLegal(page)
      : page === "not-found"
        ? renderNotFound()
        : renderHome();
    root.appendChild(el("a", { href: "#inhalt", className: "skip-link", text: "Zum Inhalt" }));
    root.appendChild(renderNav(page));
    root.appendChild(main);
    root.appendChild(renderFooter());
    initNav();
    initTheme();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
