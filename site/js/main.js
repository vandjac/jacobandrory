/* =========================================================
   SITE SETTINGS: edit these when things are ready
   ========================================================= */
const SITE = {
  // Paste your Zola links here once they exist, e.g.
  // rsvpUrl: "https://www.zola.com/wedding/jacobandrory/rsvp"
  rsvpUrl: "",
  registryUrl: "https://www.zola.com/registry/roryandjacob2027",
  // Ceremony start, Eastern Daylight Time (used by the countdown)
  weddingDate: "2027-08-20T16:00:00-04:00",
};

/* ---------- Zola links ---------- */
document.querySelectorAll("[data-link]").forEach((el) => {
  const url = SITE[el.dataset.link + "Url"];
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    el.removeAttribute("href");
    el.setAttribute("aria-disabled", "true");
    if (el.dataset.soon) el.textContent = el.dataset.soon;
  }
});

/* ---------- Mobile nav ---------- */
const toggle = document.querySelector(".nav__toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".nav__links a").forEach((a) =>
    a.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- Nav turns solid after scrolling past the hero ---------- */
const nav = document.querySelector(".nav--over");
if (nav) {
  const onScroll = () => nav.classList.toggle("nav--solid", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ---------- Countdown ---------- */
const cd = document.querySelector("[data-countdown]");
if (cd) {
  const target = new Date(SITE.weddingDate).getTime();
  const parts = {
    days: cd.querySelector("[data-days]"),
    hours: cd.querySelector("[data-hours]"),
    mins: cd.querySelector("[data-mins]"),
  };
  const tick = () => {
    let diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / 86400000);
    diff -= d * 86400000;
    const h = Math.floor(diff / 3600000);
    diff -= h * 3600000;
    const m = Math.floor(diff / 60000);
    parts.days.textContent = d;
    parts.hours.textContent = h;
    parts.mins.textContent = m;
  };
  tick();
  setInterval(tick, 30000);
}

/* ---------- Fade sections in as you scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { rootMargin: "0px 0px -8% 0px" }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* ---------- Photo lightbox ---------- */
const gallery = document.querySelectorAll(".gallery button");
if (gallery.length) {
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-label", "Photo viewer");
  lb.innerHTML =
    '<img alt="">' +
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous photo">&#8249;</button>' +
    '<button class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lb);
  const img = lb.querySelector("img");
  let i = 0;
  const show = (n) => {
    i = (n + gallery.length) % gallery.length;
    const src = gallery[i].querySelector("img");
    img.src = src.src;
    img.alt = src.alt;
  };
  const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
  gallery.forEach((b, n) => b.addEventListener("click", () => {
    show(n);
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }));
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = (e) => { e.stopPropagation(); show(i - 1); };
  lb.querySelector(".lb-next").onclick = (e) => { e.stopPropagation(); show(i + 1); };
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  // Swipe on phones
  let x0 = null;
  lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
}
