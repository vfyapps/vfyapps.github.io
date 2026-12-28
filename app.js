(() => {
  "use strict";

  const GITHUB_OWNER = "vfyapps";
  const UPDATED_DAYS = 14;            // zo lang toont een app het label "Bijgewerkt"
  const CACHE_MS = 6 * 60 * 60 * 1000; // GitHub hooguit eens per 6 uur bevragen
  const LANGS = ["nl", "de", "fr"];
  const LOCALES = { nl: "nl-NL", de: "de-DE", fr: "fr-FR" };

  // Alle vaste teksten van de pagina. Woorden tussen { } worden ingevuld.
  const TEXT = {
    nl: {
      pageTitle: "Apps · Villa for You",
      title: "Welke tool heb je nodig?",
      searchLabel: "Zoek een app",
      placeholder: "Zoek, bijvoorbeeld plattegrond…",
      skip: "Naar de apps",
      theme: "Wissel tussen licht en donker",
      language: "Taal",
      navLabel: "Onderdelen",
      home: "Ontdek",
      favorites: "Favorieten",
      departments: "Afdelingen",
      department: "Afdeling",
      featured: "Uitgelicht",
      results: "Zoekresultaten",
      open: "Open",
      openApp: "Open {name}",
      moreInfo: "Meer info",
      detailsOf: "Bekijk {name}",
      seeAll: "Toon alles",
      close: "Sluit",
      count: "{n} apps",
      countOne: "1 app",
      found: "{n} van {total} apps · Enter opent {name}",
      noneFound: "Geen apps gevonden",
      noResultsTitle: "Geen app gevonden voor \"{q}\"",
      noResultsText: "Probeer een ander woord, of bekijk alle apps.",
      showAll: "Toon alle apps",
      emptyDeptTitle: "Voor {dept} staan er nog geen apps",
      emptyDeptText: "Nieuwe apps verschijnen hier zodra ze live zijn.",
      noFavsTitle: "Je hebt nog geen favorieten",
      noFavsText: "Klik op de ster bij een app om hem hier te bewaren.",
      emptyTitle: "Er staan nog geen apps in de lijst",
      emptyText: "Voeg een app toe in apps.json.",
      errorTitle: "De lijst met apps laadt niet",
      errorText: "Controleer je internetverbinding en laad de lijst opnieuw.",
      retry: "Laad opnieuw",
      loading: "Apps laden",
      updated: "Bijgewerkt {date}",
      lastUpdated: "Laatst bijgewerkt",
      forWho: "Voor wie",
      everyone: "Iedereen",
      onlyFor: "Alleen voor {team}",
      addFav: "Zet {name} bij favorieten",
      removeFav: "Haal {name} uit favorieten",
      footer: "Interne tools van Villa for You",
    },
    de: {
      pageTitle: "Apps · Villa for You",
      title: "Welches Tool brauchst du?",
      searchLabel: "App suchen",
      placeholder: "Suche, zum Beispiel Grundriss…",
      skip: "Zu den Apps",
      theme: "Zwischen hell und dunkel wechseln",
      language: "Sprache",
      navLabel: "Bereiche",
      home: "Entdecken",
      favorites: "Favoriten",
      departments: "Abteilungen",
      department: "Abteilung",
      featured: "Empfohlen",
      results: "Suchergebnisse",
      open: "Öffnen",
      openApp: "{name} öffnen",
      moreInfo: "Mehr Infos",
      detailsOf: "{name} ansehen",
      seeAll: "Alle anzeigen",
      close: "Schließen",
      count: "{n} Apps",
      countOne: "1 App",
      found: "{n} von {total} Apps · Enter öffnet {name}",
      noneFound: "Keine Apps gefunden",
      noResultsTitle: "Keine App gefunden für „{q}“",
      noResultsText: "Versuch ein anderes Wort oder sieh dir alle Apps an.",
      showAll: "Alle Apps anzeigen",
      emptyDeptTitle: "Für {dept} gibt es noch keine Apps",
      emptyDeptText: "Neue Apps erscheinen hier, sobald sie live sind.",
      noFavsTitle: "Du hast noch keine Favoriten",
      noFavsText: "Klick bei einer App auf den Stern, um sie hier zu speichern.",
      emptyTitle: "Die Liste enthält noch keine Apps",
      emptyText: "Füge eine App in apps.json hinzu.",
      errorTitle: "Die App-Liste lädt nicht",
      errorText: "Prüfe deine Internetverbindung und lade die Liste neu.",
      retry: "Neu laden",
      loading: "Apps werden geladen",
      updated: "Aktualisiert {date}",
      lastUpdated: "Zuletzt aktualisiert",
      forWho: "Für wen",
      everyone: "Alle",
      onlyFor: "Nur für {team}",
      addFav: "{name} zu den Favoriten hinzufügen",
      removeFav: "{name} aus den Favoriten entfernen",
      footer: "Interne Tools von Villa for You",
    },
    fr: {
      pageTitle: "Apps · Villa for You",
      title: "De quel outil as-tu besoin ?",
      searchLabel: "Chercher une app",
      placeholder: "Cherche, par exemple plan…",
      skip: "Aller aux apps",
      theme: "Basculer entre clair et sombre",
      language: "Langue",
      navLabel: "Rubriques",
      home: "Découvrir",
      favorites: "Favoris",
      departments: "Services",
      department: "Service",
      featured: "À la une",
      results: "Résultats de recherche",
      open: "Ouvrir",
      openApp: "Ouvrir {name}",
      moreInfo: "En savoir plus",
      detailsOf: "Voir {name}",
      seeAll: "Tout afficher",
      close: "Fermer",
      count: "{n} apps",
      countOne: "1 app",
      found: "{n} sur {total} apps · Entrée ouvre {name}",
      noneFound: "Aucune app trouvée",
      noResultsTitle: "Aucune app trouvée pour « {q} »",
      noResultsText: "Essaie un autre mot ou affiche toutes les apps.",
      showAll: "Afficher toutes les apps",
      emptyDeptTitle: "Pas encore d'apps pour {dept}",
      emptyDeptText: "Les nouvelles apps apparaissent ici dès qu'elles sont en ligne.",
      noFavsTitle: "Tu n'as pas encore de favoris",
      noFavsText: "Clique sur l'étoile d'une app pour la garder ici.",
      emptyTitle: "La liste ne contient pas encore d'apps",
      emptyText: "Ajoute une app dans apps.json.",
      errorTitle: "La liste des apps ne se charge pas",
      errorText: "Vérifie ta connexion internet et recharge la liste.",
      retry: "Recharger",
      loading: "Chargement des apps",
      updated: "Mis à jour le {date}",
      lastUpdated: "Dernière mise à jour",
      forWho: "Pour qui",
      everyone: "Tout le monde",
      onlyFor: "Réservé à {team}",
      addFav: "Ajouter {name} aux favoris",
      removeFav: "Retirer {name} des favoris",
      footer: "Outils internes de Villa for You",
    },
  };

  const ICONS = {
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    trend: '<path d="m3 7 6 6 4-4 8 8"/><path d="M21 11v6h-6"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"/><circle cx="12" cy="13" r="3.5"/>',
    sparkles: '<path d="m11 4 1.7 4.3L17 10l-4.3 1.7L11 16l-1.7-4.3L5 10l4.3-1.7L11 4Z"/><path d="m18.5 15 .8 1.7 1.7.8-1.7.8-.8 1.7-.8-1.7-1.7-.8 1.7-.8.8-1.7Z"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    floorplan: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M3 12h7M14 12h7M12 3v5M12 16v5"/>',
    app: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5Z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
  };

  const root = document.getElementById("apps");
  const nav = document.getElementById("nav");
  const input = document.getElementById("q");
  const status = document.getElementById("status");
  const hint = document.getElementById("key-hint");
  const sheet = document.getElementById("detail");
  const params = new URLSearchParams(location.search);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let data = null;       // inhoud van apps.json
  let failed = false;    // apps.json kon niet geladen worden
  let pushedAt = {};     // repo-naam → datum van laatste wijziging
  let favs = new Set(readStore("vfyapps:favs", []));
  let view = params.get("dept") || (params.get("view") === "favs" ? "favs" : "home"); // "home", "favs" of een afdeling
  let openApp = params.get("app") || "";     // app waarvan het detailvenster open staat
  let langChosen = LANGS.includes(params.get("lang")); // taal staat alleen in de link als iemand hem koos
  let lang = pickLanguage();
  let named = new Set(); // apps die in deze render al een bewegingsnaam kregen

  // ── Hulpjes ───────────────────────────────────────────────

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* privémodus: dan onthouden we het niet */ }
  }

  // Volgorde: taal uit de link, dan de eerder gekozen taal, dan de taal van de browser, anders Nederlands.
  function pickLanguage() {
    const candidates = [params.get("lang"), readStore("vfyapps:lang", null), ...(navigator.languages || [navigator.language])];
    for (const candidate of candidates) {
      const code = String(candidate || "").slice(0, 2).toLowerCase();
      if (LANGS.includes(code)) return code;
    }
    return "nl";
  }

  function t(key, values = {}) {
    return (TEXT[lang][key] || TEXT.nl[key] || key).replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
  }

  // Een veld in apps.json is gewone tekst, of een tekst per taal: { "nl": …, "de": …, "fr": … }.
  function tr(value) {
    if (value == null) return "";
    return typeof value === "string" ? value : value[lang] || value.nl || Object.values(value)[0] || "";
  }

  function allTexts(value) {
    return value == null ? [] : typeof value === "string" ? [value] : Object.values(value);
  }

  function countLabel(n) {
    return n === 1 ? t("countOne") : t("count", { n });
  }

  function formatDate(date, options) {
    return new Intl.DateTimeFormat(LOCALES[lang], options).format(date);
  }

  function deptOf(app) {
    return data.departments.find((d) => d.id === app.department);
  }

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (v == null || v === false) continue;
      if (k === "class") node.className = v;
      else if (k === "style") node.style.cssText = v;
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? "" : v);
    }
    node.append(...children.flat().filter((c) => c != null && c !== false));
    return node;
  }

  function icon(name) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML = ICONS[name] || ICONS.app; // alleen vaste tekst uit ICONS hierboven
    return svg;
  }

  // Kleine letters en zonder accenten, zodat "foto's" en "fotos" allebei werken.
  function norm(text) {
    return String(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  // Zoekt in alle talen tegelijk: "plattegrond" werkt dus ook als de pagina op Duits staat.
  function matches(app, query) {
    const hay = norm([
      ...allTexts(app.name),
      ...allTexts(app.description),
      ...allTexts(app.audience),
      ...allTexts(deptOf(app)?.name),
      ...(app.keywords || []),
    ].join(" "));
    return norm(query).split(/\s+/).filter(Boolean).every((word) => hay.includes(word));
  }

  // Apps voor één team (veld "audience") komen altijd na de apps voor iedereen.
  function teamLast(apps) {
    return [...apps.filter((a) => !a.audience), ...apps.filter((a) => a.audience)];
  }

  // Voert een wijziging uit en laat kaarten naar hun nieuwe plek glijden als de browser dat kan.
  function smooth(change) {
    if (!document.startViewTransition || reduceMotion.matches) { change(); return; }
    let done = false;
    const run = () => { if (!done) { done = true; change(); } };
    const transition = document.startViewTransition(run);
    // Een overgeslagen beweging is geen fout: de wijziging zelf is dan al uitgevoerd.
    transition.ready.catch(() => {});
    transition.finished.catch(() => {});
    // Vangnet: start de beweging niet op tijd (tabblad op de achtergrond), voer de wijziging dan direct uit.
    setTimeout(() => { if (!done) { transition.skipTransition(); run(); } }, 250);
  }

  // ── Bouwstenen ────────────────────────────────────────────

  function starButton(app) {
    const isFav = favs.has(app.id);
    return el("button", {
      type: "button",
      class: "star",
      "aria-pressed": String(isFav),
      "aria-label": t(isFav ? "removeFav" : "addFav", { name: tr(app.name) }),
      onclick: () => toggleFav(app.id),
    }, icon("star"));
  }

  function openLink(app, className = "open") {
    return el("a", {
      class: className,
      href: app.url,
      target: "_blank",
      rel: "noopener",
      "aria-label": t("openApp", { name: tr(app.name) }),
    }, t("open"));
  }

  function shot(app, eager) {
    if (!app.image) return el("span", { class: "shot-fallback" }, icon(app.icon));
    return el("img", { src: app.image, alt: "", width: "1280", height: "800", loading: eager ? "eager" : "lazy", decoding: "async" });
  }

  function badges(app) {
    const list = [];
    const pushed = pushedAt[app.repo];
    if (pushed && Date.now() - pushed.getTime() < UPDATED_DAYS * 864e5) {
      list.push(el("span", { class: "badge is-info" }, t("updated", { date: formatDate(pushed, { day: "numeric", month: "short" }) })));
    }
    if (app.audience) list.push(el("span", { class: "badge" }, t("onlyFor", { team: tr(app.audience) })));
    return list;
  }

  // Elke app krijgt één keer per scherm een naam, zodat de browser de kaart kan laten verschuiven.
  function moveName(app) {
    if (named.has(app.id)) return null;
    named.add(app.id);
    return `view-transition-name: app-${CSS.escape(app.id)}`;
  }

  function card(app, firstId) {
    const description = tr(app.description);
    const classes = ["card", app.audience && "is-team", app.id === firstId && "is-first"].filter(Boolean).join(" ");
    return el("li", {},
      el("article", { class: classes, style: moveName(app), "data-app": app.id },
        el("div", { class: "shot" }, shot(app)),
        el("div", { class: "card-main" },
          el("span", { class: "app-icon" }, icon(app.icon)),
          el("div", { class: "card-text" },
            el("h3", { class: "card-title" },
              el("button", { type: "button", class: "card-open", onclick: () => showDetail(app.id) }, tr(app.name))),
            el("p", { class: "card-desc" }, description))),
        el("div", { class: "card-foot" },
          el("div", { class: "card-meta" }, badges(app)),
          openLink(app)),
        starButton(app)));
  }

  // De grote kaart bovenaan "Ontdek".
  function hero(app) {
    return el("article", { class: "hero", "data-app": app.id },
      el("div", { class: "hero-text" },
        el("p", { class: "eyebrow" }, t("featured")),
        el("h2", {}, tr(app.name)),
        el("p", { class: "hero-desc" }, tr(app.description)),
        el("div", { class: "hero-actions" },
          openLink(app, "btn"),
          el("button", { type: "button", class: "btn is-secondary", onclick: () => showDetail(app.id) }, t("moreInfo")),
          starButton(app))),
      el("div", { class: "hero-shot" }, shot(app, true)));
  }

  // Compacte regel, gebruikt voor favorieten op "Ontdek".
  function row(app) {
    return el("li", {},
      el("article", { class: "row", "data-app": app.id },
        el("span", { class: "app-icon" }, icon(app.icon)),
        el("div", { class: "row-text" },
          el("h3", { class: "row-title" },
            el("button", { type: "button", class: "card-open", onclick: () => showDetail(app.id) }, tr(app.name))),
          el("p", { class: "row-sub" }, tr(deptOf(app)?.name))),
        openLink(app)));
  }

  function section(title, body, action) {
    return el("section", { class: "group" },
      el("div", { class: "group-head" }, el("h2", {}, title), action),
      body);
  }

  function grid(apps, firstId) {
    return el("ul", { class: "grid" }, teamLast(apps).map((a) => card(a, firstId)));
  }

  function state(title, text, buttonLabel, onClick) {
    return el("section", { class: "state" },
      el("h2", {}, title),
      el("p", {}, text),
      buttonLabel && el("button", { type: "button", class: "btn", onclick: onClick }, buttonLabel));
  }

  // ── Weergave ──────────────────────────────────────────────

  function setHead(eyebrow, title, statusText) {
    document.getElementById("eyebrow").textContent = eyebrow;
    document.getElementById("title").textContent = title;
    status.textContent = statusText;
  }

  function renderStatic() {
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    document.getElementById("q-label").textContent = t("searchLabel");
    document.getElementById("skip").textContent = t("skip");
    document.getElementById("footer").textContent = t("footer");
    document.getElementById("theme-toggle").setAttribute("aria-label", t("theme"));
    document.getElementById("lang").setAttribute("aria-label", t("language"));
    nav.setAttribute("aria-label", t("navLabel"));
    input.placeholder = t("placeholder");
    for (const button of document.querySelectorAll("#lang button")) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === lang));
    }
  }

  function renderNav() {
    if (!data) { nav.replaceChildren(); return; }
    const searching = input.value.trim() !== "";
    const item = (id, label, count, glyph) => el("button", {
      type: "button",
      class: count === 0 ? "nav-item is-empty" : "nav-item",
      "aria-current": view === id && !searching ? "page" : null,
      onclick: () => selectView(id),
    }, glyph && icon(glyph), el("span", { class: "nav-label" }, label), count != null && el("span", { class: "nav-count" }, String(count)));

    nav.replaceChildren(
      el("div", { class: "nav-group" },
        item("home", t("home"), null, "app"),
        item("favs", t("favorites"), favs.size ? [...favs].filter((id) => data.apps.some((a) => a.id === id)).length : null, "star")),
      el("p", { class: "nav-heading" }, t("departments")),
      el("div", { class: "nav-group" },
        data.departments.map((d) => item(d.id, tr(d.name), data.apps.filter((a) => a.department === d.id).length))));
  }

  function renderLoading() {
    setHead("", t("title"), "");
    root.replaceChildren(el("section", { class: "group", "aria-busy": "true" },
      el("p", { class: "sr-only" }, t("loading")),
      el("div", { class: "skeleton is-hero" }),
      el("ul", { class: "grid" }, Array.from({ length: 3 }, () => el("li", { class: "skeleton" })))));
  }

  function render() {
    named = new Set();
    renderStatic();
    renderNav();
    if (failed) {
      setHead("", t("title"), "");
      root.replaceChildren(state(t("errorTitle"), t("errorText"), t("retry"), load));
      return;
    }
    if (!data) return;

    const query = input.value.trim();
    hint.hidden = query !== "";

    // Zoeken gaat altijd over alle afdelingen.
    if (query) {
      const found = teamLast(data.apps.filter((a) => matches(a, query)));
      if (!found.length) {
        setHead(t("results"), `“${query}”`, t("noneFound"));
        root.replaceChildren(state(t("noResultsTitle", { q: query }), t("noResultsText"), t("showAll"), clearSearch));
        return;
      }
      setHead(t("results"), `“${query}”`, t("found", { n: found.length, total: data.apps.length, name: tr(found[0].name) }));
      root.replaceChildren(grid(found, found[0].id));
      return;
    }

    if (view === "favs") {
      const apps = data.apps.filter((a) => favs.has(a.id));
      setHead("", t("favorites"), countLabel(apps.length));
      root.replaceChildren(apps.length
        ? grid(apps)
        : state(t("noFavsTitle"), t("noFavsText"), t("showAll"), () => selectView("home")));
      return;
    }

    const chosen = data.departments.find((d) => d.id === view);
    if (chosen) {
      const apps = data.apps.filter((a) => a.department === chosen.id);
      setHead(t("department"), tr(chosen.name), countLabel(apps.length));
      root.replaceChildren(apps.length
        ? grid(apps)
        : state(t("emptyDeptTitle", { dept: tr(chosen.name) }), t("emptyDeptText"), t("showAll"), () => selectView("home")));
      return;
    }

    // Ontdek: uitgelichte app, favorieten, daarna per afdeling.
    view = "home";
    setHead(formatDate(new Date(), { weekday: "long", day: "numeric", month: "long" }), t("title"), countLabel(data.apps.length));
    if (!data.apps.length) {
      root.replaceChildren(state(t("emptyTitle"), t("emptyText")));
      return;
    }
    const sections = [];
    const featured = data.apps.find((a) => a.id === data.featured) || data.apps[0];
    sections.push(hero(featured));

    const favApps = data.apps.filter((a) => favs.has(a.id));
    if (favApps.length) {
      sections.push(section(t("favorites"), el("ul", { class: "rows" }, favApps.map(row))));
    }
    for (const d of data.departments) {
      const apps = data.apps.filter((a) => a.department === d.id);
      if (!apps.length) continue;
      sections.push(section(tr(d.name), grid(apps),
        el("button", { type: "button", class: "link", onclick: () => selectView(d.id) }, t("seeAll"))));
    }
    root.replaceChildren(...sections);
  }

  // ── Detailvenster ─────────────────────────────────────────

  function renderDetail() {
    const app = data?.apps.find((a) => a.id === openApp);
    if (!app) return false;
    const pushed = pushedAt[app.repo];
    const fact = (label, value) => el("div", { class: "fact" }, el("dt", {}, label), el("dd", {}, value));

    sheet.replaceChildren(
      el("button", { type: "button", class: "icon-btn sheet-close", "aria-label": t("close"), onclick: () => sheet.close() }, icon("close")),
      el("div", { class: "sheet-shot" }, shot(app, true)),
      el("div", { class: "sheet-body" },
        el("div", { class: "sheet-head" },
          el("span", { class: "app-icon is-large" }, icon(app.icon)),
          el("div", { class: "sheet-title" },
            el("h2", { id: "detail-title" }, tr(app.name)),
            el("p", {}, tr(deptOf(app)?.name))),
          el("div", { class: "sheet-actions" }, openLink(app, "btn"), starButton(app))),
        el("p", { class: "sheet-desc" }, tr(app.description)),
        el("dl", { class: "facts" },
          fact(t("department"), tr(deptOf(app)?.name) || "–"),
          fact(t("forWho"), app.audience ? tr(app.audience) : t("everyone")),
          pushed && fact(t("lastUpdated"), formatDate(pushed, { day: "numeric", month: "long", year: "numeric" })))));
    return true;
  }

  function showDetail(id) {
    openApp = id;
    if (!renderDetail()) { openApp = ""; return; }
    syncUrl();
    if (!sheet.open) sheet.showModal();
  }

  sheet.addEventListener("close", () => { openApp = ""; syncUrl(); });
  // Klik naast het venster sluit het.
  sheet.addEventListener("click", (event) => { if (event.target === sheet) sheet.close(); });

  // ── Acties ────────────────────────────────────────────────

  function syncUrl() {
    const url = new URL(location.href);
    const set = (key, value) => (value ? url.searchParams.set(key, value) : url.searchParams.delete(key));
    const query = input.value.trim();
    set("q", query);
    set("view", !query && view === "favs" ? "favs" : "");
    set("dept", !query && view !== "home" && view !== "favs" ? view : "");
    set("app", openApp);
    set("lang", langChosen ? lang : "");
    history.replaceState(null, "", url);
  }

  function toggleFav(id) {
    // Onthoud waar de focus stond, zodat toetsenbordgebruik niet opnieuw begint.
    const holder = document.activeElement?.closest("[data-app]");
    const inSheet = sheet.contains(document.activeElement);
    favs.has(id) ? favs.delete(id) : favs.add(id);
    writeStore("vfyapps:favs", [...favs]);
    smooth(() => {
      render();
      if (sheet.open) renderDetail();
      if (inSheet) sheet.querySelector(".star")?.focus();
      else if (holder) root.querySelector(`[data-app="${CSS.escape(holder.dataset.app)}"] .star`)?.focus();
    });
  }

  // Een onderdeel kiezen wist de zoekopdracht: er is steeds één filter tegelijk actief.
  function selectView(id) {
    view = id;
    input.value = "";
    syncUrl();
    smooth(() => { render(); window.scrollTo(0, 0); });
  }

  function clearSearch() {
    input.value = "";
    syncUrl();
    render();
    input.focus();
  }

  function setLanguage(code) {
    lang = code;
    langChosen = true;
    writeStore("vfyapps:lang", code);
    syncUrl();
    render();
    if (sheet.open) renderDetail();
  }

  input.addEventListener("input", () => { syncUrl(); render(); });

  document.getElementById("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!input.value.trim()) return;
    const first = root.querySelector(".is-first a.open");
    if (first) window.open(first.href, "_blank", "noopener");
  });

  document.addEventListener("keydown", (event) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName);
    if (event.key === "/" && !typing && !sheet.open && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      input.focus();
      input.select();
    } else if (event.key === "Escape" && event.target === input && input.value) {
      clearSearch();
    }
  });

  document.getElementById("lang").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-lang]");
    if (button) setLanguage(button.dataset.lang);
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("vfyapps:theme", dark ? "dark" : "light"); } catch { /* niet onthouden */ }
  });

  // ── Gegevens ──────────────────────────────────────────────

  // Datum van de laatste wijziging per repo. Lukt dit niet, dan valt alleen het label weg.
  async function loadUpdates() {
    let cache = readStore("vfyapps:pushed", null);
    if (!cache || Date.now() - cache.at > CACHE_MS) {
      try {
        const res = await fetch(`https://api.github.com/users/${GITHUB_OWNER}/repos?per_page=100`);
        if (!res.ok) return;
        const repos = await res.json();
        cache = { at: Date.now(), repos: Object.fromEntries(repos.map((r) => [r.name, r.pushed_at])) };
        writeStore("vfyapps:pushed", cache);
      } catch {
        return;
      }
    }
    pushedAt = Object.fromEntries(Object.entries(cache.repos).map(([name, date]) => [name, new Date(date)]));
    render();
    if (sheet.open) renderDetail();
  }

  async function load() {
    failed = false;
    renderStatic();
    renderLoading();
    try {
      const res = await fetch("apps.json", { cache: "no-cache" });
      if (!res.ok) throw new Error(`apps.json: ${res.status}`);
      const json = await res.json();
      data = { featured: json.featured, departments: json.departments || [], apps: json.apps || [] };
    } catch (error) {
      console.error(error);
      data = null;
      failed = true;
    }
    render();
    if (data) {
      if (openApp) showDetail(openApp);
      loadUpdates();
    }
  }

  input.value = params.get("q") || "";
  load();
})();
