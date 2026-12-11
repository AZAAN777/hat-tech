/* ============ EDIT ME ============ */
const CONFIG = {
  calendlyUrl: "https://calendly.com/harisadeela/30min",
  email: "azaancr99@gmail.com",
  // socials: [
  //   { label: "Instagram", url: "https://instagram.com/hattech" },
  //   { label: "YouTube", url: "https://youtube.com/@hattech" },
  //   { label: "LinkedIn", url: "https://linkedin.com/company/hattech" },
  //   { label: "TikTok", url: "https://tiktok.com/@hattech" }
  // ]
};

/* Portfolio: add one entry per video. ratio: "16:9" or "9:16" */
const PROJECTS = [
  { title: "Devin Jatho Style", category: "Social Media", video: "assets/videos/Devin-Jatho-Style.mp4", thumb: "assets/thumbnails/DevinJatho.png", ratio: "9:16" },
  //{ title: "Placeholder: Brand Promo", category: "Promotional", video: "assets/videos/promo-1.mp4", thumb: "assets/thumbnails/promo-1.jpg", ratio: "16:9" },
  { title: "John's Video", category: "YouTube", video: "assets/videos/John-Video-4.mp4", thumb: "assets/thumbnails/John.png", ratio: "9:16" },
  { title: "Air Bnb", category: "Ads", video: "assets/videos/Air-Bnb-Series-2.mp4", thumb: "assets/thumbnails/airbnb.png", ratio: "9:16" },
  { title: "Never Give Up", category: "Social Media", video: "assets/videos/Iman-Gadzhi-final.mp4", thumb: "assets/thumbnails/ImanGadzhi.png", ratio: "9:16" },
  //{ title: "Placeholder: Product Showcase", category: "Promotional", video: "assets/videos/product-1.mp4", thumb: "assets/thumbnails/product-1.jpg", ratio: "16:9" }
];
/* ================================= */

document.documentElement.classList.add("js");
const $ = (s, el = document) => el.querySelector(s);

/* Calendly + contact links */
function initLinks() {
  document.querySelectorAll(".js-book").forEach(a => {
    a.href = CONFIG.calendlyUrl; a.target = "_blank"; a.rel = "noopener";
  });
  const mail = $("#email"); mail.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + CONFIG.email;
  mail.target = "_blank"; mail.rel = "noopener"; mail.textContent = CONFIG.email;
  // $("#socials").innerHTML = CONFIG.socials.map(s =>
  //   `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join("");
  $("#year").textContent = new Date().getFullYear();
}

/* Nav */
function initNav() {
  const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 24);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const set = open => {
    menu.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => set(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) set(false); });
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
}

/* Portfolio */
function esc(s) { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; }

function projectCard(p) {
  const [w, h] = p.ratio.split(":").map(Number);
  const el = document.createElement("article");
  el.className = "proj rv " + (w >= h ? "wide" : "tall");
  el.dataset.cat = p.category;
  el.innerHTML = `
    <div class="media" style="aspect-ratio:${w}/${h}">
      <div class="ph">${esc(p.title)}<br>Add thumbnail: ${esc(p.thumb)}</div>
      <img src="${esc(p.thumb)}" alt="${esc(p.title)} thumbnail" loading="lazy">
      <button class="play" aria-label="Play ${esc(p.title)}"><b></b></button>
    </div>
    <div class="meta"><h3>${esc(p.title)}</h3><span>${esc(p.category)}</span></div>`;
  const img = $("img", el);
  img.addEventListener("error", () => img.remove());
  $(".play", el).addEventListener("click", () => playVideo(el, p));
  return el;
}

function playVideo(card, p) {
  const media = $(".media", card);
  document.querySelectorAll(".media video").forEach(v => v.pause()); /* one video at a time */
  const v = document.createElement("video");
  v.controls = true; v.playsInline = true; v.preload = "metadata"; v.src = p.video;
  v.addEventListener("error", () => {
    v.remove();
    const e = document.createElement("div");
    e.className = "err";
    e.innerHTML = `Video not found:<br>${esc(p.video)}`;
    media.append(e);
  });
  media.append(v);
  $(".play", media).remove();
  v.play().catch(() => { });
}

function initPortfolio() {
  const grid = $("#grid"), filters = $("#filters");
  grid.append(...PROJECTS.map(projectCard));
  const cats = ["All", ...new Set(PROJECTS.map(p => p.category))];
  filters.innerHTML = cats.map((c, i) =>
    `<button class="chip" aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    grid.querySelectorAll(".proj").forEach(c =>
      c.hidden = b.dataset.c !== "All" && c.dataset.cat !== b.dataset.c);
  });
}

/* Scroll reveal */
function initReveal() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
}

initLinks(); initNav(); initPortfolio(); initReveal();

/* Hero timecode */
(function () {
  const tc = $("#tc"); if (!tc || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const p = n => String(n).padStart(2, "0"), t0 = performance.now();
  (function tick(t) {
    const f = Math.floor((t - t0) / 40), s = Math.floor(f / 25);
    tc.textContent = `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}:${p(f % 25)}`;
    requestAnimationFrame(tick);
  })(t0);
})();
