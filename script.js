// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Nav border on scroll
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const closeMenu = () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); };
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("#site-nav a").forEach((a) => a.addEventListener("click", closeMenu));
addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });

// Typing effect
const phrases = [
  "AI-powered products",
  "ML models that ship",
  "full-stack web apps",
  "NLP & vision pipelines",
];
const typed = document.getElementById("typed");
if (!reduceMotion) {
  let p = 0, i = phrases[0].length, deleting = true;
  const tick = () => {
    const word = phrases[p];
    typed.textContent = word.slice(0, i);
    if (deleting) {
      i--;
      if (i < 0) { deleting = false; p = (p + 1) % phrases.length; i = 0; }
    } else {
      i++;
      if (i > phrases[p].length) { deleting = true; setTimeout(tick, 1600); return; }
    }
    setTimeout(tick, deleting ? 40 : 80);
  };
  setTimeout(tick, 2200);
}

// Reveal sections on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Neural-network style background
const canvas = document.getElementById("net");
const ctx = canvas.getContext("2d");
let nodes = [];
let mouse = { x: -9999, y: -9999 };

function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(90, Math.floor((innerWidth * innerHeight) / 16000));
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    vx: (Math.random() - 0.5) * 0.3,
    vy: (Math.random() - 0.5) * 0.3,
  }));
}

function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  const maxD = 130;
  for (const n of nodes) {
    if (!reduceMotion) {
      n.x += n.vx; n.y += n.vy;
      if (n.x < 0 || n.x > innerWidth) n.vx *= -1;
      if (n.y < 0 || n.y > innerHeight) n.vy *= -1;
    }
  }
  for (let a = 0; a < nodes.length; a++) {
    for (let b = a + 1; b < nodes.length; b++) {
      const dx = nodes[a].x - nodes[b].x, dy = nodes[a].y - nodes[b].y;
      const d = Math.hypot(dx, dy);
      if (d < maxD) {
        ctx.strokeStyle = `rgba(139,156,255,${0.18 * (1 - d / maxD)})`;
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(nodes[a].x, nodes[a].y); ctx.lineTo(nodes[b].x, nodes[b].y); ctx.stroke();
      }
    }
  }
  for (const n of nodes) {
    const near = Math.hypot(n.x - mouse.x, n.y - mouse.y) < 140;
    ctx.fillStyle = near ? "rgba(124,242,196,.95)" : "rgba(124,242,196,.45)";
    ctx.beginPath(); ctx.arc(n.x, n.y, near ? 2.6 : 1.6, 0, Math.PI * 2); ctx.fill();
  }
  if (!reduceMotion) requestAnimationFrame(draw);
}

addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });
addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
resize();
draw();

/* ================= PROJECT DETAILS MODAL =================
   To add screenshots: drop images into images/<project>/ and list them under "shots".
   Use mobile: true for phone-sized screenshots so they display at phone proportions.
   After replacing or editing a screenshot, bump SHOTS_VERSION so browsers load the new file. */
const SHOTS_VERSION = 4;
const shotUrl = (src) => `${src}?v=${SHOTS_VERSION}`;
const GITHUB = "https://github.com/09lakshya";
const PROJECTS = {
  /*ringside: {
    tag: "Featured · 3D Web · Live",
    title: "Ringside — Doughnut Shop",
    desc: [
      "Ringside is a concept website for a fictional small-batch brioche doughnut shop. A real-time 3D doughnut, scroll-driven storytelling and a build-your-own box bring a neighbourhood bakery to life. The brand and menu are sample content made for this portfolio.",
    ],
    features: [
      "Real-time 3D doughnut rendered with Three.js and WebGL",
      "Scroll-driven animations with GSAP ScrollTrigger and Lenis smooth scrolling",
      "Build-your-own box: tap flavours to fill a box, tap one in the box to swap it",
      "Live shop status that changes through the day, from proofing to frying to sold out",
      "Flavour menu with allergen info and a step-by-step look at how the dough is made",
    ],
    tech: ["JavaScript", "Three.js", "WebGL", "GSAP", "ScrollTrigger", "Lenis", "Vite", "Vercel"],
    links: [{ label: "Visit live site", href: "https://ring-side.vercel.app/", primary: true }],
    shots: [
      { src: "images/ringside/ringside1.webp", video: "images/ringside/ringside-showcase.mp4", caption: "Walkthrough video" },
      { src: "images/ringside/ringside1.webp", caption: "Hero: \"Fried at 4. Gone by 11.\" with live shop status" },
      // { src: "images/ringside/ringside2.webp", caption: "Flavour menu: Midnight Cocoa in real-time 3D" },
      // { src: "images/ringside/ringside3.webp", caption: "Scroll-driven exploded view: what's inside one ring" },
      // { src: "images/ringside/ringside4.webp", caption: "Build a box of six" },
    ],
  },
  saanjh: {
    tag: "Featured · Web · Live",
    title: "Saanjh — Bridal Studio",
    desc: [
      "A concept website for Saanjh, a fictional bridal makeup studio and academy, made to show salons what their own site could do. The studio, prices, batches and photos are sample content.",
    ],
    features: [
      "Hero with this week's open trial slots and the trial fee up front",
      "\"Plan your wedding week\": tabs for haldi, mehendi, sangeet, muhurtham and reception, each with its look, time in the chair and starting price",
      "Clear rate card for bridal, party and hair & draping",
      "Trial-booking form that composes a WhatsApp message, with no backend needed",
      "Academy courses with next batch dates, and an FAQ",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    links: [{ label: "Visit live site", href: "https://saanjh-salon-concept.vercel.app/", primary: true }],
    shots: [
      { src: "images/saanjh/saanjh1.webp", video: "images/saanjh/Saanjh-Walkthorugh.mp4", caption: "Walkthrough video" },
      { src: "images/saanjh/saanjh1.webp", caption: "Hero: \"Still you at the 11 pm reception.\"" },
    ],
  },
  nightshift: {
    tag: "Featured · Web · Live",
    title: "Nightshift — 24/7 Gym",
    desc: [
      "A concept website for Nightshift Athletic Club, a fictional 24/7 strength and conditioning gym in Madhapur, Hyderabad, built for people who train after their shift ends. The club, coaches and prices are sample content.",
    ],
    features: [
      "Live \"Open now\" status in Hyderabad time with a countdown to the next class",
      "Night schedule with classes running until 2am",
      "Membership plans with no lock-in, plus drop-in pricing",
      "Coach profiles, programs and a location section with a map",
      "Scroll-in animations with Framer Motion",
    ],
    tech: ["React", "Framer Motion", "Vite", "Vercel"],
    links: [{ label: "Visit live site", href: "https://nightshift-athletic-club.vercel.app/", primary: true }],
    shots: [
      { src: "images/nightshift/nightshift1.webp", video: "images/nightshift/nightshift-walkthrough.mp4", caption: "Walkthrough video" },
      { src: "images/nightshift/nightshift1.webp", caption: "Hero: \"Your shift ends. Ours doesn't.\"" },
    ],
  },
  terraandbean: {
    tag: "Featured · 3D Web · Live",
    title: "Terra & Bean — Specialty Café",
    desc: [
      "Terra & Bean is a concept website for a fictional specialty café serving Chikmagalur coffee, breakfast until noon and a courtyard under the neem tree. The menu, prices, address and hours are sample content made for this portfolio, and the reservation form is a demonstration that sends nothing.",
    ],
    features: [
      "3D hero: a coffee cup on a travertine table lit by morning sun through leaves, with live steam",
      "\"From bean to cup\": one scroll-driven camera move that roasts green beans to brown, and plays in reverse",
      "Tabbed menu with dietary tags, a photo gallery with lightbox, and a validated reservation form",
      "Opening status in the hero calculated from the visitor's local time",
      "Poster fallback, lazy-loaded 3D and reduced-motion support; about 60 fps through the scroll scene",
    ],
    tech: ["React 19", "TypeScript", "Three.js", "React Three Fiber", "GSAP", "ScrollTrigger", "Lenis", "Tailwind CSS", "Vite", "Vercel"],
    links: [{ label: "Visit live site", href: "https://terra-and-bean.vercel.app/", primary: true }],
    shots: [
      { src: "images/terraandbean/terraandbean1.webp", video: "images/terraandbean/t%26b%20walkthrough.mp4", caption: "Walkthrough video" },
      { src: "images/terraandbean/terraandbean1.webp", caption: "Hero: \"Good coffee. Better company.\"" },
    ],
  },
  chronos: {
    tag: "Featured · Interactive Web · Live",
    title: "Chronos — Temporal Interface",
    desc: [
      "An immersive, cinematic time-travel experience. Pick a destination on a timeline, initiate a jump through an animated black-hole portal, and the whole interface re-themes itself for the era you land in, from Ancient Egypt to the Renaissance, Apollo 11, the present and the future.",
    ],
    features: [
      "Real-time WebGL black-hole portal with accretion disk and particle field (Three.js)",
      "Interactive timeline: click an era or use keys 1–5 / ←→, Enter to jump",
      "Per-era pages with procedural illustrations, key facts and historical notes",
      "GSAP-driven transitions, Lenis smooth scrolling and Web Audio sound design",
      "Deployed on Vercel",
    ],
    tech: ["React", "Three.js", "WebGL", "GSAP", "Lenis", "Web Audio", "Vite", "Vercel"],
    links: [{ label: "Visit live site", href: "https://chronos-lakshya.vercel.app/", primary: true }],
    shots: [
      { src: "images/chronos/chronos1.webp", video: "images/chronos/chronos-demo.mp4", caption: "Walkthrough video" },
      { src: "images/chronos/chronos1.webp", caption: "Hero: \"Beyond the Limits of Time\"" },
      // { src: "images/chronos/chronos2.webp", caption: "Timeline: pick a point in time" },
      // { src: "images/chronos/chronos3.webp", caption: "Arrival: Ancient Egypt" },
      // { src: "images/chronos/chronos4.webp", caption: "Era facts and historical notes" },
    ],
  },*/
  invexo: {
    tag: "FinTech ML · Live",
    title: "Invexo",
    desc: [
      "A real-time AI stock analytics dashboard for Indian markets (NSE/BSE). Invexo combines live market streaming, quantitative technical indicators, financial news-sentiment analysis and machine-learning price predictions in one responsive interface.",
      "Predictions adapt to the market regime: in trending markets (high ADX) the model leans on momentum factors, while range-bound markets favour mean-reverting signals. A consensus score across seven indicators calibrates realistic confidence levels.",
    ],
    features: [
      "Live price streaming over a FastAPI WebSocket gateway",
      "Custom candlestick engine plus line-chart toggle with an OHLC hover HUD",
      "XGBoost price prediction with regime-aware weighting",
      "FinBERT and lexicon-based, recency-weighted news sentiment",
      "Consensus confidence across EMA, MACD, RSI, Stochastics, Bollinger Bands, sentiment and fundamentals",
    ],
    tech: ["Next.js", "React", "Tailwind CSS", "Chart.js", "Python", "FastAPI", "WebSockets", "XGBoost", "FinBERT", "Pandas"],
    links: [{ label: "Visit live site", href: "https://invexo.co.in/", primary: true }, { label: "GitHub", href: `${GITHUB}/Invexo` }],
    shots: [
      { src: "images/invexo/invexo1.webp", caption: "Sign-in page, desktop" },
      { src: "images/invexo/invexo2.webp", caption: "Dashboard", mobile: true },
      { src: "images/invexo/invexo3.webp", caption: "AI Assistant", mobile: true },
      { src: "images/invexo/invexo4.webp", caption: "Reliance Stock card", mobile: true },
    ],
  },
  stylesync: {
    tag: "Computer Vision",
    title: "StyleSync — Smart Digital Wardrobe",
    desc: [
      "An AI-assisted digital wardrobe. Users photograph their clothes to digitise their closet, get personalised outfit recommendations, track wardrobe analytics and avoid duplicate purchases.",
      "Every item is embedded with OpenAI's CLIP model (512-dimension vectors). When you're shopping, StyleSync compares the new item against your wardrobe using cosine similarity and warns you if you already own something similar.",
    ],
    features: [
      "Category-based wardrobe inventory with Cloudinary image hosting",
      "Duplicate-purchase check using CLIP visual-similarity search",
      "Outfit pairing by colour harmony, season and occasion",
      "OpenCV preprocessing (CLAHE) and K-Means dominant-colour extraction",
      "JWT + bcrypt authentication on a layered FastAPI modular monolith",
    ],
    tech: ["React 19", "Vite", "TypeScript", "Tailwind CSS", "TanStack Query", "FastAPI", "SQLAlchemy", "PyTorch", "CLIP", "OpenCV"],
    links: [{ label: "GitHub", href: `${GITHUB}/Style-Sync`, primary: true }],
    shots: [
      { src: "images/stylesync/stylesync1.webp", caption: "Sign-in page" },
      { src: "images/stylesync/stylesync2.webp", caption: "Account creation with style profile" },
    ],
  },
  sip: {
    tag: "Finance tool",
    title: "SIP / SWP Calculator",
    desc: [
      "A web calculator for mutual-fund planning. It estimates how a Systematic Investment Plan (SIP) grows over time, and how long a corpus lasts under a Systematic Withdrawal Plan (SWP).",
    ],
    features: [
      "SIP mode: monthly contribution, expected return and duration give you the future value",
      "SWP mode: corpus, withdrawal amount and return show you the remaining balance over time",
      "Instant recalculation as inputs change",
    ],
    tech: ["React", "JavaScript", "CSS"],
    links: [{ label: "GitHub", href: `${GITHUB}/SIP-SWP-Calculator`, primary: true }],
    shots: [],
    comingSoon: "Under active development — Preview dropping soon",
  },
  fitindia: {
    tag: "Web",
    title: "FIT INDIA",
    desc: [
      "A front-end web project for a fitness-membership campaign, built from scratch with plain HTML, CSS and JavaScript. It features a full-bleed imagery layout with a membership sign-up card and UPI QR payment.",
    ],
    features: [
      "Membership form with name and phone-number fields",
      "UPI QR-code payment section",
      "Full-bleed background imagery with a centred sign-up card",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    links: [{ label: "GitHub", href: `${GITHUB}/FIT-INDIA-PROJECT`, primary: true }],
    shots: [
      { src: "images/fitindia/fip1.webp", caption: "Membership page, desktop" },
      { src: "images/fitindia/fip2.webp", caption: "Exersice and Diet Plan", mobile: true },
    ],
  },
  /*offbeat: {
    tag: "Web · Live",
    title: "Offbeat — Weekend Trips",
    desc: [
      "A concept landing page for Offbeat, a fictional weekend-trip brand running Friday-night departures from Hyderabad to waterfalls, forts and campsites, back by Sunday. Designed and built as a portfolio piece; the brand, trips and prices are sample content.",
    ],
    features: [
      "Hero section with upcoming departures in a trip carousel",
      "Three-step \"How it works\" walkthrough",
      "Booking form with seat counter and live price total",
      "FAQ section covering solo travel, inclusions, rain and cancellation policy",
      "Deployed on Netlify",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Netlify"],
    links: [{ label: "Visit live site", href: "https://offbeat-lakshya.netlify.app/", primary: true }],
    shots: [
      { src: "images/offbeat/offbeat1.webp", video: "images/offbeat/offbeat-demo.mp4", caption: "Walkthrough video" },
      { src: "images/offbeat/offbeat1.webp", caption: "Hero: \"Weekends are too short for boring\"" },
      // { src: "images/offbeat/offbeat2.webp", caption: "Departures carousel" },
      // { src: "images/offbeat/offbeat3.webp", caption: "Booking form with live price total" },
    ],
  },*/
  portfolio: {
    tag: "Web · Live",
    title: "Personal Portfolio Website",
    desc: [
      "The site you're on right now. A hand-built, dependency-free portfolio written in plain HTML, CSS and JavaScript, designed to load fast and read well on any screen.",
    ],
    features: [
      "Interactive animated canvas background that responds to the cursor",
      "Scroll-triggered section reveals using IntersectionObserver",
      "Project detail modal with screenshot gallery, full-screen viewer and swipe support",
      "Responsive layout with a collapsible mobile menu",
      "Hosted on GitHub Pages",
    ],
    tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
    links: [
      { label: "GitHub", href: `${GITHUB}/my-portfolio`, primary: true },
    ],
    shots: [],
    comingSoon: "You're looking at it ✦",
  },
};

const modal = document.getElementById("project-modal");
const $ = (id) => document.getElementById(id);
const stage = modal.querySelector(".gallery-stage");
const img = $("pm-img");
const empty = modal.querySelector(".gallery-empty");
const viewer = $("pm-viewer");
const viewerImg = $("pm-viewer-img");
const video = $("pm-video");
let shots = [], idx = 0, lastFocus = null;

const shotCache = new Map();
let shotToken = 0;
function loadShot(url) {
  if (!shotCache.has(url)) {
    const im = new Image();
    im.decoding = "async";
    im.src = url;
    shotCache.set(url, im.decode().catch(() => { }));
  }
  return shotCache.get(url);
}
function showShot(i) {
  if (!shots.length) return;
  idx = (i + shots.length) % shots.length;
  const s = shots[idx];
  const url = shotUrl(s.src);
  const token = ++shotToken;
  // Video shot: play it in the stage instead of the image (src is its poster/thumbnail)
  video.hidden = !s.video;
  if (s.video) {
    img.hidden = true;
    stage.classList.remove("mobile-shot");
    if (video.getAttribute("src") !== s.video) { video.poster = url; video.src = s.video; }
    video.play().catch(() => { });
  } else {
    video.pause();
  }
  // Decode off-screen first, then swap in one frame: no blank or half-drawn image.
  loadShot(url).then(() => {
    if (token !== shotToken || s.video) return; // a newer switch happened meanwhile, or this is a video
    img.src = url;
    img.alt = s.caption;
    img.hidden = false;
    stage.classList.toggle("mobile-shot", !!s.mobile);
  });
  $("pm-caption").textContent = `${s.caption}  ·  ${idx + 1} / ${shots.length}`;
  viewerImg.src = shotUrl(s.src);
  viewerImg.alt = s.caption;
  $("pm-viewer-caption").textContent = $("pm-caption").textContent;
  $("pm-thumbs").querySelectorAll("button").forEach((b, j) => b.classList.toggle("active", j === idx));
}

function openProject(key) {
  const p = PROJECTS[key];
  if (!p) return;
  lastFocus = document.activeElement;
  $("pm-tag").textContent = p.tag;
  $("pm-title").textContent = p.title;
  $("pm-desc").innerHTML = p.desc.map((d) => `<p>${d}</p>`).join("");
  $("pm-features").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
  $("pm-tech").innerHTML = p.tech.map((t) => `<li>${t}</li>`).join("");
  $("pm-links").innerHTML = p.links
    .map((l) => `<a class="btn${l.primary ? " primary" : ""}" href="${l.href}" target="_blank" rel="noopener">${l.label}</a>`)
    .join("");

  shots = p.shots;
  shots.forEach((sh) => loadShot(shotUrl(sh.src))); // warm every screenshot of this project
  const has = shots.length > 0;
  img.hidden = !has;
  video.pause();
  video.hidden = true;
  empty.hidden = has;
  empty.textContent = p.comingSoon || "Screenshots coming soon";
  modal.querySelectorAll(".g-nav").forEach((b) => (b.hidden = shots.length < 2));
  closeViewer();
  $("pm-caption").textContent = "";
  $("pm-thumbs").innerHTML = shots
    .map((s, j) => `<button${s.video ? ' class="is-video"' : ""} aria-label="${s.video ? "Video" : "Screenshot"} ${j + 1}: ${s.caption}"><img src="${shotUrl(s.src)}" alt="" loading="lazy" /></button>`)
    .join("");
  $("pm-thumbs").querySelectorAll("button").forEach((b, j) => b.addEventListener("click", () => showShot(j)));
  stage.classList.remove("mobile-shot");
  showShot(0);

  modal.showModal();
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-inner").scrollTop = 0;
}

modal.addEventListener("close", () => {
  video.pause();
  document.body.classList.remove("modal-open");
  if (lastFocus) lastFocus.focus();
});
modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); }); // backdrop click
modal.querySelectorAll(".g-nav.prev").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); showShot(idx - 1); }));
modal.querySelectorAll(".g-nav.next").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); showShot(idx + 1); }));
modal.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") showShot(idx - 1);
  if (e.key === "ArrowRight") showShot(idx + 1);
  // Esc closes the full-screen view first, not the whole popup
  if (e.key === "Escape" && !viewer.hidden) { e.preventDefault(); closeViewer(); }
});

// Click the screenshot to view it full-screen on the same page
function openViewer() {
  if (!shots.length || shots[idx].video) return;
  viewer.hidden = false;
  viewer.querySelector(".viewer-close").focus();
}
function closeViewer() {
  if (viewer.hidden) return;
  viewer.hidden = true;
  img.focus({ preventScroll: true });
}
img.addEventListener("click", openViewer);
viewer.querySelector(".viewer-close").addEventListener("click", closeViewer); // only the ✕ (or Esc) closes it

// Swipe between screenshots on touch screens
[stage, viewer].forEach((el) => {
  let touchX = null;
  el.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) showShot(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  });
});


// Whole card is clickable (mouse, tap, Enter or Space)
document.querySelectorAll(".card[data-project]").forEach((card) => {
  card.addEventListener("click", () => openProject(card.dataset.project));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(card.dataset.project); }
  });
});

// ---------- PROJECT CAROUSEL (one card at a time) ----------
// Cards are stacked in place; a fractional position `pos` is eased toward the
// target index every animation frame and each card is styled from its distance
// to `pos`, so the crossfade/blur is continuous and never waits on native scroll.
(() => {
  const track = document.getElementById("project-track");
  if (!track) return;
  const cards = [...track.querySelectorAll(".card")];
  const btns = document.querySelectorAll(".car-btn");
  const nav = document.querySelector(".carousel-nav");
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const last = cards.length - 1;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  cards.forEach((c, i) => c.style.setProperty("--i", i));

  let pos = 0, target = 0, raf = 0, prevT = 0, dragging = false;

  const render = () => {
    const still = calm.matches;
    const near = Math.round(pos);
    cards.forEach((c, i) => {
      const d = i - pos;                       // <0: already passed, >0: upcoming
      const a = Math.min(1, Math.abs(d));
      const e = a * a * (3 - 2 * a);           // smoothstep for soft in/out
      c.style.setProperty("--tx", `${still ? 0 : (clamp(d, -1, 1) * 56).toFixed(2)}px`);
      c.style.setProperty("--s", still ? 1 : (1 - e * 0.07).toFixed(4));
      c.style.setProperty("--o", (1 - e).toFixed(4));
      c.style.setProperty("--b", `${still ? 0 : (e * 8).toFixed(2)}px`);
      c.style.visibility = a >= 1 ? "hidden" : "";
      c.style.zIndex = i === near ? 2 : 1;
      c.style.pointerEvents = i === near ? "" : "none";
      c.tabIndex = i === near ? 0 : -1;
      c.setAttribute("aria-hidden", i === near ? "false" : "true");
    });
    btns.forEach((b) => { b.disabled = b.dataset.dir === "-1" ? target <= 0 : target >= last; });
  };

  // Frame-rate independent exponential ease toward the target (interruptible)
  const tick = (t) => {
    const dt = prevT ? Math.min(64, t - prevT) : 16;
    prevT = t;
    if (!dragging) {
      const k = 1 - Math.exp(-dt / (calm.matches ? 60 : 140));
      pos += (target - pos) * k;
      if (Math.abs(target - pos) < 0.0005) pos = target;
    }
    render();
    raf = pos !== target || dragging ? requestAnimationFrame(tick) : 0;
    if (!raf) prevT = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const go = (i) => { target = clamp(i, 0, last); kick(); };

  nav.hidden = last < 1;
  btns.forEach((b) => b.addEventListener("click", () => go(target + +b.dataset.dir)));
  render();

  // Arrow keys when a card is focused
  track.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    go(target + (e.key === "ArrowRight" ? 1 : -1));
    cards[target].focus({ preventScroll: true });
  });

  // Drag / swipe (mouse, pen, touch). Position follows the finger 1:1.
  let startX = 0, startY = 0, startPos = 0, moved = false, down = false, lastX = 0, lastT = 0, vel = 0;
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    down = true; moved = false;
    startX = lastX = e.clientX; startY = e.clientY; lastT = e.timeStamp; vel = 0;
    startPos = pos;
  });
  addEventListener("pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!moved) {
      if (Math.abs(dx) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) { down = false; return; }   // vertical: let page scroll
      moved = dragging = true; track.classList.add("dragging"); kick();
    }
    const w = track.clientWidth || 1;
    let p = startPos - dx / w;
    if (p < 0) p *= 0.3; else if (p > last) p = last + (p - last) * 0.3;  // rubber-band ends
    pos = p;
    const dt = e.timeStamp - lastT;
    if (dt > 0) vel = (e.clientX - lastX) / dt;
    lastX = e.clientX; lastT = e.timeStamp;
  });
  const release = () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    dragging = false; track.classList.remove("dragging");
    const dx = lastX - startX;
    let i = Math.round(pos);
    if (i === Math.round(startPos)) {
      if (dx < -40 || vel < -0.4) i++;
      else if (dx > 40 || vel > 0.4) i--;
    }
    go(i);
    const swallow = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
    track.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => track.removeEventListener("click", swallow, { capture: true }), 0);
  };
  addEventListener("pointerup", release);
  addEventListener("pointercancel", release);

  // Native image/link drag would steal the pointer (pointercancel) mid-swipe
  track.addEventListener("dragstart", (e) => e.preventDefault());

  // Horizontal trackpad / shift+wheel: one card per gesture.
  // Trackpads keep emitting decaying "momentum" events after a swipe, so a new
  // swipe can't be detected by waiting for silence alone. While locked, we also
  // unlock when the delta jumps up sharply (a fresh finger swipe on top of the
  // fading momentum) or when the direction reverses.
  let acc = 0, locked = false, idle = 0, firedAt = 0, lastAbs = 0, lastSign = 0;
  track.addEventListener("wheel", (e) => {
    const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0;
    if (!dx) return;
    e.preventDefault();
    const abs = Math.abs(dx), sign = Math.sign(dx);
    clearTimeout(idle);
    idle = setTimeout(() => { locked = false; acc = 0; lastAbs = 0; }, 120);
    if (locked) {
      const since = e.timeStamp - firedAt;
      const fresh = since > 220 && abs > 6 && (abs > lastAbs * 1.6 || sign !== lastSign);
      lastAbs = abs; lastSign = sign;
      if (!fresh) return;
      locked = false; acc = 0;
    }
    lastAbs = abs; lastSign = sign;
    acc += dx;
    if (Math.abs(acc) > 30) {
      go(target + Math.sign(acc));
      locked = true; firedAt = e.timeStamp; acc = 0;
    }
  }, { passive: false });
})();

// Once the page is idle, warm every project's screenshots (~0.9 MB total WebP) so the gallery opens instantly.
window.addEventListener("load", () => {
  const warm = () => Object.values(PROJECTS).forEach((p) => p.shots.forEach((s) => loadShot(shotUrl(s.src))));
  "requestIdleCallback" in window ? requestIdleCallback(warm, { timeout: 3000 }) : setTimeout(warm, 1500);
});
