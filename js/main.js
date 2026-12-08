(() => {
  "use strict";

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (v) =>
    String(v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  const DAYS = [
    ["mo", "Montag", "Mo"],
    ["di", "Dienstag", "Di"],
    ["mi", "Mittwoch", "Mi"],
    ["do", "Donnerstag", "Do"],
    ["fr", "Freitag", "Fr"],
    ["sa", "Samstag", "Sa"],
    ["so", "Sonntag", "So"],
  ];
  const dayIdx = (date) => (date.getDay() + 6) % 7;
  const hoursFor = (date) => S.hours[DAYS[dayIdx(date)][0]];
  const toMin = (t) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };
  const fromMin = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const isoDate = (d) => {
    const x = new Date(d);
    x.setMinutes(x.getMinutes() - x.getTimezoneOffset());
    return x.toISOString().slice(0, 10);
  };

  const isDemo = /beispiel|muster/i.test(`${S.email} ${S.address.street}`);
  const addressLine = `${S.address.street}, ${S.address.zip} ${S.address.city}`;
  const mapsQuery = S.mapsQuery || `${S.name}, ${addressLine}`;
  const links = {
    tel: `tel:${S.phone.replace(/[^\d+]/g, "")}`,
    mail: `mailto:${S.email}`,
    route: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`,
    appleRoute: `https://maps.apple.com/?daddr=${encodeURIComponent(addressLine)}`,
    maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
    whatsapp: S.whatsapp ? `https://wa.me/${S.whatsapp.replace(/\D/g, "")}` : "",
    instagram: S.instagram || "",
    reviewWrite: S.google?.placeId ? `https://search.google.com/local/writereview?placeid=${S.google.placeId}` : "",
    reviewRead: S.google?.placeId ? `https://www.google.com/maps/place/?q=place_id:${S.google.placeId}` : "",
  };
  const priceText = (s) => (s.price == null ? "Preis auf Anfrage" : `${s.price} €`);
  const stars = (n) => {
    const pct = Math.max(0, Math.min(100, (n / 5) * 100));
    return `<span class="stars" role="img" aria-label="${String(n).replace(".", ",")} von 5 Sternen"><span class="stars-fill" style="width:${pct}%"></span></span>`;
  };
  const embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&z=16&hl=de&output=embed`;

  /* ---------- Icons ---------- */
  const ICONS = {
    scissors:
      '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    calendar:
      '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    phone:
      '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    nav: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
    arrow: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    chat: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    instagram:
      '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
    map: '<polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/>',
  };
  const icon = (name) => `<span class="icon" aria-hidden="true"><svg viewBox="0 0 24 24">${ICONS[name] || ""}</svg></span>`;

  const logo = (id) => `
    <svg viewBox="0 0 48 54" aria-hidden="true">
      <defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <polygon points="24,2 45,14 45,40 24,52 3,40 3,14" fill="#111113" stroke="#fff" stroke-width="1.8" filter="url(#${id})"/>
      <polygon points="24,7.5 40.2,16.8 40.2,37.2 24,46.5 7.8,37.2 7.8,16.8" fill="none" stroke="#f0862a" stroke-width="1"/>
      <text x="24" y="32.2" text-anchor="middle" font-family="Oswald, 'Arial Narrow', sans-serif" font-weight="600" font-size="13.5" fill="#fff" letter-spacing=".3">B&amp;B</text>
    </svg>`;

  /* ---------- Opening hours helpers ---------- */
  function openStatus(now = new Date()) {
    const idx = dayIdx(now);
    const cur = now.getHours() * 60 + now.getMinutes();
    const today = S.hours[DAYS[idx][0]];
    if (today && cur >= toMin(today[0]) && cur < toMin(today[1])) {
      return { open: true, text: `Jetzt geöffnet · bis ${today[1]} Uhr` };
    }
    for (let i = 0; i < 8; i++) {
      const h = S.hours[DAYS[(idx + i) % 7][0]];
      if (!h || (i === 0 && cur >= toMin(h[0]))) continue;
      const when = i === 0 ? "heute" : i === 1 ? "morgen" : DAYS[(idx + i) % 7][1];
      return { open: false, text: `Geschlossen · öffnet ${when} um ${h[0]} Uhr` };
    }
    return { open: false, text: "Derzeit geschlossen" };
  }

  function groupedHours() {
    const groups = [];
    DAYS.forEach(([key, , short]) => {
      const val = S.hours[key] ? S.hours[key].join("–") : "geschlossen";
      const last = groups[groups.length - 1];
      if (last && last.val === val) last.to = short;
      else groups.push({ from: short, to: null, val });
    });
    return groups.map((g) => ({ label: g.to ? `${g.from}–${g.to}` : g.from, val: g.val }));
  }

  /* ---------- Layout: header, footer, mobile bar ---------- */
  const page = document.body.dataset.page;

  const headerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a class="brand" href="index.html" aria-label="${esc(S.name)} – Startseite">
          <span class="brand-mark">${logo("lg-h")}</span>
          <span class="brand-text">B&amp;B<em>Barber</em></span>
        </a>
        <nav class="main-nav" id="main-nav" aria-label="Hauptnavigation">
          <a href="index.html" data-nav="start">Start</a>
          <a href="index.html#leistungen">Leistungen</a>
          <a href="index.html#galerie" data-gallery-link>Galerie</a>
          <a href="standort.html" data-nav="standort" class="nav-icon">${icon("pin")}Standort</a>
          <a href="termin.html" class="btn btn-primary btn-sm" data-nav="termin">${icon("calendar")}Termin buchen</a>
        </nav>
        <button class="nav-toggle" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span></span></button>
      </div>
    </header>`;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a class="brand" href="index.html" aria-label="${esc(S.name)} – Startseite">
              <span class="brand-mark">${logo("lg-f")}</span>
              <span class="brand-text">B&amp;B<em>Barber</em></span>
            </a>
            <p>Dein Barbershop in ${esc(S.address.city)}. Saubere Schnitte, scharfe Konturen und eine entspannte Atmosphäre.</p>
            <div class="socials">
              ${links.instagram ? `<a href="${esc(links.instagram)}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>` : ""}
              ${links.whatsapp ? `<a href="${esc(links.whatsapp)}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("chat")}</a>` : ""}
              <a href="${esc(links.tel)}" aria-label="Anrufen">${icon("phone")}</a>
              <a href="${esc(links.mail)}" aria-label="E-Mail schreiben">${icon("mail")}</a>
            </div>
          </div>
          <div>
            <h4>Öffnungszeiten</h4>
            <ul class="footer-list">
              ${groupedHours().map((g) => `<li class="row"><span>${g.label}</span><span>${g.val}</span></li>`).join("")}
            </ul>
          </div>
          <div>
            <h4>Kontakt</h4>
            <ul class="footer-list">
              <li>${esc(S.address.street)}<br>${esc(S.address.zip)} ${esc(S.address.city)}</li>
              <li><a href="${esc(links.tel)}">${esc(S.phone)}</a></li>
              <li><a href="${esc(links.mail)}">${esc(S.email)}</a></li>
            </ul>
          </div>
          <div>
            <h4>Seiten</h4>
            <ul class="footer-list">
              <li><a href="termin.html">Termin buchen</a></li>
              <li><a href="standort.html">Standort &amp; Anfahrt</a></li>
              <li><a href="index.html#leistungen">Leistungen</a></li>
              ${links.reviewWrite ? `<li><a href="${esc(links.reviewWrite)}" target="_blank" rel="noopener">Google-Bewertung abgeben</a></li>` : ""}
              <li><a href="impressum.html">Impressum</a></li>
              <li><a href="datenschutz.html">Datenschutz</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${esc(S.name)}. Alle Rechte vorbehalten.</span>
          <nav aria-label="Rechtliches"><a href="impressum.html">Impressum</a><a href="datenschutz.html">Datenschutz</a></nav>
        </div>
      </div>
    </footer>
    <nav class="mobile-bar" aria-label="Schnellzugriff">
      <a href="${esc(links.tel)}">${icon("phone")}Anrufen</a>
      <a href="${esc(links.route)}" target="_blank" rel="noopener">${icon("nav")}Route</a>
      <a href="termin.html" class="primary">${icon("calendar")}Termin</a>
    </nav>
    <div class="demo-bar" role="note">
      <strong>Demo-Modus:</strong> In <code>js/config.js</code> stehen noch Beispieldaten (Geschäfts-E-Mail). Terminanfragen werden erst verschickt, wenn die echten Daten eingetragen sind.
      <button type="button" aria-label="Hinweis schließen">${icon("x")}</button>
    </div>`;

  const headerSlot = $('[data-include="header"]');
  if (headerSlot) headerSlot.outerHTML = headerHTML;
  const footerSlot = $('[data-include="footer"]');
  if (footerSlot) footerSlot.outerHTML = footerHTML;

  if (isDemo) {
    document.body.classList.add("is-demo");
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
  }
  $(".demo-bar button")?.addEventListener("click", () => $(".demo-bar").remove());

  $$(`[data-nav="${page}"]`).forEach((a) => a.classList.add("is-active"));

  /* ---------- Data bindings ---------- */
  const bindText = {
    name: S.name,
    owner: S.owner,
    email: S.email,
    phone: S.phone,
    street: S.address.street,
    zip: S.address.zip,
    city: S.address.city,
    zipcity: `${S.address.zip} ${S.address.city}`,
    address: addressLine,
    hosting: S.hosting,
    domain: S.domain.replace(/^https?:\/\//, ""),
  };
  $$("[data-bind]").forEach((el) => {
    const v = bindText[el.dataset.bind];
    if (v != null) el.textContent = v;
  });
  $$("[data-href]").forEach((el) => {
    const v = links[el.dataset.href];
    if (v) el.setAttribute("href", v);
  });
  $$("[data-show-if]").forEach((el) => {
    if (!links[el.dataset.showIf]) el.hidden = true;
  });
  $$("[data-icon]").forEach((el) => {
    el.outerHTML = icon(el.dataset.icon);
  });

  /* ---------- Header behaviour ---------- */
  const header = $(".site-header");
  const onScroll = () => header?.classList.toggle("is-solid", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const toggle = $(".nav-toggle");
  const setNav = (open) => {
    document.body.classList.toggle("nav-open", open);
    toggle?.setAttribute("aria-expanded", String(open));
    toggle?.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
  };
  toggle?.addEventListener("click", () => setNav(!document.body.classList.contains("nav-open")));
  $$("#main-nav a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setNav(false);
  });

  /* ---------- Open status & hours ---------- */
  const status = openStatus();
  $$("[data-open-status]").forEach((el) => {
    el.classList.toggle("is-open", status.open);
    el.innerHTML = `<span class="status-dot"></span>${esc(status.text)}`;
  });

  const todayIdx = dayIdx(new Date());
  $$("[data-hours]").forEach((el) => {
    el.innerHTML = `<table class="hours-table"><tbody>${DAYS.map(([key, long], i) => {
      const h = S.hours[key];
      const cls = [i === todayIdx ? "today" : "", h ? "" : "closed"].join(" ").trim();
      return `<tr class="${cls}"><td>${long}</td><td>${h ? `${h[0]} – ${h[1]} Uhr` : "Geschlossen"}</td></tr>`;
    }).join("")}</tbody></table>`;
  });

  /* ---------- Services ---------- */
  $$("[data-services]").forEach((el) => {
    el.innerHTML = S.services
      .map(
        (s) => `
      <article class="price-item">
        <h3>${esc(s.name)}${s.duration ? ` <span class="duration">${icon("clock")}${s.duration} Min</span>` : ""}</h3>
        ${s.price == null ? `<span class="price price-na">auf Anfrage</span>` : `<span class="price">${s.price}<small>€</small></span>`}
        <p>${esc(s.desc)}</p>
        <a class="link-arrow book-link" href="termin.html?leistung=${encodeURIComponent(s.id)}">Buchen ${icon("arrow")}</a>
      </article>`
      )
      .join("");
  });

  /* ---------- Google rating & reviews ---------- */
  const g = S.google || {};
  const ratingTxt = g.rating ? g.rating.toFixed(1).replace(".", ",") : "";
  $$("[data-rating]").forEach((el) => {
    if (!g.rating) return (el.hidden = true);
    el.innerHTML =
      el.dataset.rating === "mini"
        ? `${stars(g.rating)}<span><strong>${ratingTxt}</strong> bei Google · ${g.count} Bewertungen</span>`
        : `<div class="rating-score">${ratingTxt}</div>
           <div>${stars(g.rating)}<p>${g.count} Bewertungen auf Google</p></div>`;
  });
  $$("[data-rating-bars]").forEach((el) => {
    const b = g.breakdown || [];
    if (!b.length) return (el.hidden = true);
    const max = Math.max(...b, 1);
    el.innerHTML =
      b
        .map(
          (n, i) => `
      <div class="bar-row" aria-label="${5 - i} Sterne: ${n} Bewertungen">
        <span>${5 - i} ★</span>
        <span class="bar"><span style="width:${(n / max) * 100}%"></span></span>
        <span>${n}</span>
      </div>`
        )
        .join("") + (g.asOf ? `<p class="rating-asof">Stand: ${esc(g.asOf)}</p>` : "");
  });
  $$("[data-reviews]").forEach((el) => {
    const list = S.reviews || [];
    if (!list.length) return (el.hidden = true);
    el.innerHTML = list
      .map(
        (r) => `
      <figure class="card review-card">
        ${stars(r.stars || 5)}
        <blockquote>„${esc(r.text)}“</blockquote>
        <figcaption>${esc(r.name)} · via Google</figcaption>
      </figure>`
      )
      .join("");
  });

  /* ---------- Gallery ---------- */
  const galleryEl = $("[data-gallery]");
  if (galleryEl) {
    const items = S.gallery;
    if (!isDemo && items.length < 2) {
      galleryEl.closest("section").hidden = true;
      $$("[data-gallery-link]").forEach((a) => (a.hidden = true));
    } else {
      const placeholders = isDemo ? Math.max(0, 6 - items.length) : 0;
      const preview = S.galleryPreview || items.length;
      galleryEl.innerHTML =
        items
          .map(
            (g, i) => `
        <button class="gallery-item${g.wide ? " is-wide" : ""}${i >= preview ? " is-extra" : ""}" type="button" data-index="${i}" aria-label="Bild vergrößern: ${esc(g.alt)}">
          <img src="${esc(g.src)}" alt="${esc(g.alt)}" loading="lazy"${g.pos ? ` style="--pos:${esc(g.pos)}"` : ""}>
        </button>`
          )
          .join("") +
        Array.from(
          { length: placeholders },
          () => `<div class="gallery-item gallery-placeholder"><span><strong>Platz für Foto</strong>Neues Bild in img/galerie/ ablegen<br>und in config.js eintragen</span></div>`
        ).join("");
      galleryEl.addEventListener("click", (e) => {
        const btn = e.target.closest(".gallery-item[data-index]");
        if (btn) openLightbox(Number(btn.dataset.index));
      });
      if (items.length > preview) {
        const more = document.createElement("div");
        more.className = "gallery-more";
        more.innerHTML = `<button type="button" class="btn btn-ghost">Alle ${items.length} Fotos ansehen</button>`;
        galleryEl.after(more);
        $("button", more).addEventListener("click", () => {
          galleryEl.classList.add("show-all");
          more.remove();
        });
      }
    }
  }
  if (!isDemo && S.gallery.length < 2) $$("[data-gallery-link]").forEach((a) => (a.hidden = true));

  let lb;
  let lbIndex = 0;
  function openLightbox(i) {
    if (!lb) {
      lb = document.createElement("dialog");
      lb.className = "lightbox";
      lb.setAttribute("aria-label", "Bildergalerie");
      lb.innerHTML = `
        <div class="lightbox-inner">
          <img alt="">
          <button class="lightbox-btn lightbox-close" type="button" aria-label="Schließen">${icon("x")}</button>
          <button class="lightbox-btn lightbox-prev" type="button" aria-label="Vorheriges Bild">${icon("arrow")}</button>
          <button class="lightbox-btn lightbox-next" type="button" aria-label="Nächstes Bild">${icon("arrow")}</button>
        </div>`;
      document.body.appendChild(lb);
      $(".lightbox-close", lb).addEventListener("click", () => lb.close());
      $(".lightbox-prev", lb).addEventListener("click", () => showLb(lbIndex - 1));
      $(".lightbox-next", lb).addEventListener("click", () => showLb(lbIndex + 1));
      lb.addEventListener("click", (e) => {
        if (e.target === lb || e.target.classList.contains("lightbox-inner")) lb.close();
      });
      lb.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") showLb(lbIndex - 1);
        if (e.key === "ArrowRight") showLb(lbIndex + 1);
      });
    }
    const multi = S.gallery.length > 1;
    $(".lightbox-prev", lb).hidden = !multi;
    $(".lightbox-next", lb).hidden = !multi;
    showLb(i);
    lb.showModal();
  }
  function showLb(i) {
    const n = S.gallery.length;
    lbIndex = (i + n) % n;
    const img = $("img", lb);
    img.src = S.gallery[lbIndex].src;
    img.alt = S.gallery[lbIndex].alt;
  }

  /* ---------- Map with 2-click consent ---------- */
  $$("[data-map]").forEach((box) => {
    const load = () => {
      box.innerHTML = `<iframe src="${esc(embedUrl)}" title="Karte: Standort ${esc(S.name)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
    };
    if (localStorage.getItem("bnb-maps-consent") === "1") {
      load();
      return;
    }
    $("[data-map-load]", box)?.addEventListener("click", () => {
      if ($("[data-map-remember]", box)?.checked) localStorage.setItem("bnb-maps-consent", "1");
      load();
    });
  });

  $$("[data-copy-address]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const label = $("[data-label]", btn);
      try {
        await navigator.clipboard.writeText(addressLine);
        label.textContent = "Adresse kopiert";
      } catch {
        label.textContent = addressLine;
      }
      setTimeout(() => (label.textContent = "Adresse kopieren"), 2500);
    });
  });

  /* ---------- Booking form ---------- */
  const form = $("#booking-form");
  if (form) initBooking(form);

  function initBooking(form) {
    const f = form.elements;
    const serviceSel = f.service;
    const dateInp = f.date;
    const timeSel = f.time;
    const dateHint = $("#date-hint");
    const summary = $("#service-summary");

    S.services.forEach((s) => serviceSel.add(new Option(s.price == null ? s.name : `${s.name} – ${s.price} €`, s.id)));
    const pre = new URLSearchParams(location.search).get("leistung");
    if (pre && S.services.some((s) => s.id === pre)) serviceSel.value = pre;

    const today = new Date();
    const max = new Date();
    max.setDate(max.getDate() + S.bookingDaysAhead);
    dateInp.min = isoDate(today);
    dateInp.max = isoDate(max);

    const currentService = () => S.services.find((s) => s.id === serviceSel.value);

    function updateSummary() {
      const s = currentService();
      summary.classList.toggle("is-visible", !!s);
      if (s) summary.innerHTML = `<span>${esc(s.name)}${s.duration ? ` · ca. ${s.duration} Min` : ""}</span><strong>${priceText(s)}</strong>`;
    }

    function setHint(text, warn) {
      dateHint.textContent = text;
      dateHint.classList.toggle("is-warn", !!warn);
    }

    function updateSlots() {
      const prev = timeSel.value;
      timeSel.innerHTML = "";
      dateInp.setCustomValidity("");
      if (!dateInp.value) {
        timeSel.add(new Option("Erst Datum wählen", ""));
        timeSel.disabled = true;
        setHint("");
        return;
      }
      const d = new Date(`${dateInp.value}T00:00`);
      const h = hoursFor(d);
      if (!h) {
        const msg = `${DAYS[dayIdx(d)][1]}s haben wir geschlossen – bitte einen anderen Tag wählen.`;
        dateInp.setCustomValidity(msg);
        setHint(msg, true);
        timeSel.add(new Option("Geschlossen", ""));
        timeSel.disabled = true;
        return;
      }
      const step = S.slotMinutes;
      const dur = currentService()?.duration || step;
      let start = toMin(h[0]);
      const end = toMin(h[1]) - dur;
      if (dateInp.value === isoDate(new Date())) {
        const now = new Date();
        const earliest = now.getHours() * 60 + now.getMinutes() + 30;
        start = Math.max(start, Math.ceil(earliest / step) * step);
      }
      const slots = [];
      for (let t = start; t <= end; t += step) slots.push(fromMin(t));
      if (!slots.length) {
        const msg = "Für diesen Tag sind keine Zeiten mehr verfügbar – bitte einen anderen Tag wählen.";
        dateInp.setCustomValidity(msg);
        setHint(msg, true);
        timeSel.add(new Option("Keine Zeiten frei", ""));
        timeSel.disabled = true;
        return;
      }
      timeSel.disabled = false;
      timeSel.add(new Option("Uhrzeit wählen", ""));
      slots.forEach((t) => timeSel.add(new Option(`${t} Uhr`, t)));
      if (slots.includes(prev)) timeSel.value = prev;
      setHint(`Geöffnet ${h[0]} – ${h[1]} Uhr`);
    }

    serviceSel.addEventListener("change", () => {
      updateSummary();
      updateSlots();
    });
    dateInp.addEventListener("change", updateSlots);
    dateInp.addEventListener("input", updateSlots);
    updateSummary();
    updateSlots();

    const alertBox = $("#form-alert");
    const submitBtn = $("button[type=submit]", form);

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      alertBox.hidden = true;
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      if (f._honey.value) return;

      const s = currentService();
      const dateText = new Date(`${dateInp.value}T00:00`).toLocaleDateString("de-DE", {
        weekday: "long",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
      const data = {
        Leistung: `${s.name} (${priceText(s)}${s.duration ? `, ca. ${s.duration} Min` : ""})`,
        Datum: dateText,
        Uhrzeit: `${timeSel.value} Uhr`,
        Name: f.name.value.trim(),
        Telefon: f.phone.value.trim(),
        email: f.email.value.trim(),
        Nachricht: f.message.value.trim() || "–",
      };
      const subject = `Terminanfrage: ${s.name} am ${dateText} um ${timeSel.value} Uhr – ${data.Name}`;

      submitBtn.disabled = true;
      const oldLabel = submitBtn.innerHTML;
      submitBtn.textContent = "Wird gesendet …";

      try {
        if (isDemo) {
          await new Promise((r) => setTimeout(r, 900));
        } else {
          const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(S.email)}`, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ ...data, _subject: subject, _template: "table", _captcha: "false" }),
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || String(json.success) !== "true") throw new Error(json.message || "Senden fehlgeschlagen");
        }
        showSuccess(data);
      } catch (err) {
        const body = Object.entries(data)
          .map(([k, v]) => `${k === "email" ? "E-Mail" : k}: ${v}`)
          .join("\n");
        const mailto = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        alertBox.innerHTML = `Die Anfrage konnte gerade nicht gesendet werden. Bitte <a href="${esc(mailto)}">per E-Mail senden</a> oder ruf uns an: <a href="${esc(links.tel)}">${esc(S.phone)}</a>.`;
        alertBox.hidden = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = oldLabel;
      }
    });

    function showSuccess(data) {
      const card = form.closest(".booking-card");
      card.innerHTML = `
        <div class="success" role="status">
          <div class="hex-icon">${icon("check")}</div>
          <h2>Danke, ${esc(data.Name.split(" ")[0])}!</h2>
          <p>Deine Terminanfrage ist bei uns eingegangen. Wir melden uns so schnell wie möglich per Telefon oder E-Mail, um den Termin zu bestätigen.</p>
          ${isDemo ? '<p class="demo-only" style="color:#ffb27a">Demo-Modus: Es wurde keine E-Mail verschickt.</p>' : ""}
          <ul class="summary-list">
            <li><span>Leistung</span>${esc(data.Leistung.split(" (")[0])}</li>
            <li><span>Datum</span>${esc(data.Datum)}</li>
            <li><span>Uhrzeit</span>${esc(data.Uhrzeit)}</li>
          </ul>
          <div class="hero-actions" style="justify-content:center">
            <a class="btn btn-ghost" href="standort.html">${icon("pin")}Anfahrt ansehen</a>
            <a class="btn btn-primary" href="index.html">Zur Startseite</a>
          </div>
        </div>`;
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Structured data for Google ---------- */
  const ld = {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: S.name,
    url: S.domain,
    image: `${S.domain}/img/laden-1.jpg`,
    telephone: S.phone,
    email: S.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: S.address.street,
      postalCode: S.address.zip,
      addressLocality: S.address.city,
      addressCountry: "DE",
    },
    openingHoursSpecification: DAYS.filter(([k]) => S.hours[k]).map(([k, long]) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: {
        Montag: "Monday",
        Dienstag: "Tuesday",
        Mittwoch: "Wednesday",
        Donnerstag: "Thursday",
        Freitag: "Friday",
        Samstag: "Saturday",
        Sonntag: "Sunday",
      }[long],
      opens: S.hours[k][0],
      closes: S.hours[k][1],
    })),
  };
  if (!isDemo) {
    const s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }

  document.documentElement.classList.remove("no-js");
})();
