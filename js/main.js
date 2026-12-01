/* ==========================================================================
   Express Safari - page scripts (plain JavaScript, no build step needed)
   Needs (loaded before this file): icons.js, tours.js
   - builds the shared header + footer on every page
   - fills the tour lists on the home page, category page and tour page
   ========================================================================== */

/* ----- helpers ----- */
function icon(name, cls) {
  return `<svg class="icon ${cls || ""}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tourUrl = (slug) => `tour/${encodeURIComponent(slug)}.html`;
const categoryUrl = (c) => `tours/${encodeURIComponent(c)}.html`;
const findTour = (slug) => tours.find((t) => t.slug === slug || (t.aliases && t.aliases.includes(slug)));
const param = (name) => new URLSearchParams(location.search).get(name);

function setMeta(title, description) {
  document.title = title;
  let m = document.querySelector('meta[name="description"]');
  if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
  m.content = description;
}

/* ----- shared header ----- */
const categoryLinks = [
  { label: "Sea & Islands", category: "sea" },
  { label: "Safari", category: "safari" },
  { label: "Sightseeing", category: "sightseeing" },
  { label: "Entertainment", category: "entertainment" },
  { label: "Private Trips", category: "private" },
];

function siteHeader() {
  const desktopLinks = categoryLinks.map((l) => `<a href="${categoryUrl(l.category)}">${l.label}</a>`).join("") +
    `<a href="about.html">About Us</a><a href="contact.html">Contact</a>`;
  const mobileLinks = categoryLinks.map((l) => `<a class="nav-link-m" href="${categoryUrl(l.category)}">${l.label}</a>`).join("") +
    `<a class="nav-link-m" href="about.html">About Us</a><a class="nav-link-m" href="contact.html">Contact</a>`;
  return `
  <header class="site-header sticky-top bg-papyrus-95">
    <div class="container site-container header-bar d-flex align-items-center">
      <a href="index.html" class="brand-logo d-flex align-items-center min-w-0 flex-grow-1 flex-lg-grow-0" aria-label="Express Safari home">
        <img src="assets/images/logoL.png" alt="Express Safari" class="brand-logo-img">
      </a>
      <nav class="main-nav d-none d-lg-flex align-items-center ms-auto u-gap-5" aria-label="Main navigation">${desktopLinks}</nav>
      <a class="btn btn-whatsapp u-ms-3 d-none d-lg-inline-flex" href="${whatsappLink()}" target="_blank" rel="noreferrer">${icon("message-circle")}WhatsApp Us</a>
      <button class="btn btn-ghost btn-icon menu-toggle d-lg-none" type="button" data-bs-toggle="collapse" data-bs-target="#mobileNav" aria-controls="mobileNav" aria-expanded="false" aria-label="Toggle menu">
        ${icon("menu", "icon-open")}${icon("x", "icon-close")}
      </button>
    </div>
    <nav id="mobileNav" class="collapse d-lg-none mobile-nav" aria-label="Mobile navigation">
      <div class="px-3 py-3 d-grid gap-1">
        ${mobileLinks}
        <a class="btn btn-whatsapp btn-xl mt-2" href="${whatsappLink()}" target="_blank" rel="noreferrer">${icon("message-circle")}Book on WhatsApp</a>
      </div>
    </nav>
  </header>`;
}

/* ----- shared footer ----- */
function siteFooter() {
  return `
  <footer class="site-footer px-3 px-lg-4 u-py-14">
    <div class="container site-container footer-grid" style="padding-inline:0">
      <div>
        <h2 class="fs-3xl fw-bold text-uppercase">Express Safari</h2>
        <p class="u-mt-3 mw-xs fs-sm text-papyrus-65">Local Tour Experts in Hurghada. El Mamsha, Hurghada 1 · +20 155 647 7716</p>
      </div>
      <div>
        <h3 class="fs-lg text-uppercase">Tours</h3>
        <div class="footer-links u-mt-3 d-grid gap-2">
          <a href="${categoryUrl("sea")}">Sea, Sun &amp; Islands</a>
          <a href="${categoryUrl("safari")}">Adventure &amp; Safari</a>
          <a href="${categoryUrl("sightseeing")}">Sightseeing</a>
          <a href="${categoryUrl("entertainment")}">Other Entertainment</a>
          <a href="${categoryUrl("private")}">Private Trips</a>
        </div>
      </div>
      <div>
        <h3 class="fs-lg text-uppercase">Company</h3>
        <div class="footer-links u-mt-3 d-grid gap-2">
          <a href="about.html">About Us</a>
          <a href="contact.html">Contact</a>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms &amp; Conditions</a>
          <a href="${MAPS}" target="_blank" rel="noreferrer">Google Maps</a>
        </div>
      </div>
      <div>
        <h3 class="fs-lg text-uppercase">Follow</h3>
        <div class="footer-links u-mt-3 d-grid gap-2">
          <a href="https://www.instagram.com/express.safari/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/profile.php?id=61580772353044" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.tiktok.com/@express.safari" target="_blank" rel="noreferrer">TikTok</a>
          <a href="${whatsappLink()}" target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>
    </div>
    <div class="container site-container u-mt-12 bt-papyrus-15 u-pt-6 fs-xs text-papyrus-45" style="padding-inline:0">© 2026 Express Safari, Hurghada · El Mamsha, Hurghada 1 · All rights reserved.</div>
  </footer>`;
}

/* ----- tour card (used on home + category pages) ----- */
function tourCard(t) {
  return `
  <div class="col">
    <article class="card tour-card h-100 zoom-parent slow">
      <a href="${tourUrl(t.slug)}" class="zoom-wrap ar-4-3 d-block"><img class="obj-cover" src="${t.image}" alt="${esc(t.name)} tour in Hurghada" loading="lazy"></a>
      <div class="card-body d-flex flex-column">
        <div class="title-price">
          <h3 class="min-w-0 flex-fill fs-2xl fw-bold text-uppercase lh-1"><a href="${tourUrl(t.slug)}">${esc(t.name)}</a></h3>
          <span class="price fs-2xl">${esc(t.price)}</span>
        </div>
        <p class="u-mt-3 d-flex align-items-center gap-2 fs-xs text-muted-fg">${icon("clock", "icon-sm")}${esc(t.timing)}</p>
        <p class="u-mt-3 flex-grow-1 fs-sm lh-24 text-fg-70">${esc(t.summary)}</p>
        <div class="u-mt-5 d-grid gap-2 two-cols">
          <a class="btn btn-outline-brand" href="${tourUrl(t.slug)}">View details</a>
          <a class="btn btn-whatsapp" href="${whatsappLink(t.name)}" target="_blank" rel="noreferrer" aria-label="Book ${esc(t.name)} on WhatsApp">${icon("message-circle")}Book</a>
        </div>
      </div>
    </article>
  </div>`;
}

/* ----- home page pieces ----- */
function categoryBand(category) {
  const list = tours.filter((t) => t.category === category).slice(0, 6);
  const info = categoryInfo[category];
  const bg = category === "safari" ? "bg-papyrus-deep-55" : "";
  return `
  <section class="${bg}">
    <div class="container site-container u-py-16 u-lg-py-24">
      <div class="u-mb-8 accent-rule">
        <h2 class="fs-4xl fs-md-5xl fw-bold text-uppercase text-egyptian-blue">${info.title}</h2>
        <p class="mt-2 mw-2xl text-fg-65">${info.subtitle}</p>
      </div>
      <div class="band-scroller hide-scrollbar">
        ${list.map((t) => `
        <a class="band-item zoom-parent" href="${tourUrl(t.slug)}">
          <div class="zoom-wrap ar-4-3"><img class="obj-cover" src="${t.image}" alt="${esc(t.name)}" loading="lazy"></div>
          <div class="title-price u-mt-3" style="gap:.5rem">
            <h3 class="min-w-0 flex-fill fs-xl fw-bold text-uppercase lh-20">${esc(t.name)}</h3>
            <span class="price fs-xl">${esc(t.price)}</span>
          </div>
        </a>`).join("")}
      </div>
      <a class="btn btn-outline-brand btn-lg u-mt-6" href="${categoryUrl(category)}">View all ${info.title}${icon("arrow-right")}</a>
    </div>
  </section>`;
}

function initHome() {
  const featured = ["orange-bay", "dolphin-house", "abu-dabbab-turtles-beach", "quad-safari-3h", "cairo-big-bus", "luxor-queen-big-bus"].map(findTour).filter(Boolean);
  document.getElementById("featured-list").innerHTML = featured.map(tourCard).join("");
  document.getElementById("category-bands").innerHTML = ["sea", "safari", "sightseeing", "entertainment"].map(categoryBand).join("");
}

/* ----- category page (tours.html?category=sea) ----- */
function initCategory() {
  const category = param("category");
  const info = categoryInfo[category];
  if (!info) return notFound("Category not found");
  setMeta(`${info.title} in Hurghada | Express Safari`, info.subtitle);
  document.getElementById("cat-title").textContent = info.title;
  document.getElementById("cat-subtitle").textContent = info.subtitle;
  document.getElementById("cat-list").innerHTML = tours.filter((t) => t.category === category).map(tourCard).join("");
}

/* ----- tour page (tour.html?slug=dolphin-house) ----- */
function initTour() {
  const t = findTour(param("slug"));
  if (!t) return notFound("Tour not found");
  const pageTitle = t.detailTitle || t.name;
  setMeta(`${pageTitle} Hurghada — Express Safari`, t.summary);
  const cat = categoryInfo[t.category];
  const heroImg = t.detailImage || t.image;
  const heroCopy = t.heroText || t.summary;
  const subtitleHtml = t.detailSubtitle
    ? `<p class="mt-2 fs-lg fw-semibold text-egyptian-blue">${esc(t.detailSubtitle)}</p>`
    : "";
  const overviewHtml = t.overview && t.overview.length
    ? `<div class="u-mt-10"><h2 class="fs-4xl fw-bold text-uppercase">About This Experience</h2>${subtitleHtml}<div class="u-mt-5 d-grid u-gap-3">${t.overview.map((p) => `<p class="fs-sm lh-24 text-fg-70">${esc(p)}</p>`).join("")}</div></div>`
    : "";
  const itineraryHtml = t.itinerary && t.itinerary.length
    ? `<h2 class="u-mt-10 fs-4xl fw-bold text-uppercase">Itinerary</h2><div class="u-mt-6 d-grid u-gap-3">${t.itinerary.map((step, i) => `<div class="included-row d-flex align-items-start u-gap-3"><span class="fw-bold text-terracotta">${i + 1}.</span><span>${esc(step)}</span></div>`).join("")}</div>`
    : "";
  const notIncludedHtml = t.notIncluded && t.notIncluded.length
    ? `<h2 class="u-mt-10 fs-4xl fw-bold text-uppercase">What's Not Included</h2><div class="u-mt-6 d-grid u-gap-3">${t.notIncluded.map((x) => `<div class="included-row d-flex align-items-start u-gap-3">${icon("info", "icon-5 u-mt-0.5 text-terracotta")}<span>${esc(x)}</span></div>`).join("")}</div>`
    : "";
  const faqHtml = t.faq && t.faq.length
    ? `<h2 class="u-mt-10 fs-4xl fw-bold text-uppercase">Frequently Asked Questions</h2><div class="u-mt-6 d-grid u-gap-3">${t.faq.map((item) => `<div class="included-row"><p class="fw-semibold text-ink">${esc(item.q)}</p><p class="mt-1 fs-sm lh-24 text-fg-70">${esc(item.a)}</p></div>`).join("")}</div>`
    : "";
  document.getElementById("tour-root").innerHTML = `
  <section class="tour-hero">
    <img src="${heroImg}" alt="${esc(pageTitle)} experience in Hurghada">
    <div class="papyrus-texture d-flex align-items-center u-px-5 u-py-10 u-md-px-12 u-md-py-12">
      <div class="mw-xl">
        <a href="${categoryUrl(t.category)}" class="d-inline-flex align-items-center gap-2 fs-sm fw-semibold text-terracotta">${icon("arrow-left", "icon-sm")}${cat.title}</a>
        <h1 class="u-mt-6 fs-6xl fs-md-7xl fw-bold text-uppercase lh-1">${esc(pageTitle)}</h1>
        <div class="u-mt-6 d-flex flex-wrap align-items-center u-gap-5">
          <span class="font-display fs-4xl fw-bold text-terracotta">${esc(t.price)}</span>
          <span class="d-flex align-items-center gap-2 fs-sm text-fg-65">${icon("clock", "icon-sm")}${esc(t.timing)}</span>
        </div>
        <p class="u-mt-6 fs-lg lh-32 text-fg-70">${esc(heroCopy)}</p>
        <a class="btn btn-whatsapp btn-xl u-mt-8" href="${whatsappLink(t.name)}" target="_blank" rel="noreferrer">${icon("message-circle")}Book on WhatsApp</a>
      </div>
    </div>
  </section>
  <section class="container site-container tour-detail u-py-16">
    <div>
      <h2 class="fs-4xl fw-bold text-uppercase">What's Included</h2>
      <div class="u-mt-6 d-grid u-gap-3">
        ${t.highlights.map((x) => `<div class="included-row d-flex align-items-start u-gap-3">${icon("check", "icon-5 u-mt-0.5 text-terracotta")}<span>${esc(x)}</span></div>`).join("")}
      </div>
      ${overviewHtml}
      ${itineraryHtml}
      ${notIncludedHtml}
      ${faqHtml}
    </div>
    <aside class="bg-papyrus-deep-55 u-p-6">
      ${icon("info", "text-terracotta")}
      <h2 class="mt-3 fs-3xl fw-bold text-uppercase">Important information</h2>
      ${t.pickup ? `<p class="u-mt-3 fs-sm lh-24 text-fg-65"><strong class="text-ink">Pickup &amp; schedule:</strong> ${esc(t.pickup)}</p>` : ""}
      ${t.bring ? `<p class="u-mt-3 fs-sm lh-24 text-fg-65"><strong class="text-ink">What to bring:</strong> ${esc(t.bring)}</p>` : ""}
      <p class="u-mt-3 fs-sm lh-24 text-fg-65">${esc(t.bookingNote || "Schedule and pickup details can vary. Message our local team with your hotel and preferred date for current availability and confirmation.")}</p>
    </aside>
  </section>`;
  document.getElementById("mobile-book").innerHTML =
    `<a class="btn btn-whatsapp btn-xl w-100" href="${whatsappLink(t.name)}" target="_blank" rel="noreferrer">${icon("message-circle")}Book ${esc(t.name)}</a>`;
}

function notFound(msg) {
  document.title = `${msg} | Express Safari`;
  const root = document.getElementById("tour-root") || document.getElementById("cat-root");
  if (root) root.innerHTML = `<div class="d-flex align-items-center justify-content-center px-3" style="min-height:60vh"><div class="text-center mw-xl"><h1 class="fs-7xl fw-bold">404</h1><h2 class="mt-3 fs-xl fw-semibold">${msg}</h2><a class="btn btn-terracotta u-mt-6" href="index.html">Go home</a></div></div>`;
}

/* ----- start ----- */
document.addEventListener("DOMContentLoaded", () => {
  const h = document.getElementById("site-header"); if (h) h.outerHTML = siteHeader();
  const f = document.getElementById("site-footer"); if (f) f.outerHTML = siteFooter();
  const page = document.body.dataset.page;
  if (page === "home") initHome();
  if (page === "category") initCategory();
  if (page === "tour") initTour();
  // WhatsApp links: <a data-wa="optional tour name"> gets its href from tours.js
  document.querySelectorAll("[data-wa]").forEach((el) => { el.href = whatsappLink(el.dataset.wa || undefined); });
  // static icons written as <i data-icon="map-pin" class="..."></i>
  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.outerHTML = icon(el.dataset.icon, el.className);
  });
});
