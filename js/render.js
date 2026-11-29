/** Builds every section from SITE_CONFIG without using innerHTML. */

const SVG = "http://www.w3.org/2000/svg";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ICONS = {
  menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
  close: ["M6 6l12 12", "M18 6L6 18"],
  sun: ["M12 3v2", "M12 19v2", "M4.2 4.2l1.4 1.4", "M18.4 18.4l1.4 1.4", "M3 12h2", "M19 12h2", "M4.2 19.8l1.4-1.4", "M18.4 5.6l1.4-1.4", "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"],
  moon: ["M21 14.5A8.5 8.5 0 0 1 9.5 3 7 7 0 1 0 21 14.5z"],
  mail: ["M4 6h16v12H4z", "M4 7l8 6 8-6"],
  download: ["M12 4v11", "M8 11l4 4 4-4", "M5 20h14"],
  "external-link": ["M14 5h5v5", "M19 5l-9 9", "M10 5H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4"],
  "arrow-up-right": ["M7 17 17 7", "M9 7h8v8"],
  github: ["M9 19c-4.5 1.5-5-2.5-7-3", "M15 22v-3.5a4.2 4.2 0 0 0-1.2-3.2C17.2 15 20 13 20 9.2a4.4 4.4 0 0 0-1.2-3.2 4.2 4.2 0 0 0-.1-3s-1.1-.3-3.6 1.4a12.3 12.3 0 0 0-6.2 0C6.4 2.7 5.3 3 5.3 3a4.2 4.2 0 0 0-.1 3A4.4 4.4 0 0 0 4 9.2C4 13 6.8 15 10.2 15.3A4.2 4.2 0 0 0 9 18.5V22"],
  linkedin: ["M6 9v11", "M6 4.5v.2", "M10 20v-6.2a3 3 0 0 1 6 0V20", "M10 11.5V20"],
  instagram: ["M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z", "M12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z", "M17.4 6.6h.1"],
  whatsapp: ["M6 19.2 7.2 16A7.2 7.2 0 1 1 12 20.2", "M9.2 10.6c.3 2.2 2.3 3.6 4.2 3.5"],
  x: ["M5 5l14 14", "M19 5 5 19"],
  youtube: ["M4 8.2A2.8 2.8 0 0 1 6.8 5.4h10.4A2.8 2.8 0 0 1 20 8.2v7.6a2.8 2.8 0 0 1-2.8 2.8H6.8A2.8 2.8 0 0 1 4 15.8z", "M11 10.2 15 12l-4 1.8z"],
  trophy: ["M6 9H4.5a2.5 2.5 0 0 1 0-5H6", "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", "M4 22h16", "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", "M18 2H6v7a6 6 0 0 0 12 0V2z"],
  "chevron-down": ["M6 9l6 6 6-6"],
  code: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
  database: ["M12 3c4.97 0 9 1.34 9 3s-4.03 3-9 3-9-1.34-9-3 4.03-3 9-3z", "M3 6v12c0 1.66 4.03 3 9 3s9-1.34 9-3V6", "M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"],
  terminal: ["M4 17l6-6-6-6", "M12 19h8"],
  globe: ["M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],
  ai: ["M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"]
};

const SOCIALS = [
  ["instagram", "Instagram"],
  ["linkedin", "LinkedIn"],
  ["github", "GitHub"],
  ["x", "X"],
  ["youtube", "YouTube"]
];

const projectsById = new Map();
let dialogTrigger = null;

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([key, value]) => {
    if (value == null || value === false) return;
    if (key === "class") node.className = String(value);
    else if (key === "text") node.textContent = String(value);
    else node.setAttribute(key, String(value));
  });
  const list = Array.isArray(children) ? children : [children];
  list.forEach((child) => {
    if (child == null || child === false) return;
    node.append(typeof child === "string" ? document.createTextNode(child) : child);
  });
  return node;
}

export function safeUrl(url) {
  if (typeof url !== "string") return "";
  const value = url.trim();
  if (!value || value.startsWith("//") || /^(javascript|data):/i.test(value)) return "";
  if (/^(https?:|mailto:)/i.test(value)) return value;
  if (/^[a-z][a-z0-9+.-]*:/i.test(value)) return "";
  if (value.startsWith("/") || value.startsWith("./") || value.startsWith("../") || /^[\w.-]+\//.test(value) || /^[\w.-]+\.[\w.-]+$/.test(value)) {
    return value;
  }
  return "";
}

export function formatDate(value) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(value || ""));
  if (!match) return "";
  const month = MONTHS[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : "";
}

export function initial(name) {
  const letter = Array.from(String(name || "").trim())[0] || "?";
  return letter.toUpperCase();
}

export function icon(name) {
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  (ICONS[name] || []).forEach((d) => {
    const path = document.createElementNS(SVG, "path");
    path.setAttribute("d", d);
    svg.append(path);
  });
  return svg;
}

function slug(text) {
  return String(text || "item").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function channel(hex) {
  const value = Number.parseInt(hex, 16) / 255;
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

function contrast(fg, bg) {
  const lum = (hex) => {
    const raw = hex.slice(1);
    return 0.2126 * channel(raw.slice(0, 2)) + 0.7152 * channel(raw.slice(2, 4)) + 0.0722 * channel(raw.slice(4, 6));
  };
  const a = lum(fg);
  const b = lum(bg);
  const light = Math.max(a, b);
  const dark = Math.min(a, b);
  return (light + 0.05) / (dark + 0.05);
}

function applyAccent(accent) {
  if (!/^#[0-9a-f]{6}$/i.test(accent || "")) return;
  const root = document.documentElement;
  if (contrast(accent, "#07080b") >= 4.5) root.style.setProperty("--accent-config", accent);
  if (contrast(accent, "#f6f7fb") >= 4.5) root.style.setProperty("--accent-config-light", accent);
}

function absoluteUrl(siteUrl, path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  try {
    return new URL(path, siteUrl || window.location.href).href;
  } catch (error) {
    return "";
  }
}

function setMeta(selector, content) {
  const node = document.head.querySelector(selector);
  if (node && content) node.setAttribute("content", content);
}

function applySeo(config) {
  const seo = config.seo || {};
  const pathname = window.location.pathname.toLowerCase();
  if (pathname.includes("about.html")) {
    document.title = `About | ${config.name || "Portfolio"}`;
  } else if (pathname.includes("projects.html")) {
    document.title = `Projects | ${config.name || "Portfolio"}`;
  } else if (seo.title) {
    document.title = seo.title;
  }
  setMeta('meta[name="description"]', seo.description);
  setMeta('meta[property="og:title"]', seo.title);
  setMeta('meta[property="og:description"]', seo.description);
  setMeta('meta[name="twitter:title"]', seo.title);
  setMeta('meta[name="twitter:description"]', seo.description);
  if (seo.siteUrl) {
    setMeta('meta[property="og:url"]', seo.siteUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", seo.siteUrl);
  }
  const image = absoluteUrl(seo.siteUrl, seo.ogImage);
  setMeta('meta[property="og:image"]', image);
  setMeta('meta[name="twitter:image"]', image);
  const script = document.getElementById("person-json");
  if (!script) return;
  const sameAs = SOCIALS.map(([key]) => safeUrl((config.socials || {})[key])).filter((url) => /^https?:/i.test(url));
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.name || "",
    jobTitle: config.role || "",
    url: seo.siteUrl || "",
    sameAs
  });
}

function externalAnchor(href, className, label, iconName) {
  const url = safeUrl(href);
  if (!url || !/^https?:/i.test(url)) return null;
  return el("a", { class: className, href: url, target: "_blank", rel: "noopener noreferrer" }, [
    iconName ? icon(iconName) : null,
    label
  ]);
}

function socialList(socials, className) {
  const items = SOCIALS.map(([key, label]) => {
    const url = safeUrl((socials || {})[key]);
    if (!url || !/^https?:/i.test(url)) return null;
    return el("li", {}, [
      el("a", {
        class: "icon-btn",
        href: url,
        target: "_blank",
        rel: "noopener noreferrer",
        "aria-label": label
      }, [icon(key)])
    ]);
  }).filter(Boolean);
  if (!items.length) return null;
  return el("ul", { class: className || "cluster socials" }, items);
}

function cvLink(url, className) {
  const href = safeUrl(url);
  if (!href) return null;
  return el("a", {
    class: className,
    href,
    download: "",
    target: "_blank",
    rel: "noopener noreferrer"
  }, [icon("download"), "Download CV"]);
}

function show(id, node) {
  const section = document.getElementById(id);
  if (!section || !node) return;
  section.replaceChildren(node);
  section.hidden = false;
}

function hideSection(id, href) {
  const section = document.getElementById(id);
  if (section) section.hidden = true;
  if (!href) return;
  const link = document.querySelector(`#nav a[href="${href}"]`);
  const item = link ? link.closest("li") : null;
  if (item) item.hidden = true;
}

function renderNav(config) {
  const nav = document.getElementById("nav");
  if (!nav) return;

  const pathname = window.location.pathname.toLowerCase();
  const isAboutPage = pathname.includes("about.html");
  const isProjectsPage = pathname.includes("projects.html");
  const isHomePage = !isAboutPage && !isProjectsPage;

  const links = isHomePage ? [
    ["#top", "Home"],
    ["#about", "About"],
    ["#work", "Projects"],
    ["#stack", "Stack"],
    ["#achievements", "Achievements"],
    ["#contact", "Contact"]
  ] : (isAboutPage ? [
    ["index.html", "Home"],
    ["#about", "About"],
    ["projects.html", "Projects"],
    ["index.html#stack", "Stack"],
    ["index.html#achievements", "Achievements"],
    ["#contact", "Contact"]
  ] : [
    ["index.html", "Home"],
    ["about.html", "About"],
    ["#work", "Projects"],
    ["index.html#stack", "Stack"],
    ["index.html#achievements", "Achievements"],
    ["#contact", "Contact"]
  ]);

  nav.replaceChildren(
    el("a", { class: "nav__logo", href: isHomePage ? "#top" : "index.html", text: config.firstName || config.name || "Home" }),
    el("button", {
      class: "nav__toggle icon-btn",
      type: "button",
      "aria-expanded": "false",
      "aria-controls": "nav-menu",
      "aria-label": "Open menu"
    }, [icon("menu")]),
    el("div", { class: "nav__menu", id: "nav-menu" }, [
      el("ul", { class: "nav__links" }, links.map(([href, label]) => {
        const linkAttrs = { href, text: label };
        if (
          (label === "Home" && isHomePage) ||
          (label === "About" && isAboutPage) ||
          (label === "Projects" && isProjectsPage)
        ) {
          linkAttrs["aria-current"] = "page";
          linkAttrs.class = "active";
        }
        return el("li", {}, [el("a", linkAttrs)]);
      })),
      el("div", { class: "nav__actions" }, [
        el("button", {
          class: "icon-btn nav__theme",
          type: "button",
          "aria-label": "Switch to light theme",
          "aria-pressed": "false"
        }, [icon("sun")]),
        el("a", { class: "btn btn--primary nav__hire", href: "#contact", text: "Hire me" })
      ])
    ])
  );
}

function renderHero(config) {
  const photoUrl = safeUrl(config.photo);
  const frame = el("div", { class: "photo-frame", id: "hero-frame" });
  const fallback = el("span", { class: "hero__initial", text: initial(config.name), "aria-hidden": "true" });
  if (photoUrl) {
    const img = el("img", {
      src: photoUrl,
      alt: `Portrait of ${config.name || "the owner"}`,
      width: "800",
      height: "1000",
      loading: "eager",
      fetchpriority: "high"
    });
    img.addEventListener("error", () => {
      if (img.src.endsWith(".jpg")) {
        img.src = img.src.replace(/\.jpg$/i, ".webp");
      } else {
        frame.replaceChildren(fallback);
      }
    });
    frame.append(img);
    const preload = el("link", { rel: "preload", as: "image", href: photoUrl });
    document.head.append(preload);
  } else {
    frame.append(fallback);
  }

  const isEdit = window.location.hash === "#edit";
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nameStr = String(config.name || "");
  const titleAttrs = {
    class: `hero__title${nameStr.length >= 30 ? " hero__title--long" : ""}`,
    id: "hero-heading",
    "data-path": "name"
  };

  let titleChildren;
  if (isEdit || reduce) {
    titleAttrs.text = nameStr;
    titleChildren = [];
  } else {
    titleAttrs["aria-label"] = nameStr;
    titleChildren = Array.from(nameStr).map((ch, idx) => el("span", {
      class: "hero__letter",
      "aria-hidden": "true",
      style: `--i: ${idx}`,
      text: ch === " " ? "\u00a0" : ch
    }));
  }

  const pathname = window.location.pathname.toLowerCase();
  const isHomePage = !pathname.includes("about.html") && !pathname.includes("projects.html");
  const actions = el("div", { class: "cluster hero__actions hero-seq", style: "--seq: 2" }, [
    el("a", { class: "btn btn--primary", href: isHomePage ? "#work" : "projects.html", text: "View my work" }),
    el("a", { class: "btn", href: "#contact", text: "Let's talk" })
  ]);

  const socialsNode = socialList(config.socials);
  if (socialsNode) {
    socialsNode.classList.add("hero-seq");
    socialsNode.style.setProperty("--seq", "3");
  }

  const copy = el("div", { class: "hero__copy" }, [
    el("h1", titleAttrs, titleChildren),
    config.role ? el("p", { class: "hero__role hero-seq", style: "--seq: 0", "data-path": "role", text: config.role }) : null,
    config.tagline ? el("p", { class: "hero__tagline hero-seq", style: "--seq: 1", "data-path": "tagline", text: config.tagline }) : null,
    actions,
    cvLink(config.resumeUrl, "hero__cv hero-seq"),
    socialsNode
  ]);

  const glow = el("div", { class: "photo-glow", "aria-hidden": "true" });
  const orbit1 = el("div", { class: "photo-orbit orbit-1", "aria-hidden": "true" }, [el("span", { class: "photo-orbit__dot" })]);
  const orbit2 = el("div", { class: "photo-orbit orbit-2", "aria-hidden": "true" }, [el("span", { class: "photo-orbit__dot" })]);

  const statusPill = config.status ? el("p", { class: "status photo-status" }, [
    el("span", { class: "status__dot", "aria-hidden": "true" }),
    config.status
  ]) : null;

  const photoTilt = el("div", { class: "photo-tilt", id: "photo-tilt" }, [frame]);
  const photoFloat = el("div", { class: "photo-float", id: "photo-float" }, [photoTilt, statusPill]);

  show("hero", el("div", { class: "container hero__grid" }, [
    copy,
    el("div", { class: "hero-photo hero-seq", style: "--seq: 4" }, [
      glow,
      orbit1,
      orbit2,
      photoFloat,
      el("div", { class: "scroll-cue", "aria-hidden": "true" })
    ])
  ]));

  initHeroFloat(photoFloat);
  initHeroTilt({ hero: document.getElementById("hero"), tilt: photoTilt, frame, glow, orbits: [orbit1, orbit2] });
}

function initHeroFloat(photoFloat) {
  if (!photoFloat) return;
  const start = () => photoFloat.classList.add("is-floating");
  if (window.__introDone) {
    start();
    return;
  }
  window.addEventListener("intro:done", start, { once: true });
  window.setTimeout(start, 2600);
}

function initHeroTilt({ hero, tilt, frame, glow, orbits }) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hero || !tilt || !frame || reduce || !fine) return;

  const rawMax = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--tilt-max"));
  const maxDeg = Number.isFinite(rawMax) ? rawMax : 8;

  let targetRx = 0;
  let targetRy = 0;
  let targetPx = 0;
  let targetPy = 0;
  let curRx = 0;
  let curRy = 0;
  let curPx = 0;
  let curPy = 0;
  let rafId = 0;

  function tick() {
    curRx += (targetRx - curRx) * 0.08;
    curRy += (targetRy - curRy) * 0.08;
    curPx += (targetPx - curPx) * 0.08;
    curPy += (targetPy - curPy) * 0.08;

    tilt.style.transform = `perspective(1000px) rotateX(${curRx.toFixed(2)}deg) rotateY(${curRy.toFixed(2)}deg)`;
    if (glow) glow.style.translate = `${curPx.toFixed(2)}px ${curPy.toFixed(2)}px`;
    orbits.forEach((o, idx) => {
      const factor = idx === 0 ? 0.75 : 1;
      if (o) o.style.translate = `${(curPx * factor).toFixed(2)}px ${(curPy * factor).toFixed(2)}px`;
    });

    if (
      Math.abs(targetRx - curRx) > 0.02 ||
      Math.abs(targetRy - curRy) > 0.02 ||
      Math.abs(targetPx - curPx) > 0.02 ||
      Math.abs(targetPy - curPy) > 0.02
    ) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  hero.addEventListener("mousemove", (event) => {
    const rect = frame.getBoundingClientRect();
    const nx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)));
    const ny = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)));
    targetRy = nx * maxDeg;
    targetRx = -ny * maxDeg;
    targetPx = -nx * 8;
    targetPy = -ny * 8;
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  }, { passive: true });

  hero.addEventListener("mouseleave", () => {
    targetRx = 0;
    targetRy = 0;
    targetPx = 0;
    targetPy = 0;
    if (!rafId) rafId = window.requestAnimationFrame(tick);
  });
}

function renderProof(config) {
  const certCount = (config.certificates || []).length;
  const hackathonCount = (config.achievements || []).filter((item) => item && (item.type === "hackathon" || item.type === "ideathon")).length;
  const uniqueProjects = new Set(
    (config.projects || [])
      .map((p) => p && (p.title || p.number))
      .filter(Boolean)
  );
  const projectCount = uniqueProjects.size;

  const stats = [];
  if (certCount) stats.push({ value: certCount, suffix: "", label: "Certificates" });
  if (hackathonCount) stats.push({ value: hackathonCount, suffix: "", label: "Hackathon merit" });

  let hasProjectsStat = false;
  (config.stats || []).forEach((st) => {
    if (st && st.label) {
      if (st.label.toLowerCase() === "projects") {
        hasProjectsStat = true;
        stats.push({
          value: projectCount || (typeof st.value === "number" ? st.value : 8),
          suffix: st.suffix || "+",
          label: "Projects"
        });
      } else if (typeof st.value === "number") {
        stats.push({ value: st.value, suffix: st.suffix || "", label: st.label });
      }
    }
  });

  if (!hasProjectsStat && projectCount > 0) {
    stats.push({ value: projectCount, suffix: "+", label: "Projects" });
  }

  const chosen = stats.slice(0, 4);
  if (!chosen.length) {
    hideSection("proof");
    return;
  }
  show("proof", el("div", { class: "container hero-seq", style: "--seq: 5" }, [
    el("h2", { class: "sr-only", id: "proof-heading", text: "Key milestones" }),
    el("div", { class: "stats-strip" }, chosen.map((st) => el("div", { class: "stat" }, [
      el("p", {
        class: "stat__value",
        "data-target": String(st.value),
        "data-suffix": st.suffix,
        text: `0${st.suffix}`
      }),
      el("p", { class: "stat__label", text: st.label })
    ])))
  ]));
}

function renderAbout(config) {
  const photoUrl = safeUrl((config && config.photo) || "assets/img/indraajit.jpg");
  const photoImg = el("img", {
    src: photoUrl,
    alt: `Portrait of ${(config && config.name) || "Indraajit B"}`,
    width: "600",
    height: "750",
    loading: "lazy",
    decoding: "async",
    class: "about-photo__img"
  });
  photoImg.addEventListener("error", () => {
    if (photoImg.src.endsWith(".jpg")) {
      photoImg.src = photoImg.src.replace(/\.jpg$/i, ".webp");
    }
  });

  const photoCol = el("div", { class: "about-photo", "data-reveal": "", style: "--reveal-delay: 40ms" }, [
    photoImg
  ]);

  const heading = el("h2", { class: "section__title about-title", id: "about-heading", "data-reveal": "" }, [
    el("span", { class: "about-title__line", text: "Curious by nature." }),
    el("span", { class: "about-title__line about-title__accent", text: "Building with purpose." })
  ]);

  const aboutParagraphs = (config && config.about && config.about.length) ? config.about : [
    "I’m a Computer Science Engineering student with a strong interest in cybersecurity, AI, and building useful digital products. I enjoy exploring how technology works and turning ideas into practical applications.",
    "Through projects like TraceShield AI, LineGuard Assist, PollTrack AI, Learn Mate, and other productivity and learning tools, I’m continuously improving my skills in development, problem-solving, and UI/UX design.",
    "I believe in learning by building, experimenting with new ideas, and creating technology that solves real-world problems."
  ];

  const paragraphsNodes = aboutParagraphs.map((text, idx) => el("p", {
    class: "about-text",
    "data-reveal": "",
    style: `--reveal-delay: ${80 + idx * 60}ms`,
    text
  }));

  const textCol = el("div", { class: "about-content" }, [
    heading,
    el("div", { class: "about-text-wrap" }, paragraphsNodes)
  ]);

  const details = (config && config.aboutDetails && config.aboutDetails.length) ? config.aboutDetails : [
    { label: "Education", value: "B.E. Computer Science and Engineering" },
    { label: "College", value: "Mahendra Engineering College, Namakkal" },
    { label: "Career Focus", value: "AI & Cybersecurity" },
    { label: "Core Strengths", value: "Building AI Applications · Problem Solving · UI/UX Design" }
  ];

  const detailsList = el("div", { class: "about-details", "data-reveal": "", style: "--reveal-delay: 180ms" }, details.map((d) => el("div", { class: "about-detail-row" }, [
    el("span", { class: "about-detail-row__label", text: d.label }),
    el("span", { class: "about-detail-row__value", text: d.value })
  ])));

  show("about", el("div", { class: "container" }, [
    el("div", { class: "about-grid" }, [
      photoCol,
      textCol
    ]),
    detailsList
  ]));
}

function hasCase(project) {
  return Boolean(project.problem || project.role || (project.tools || []).length || project.result || project.learned);
}

function renderWork(config) {
  const projects = config.projects || [];
  if (!projects.length) {
    hideSection("work", "#work");
    return;
  }
  const EXCLUDED_TAGS = new Set(["html", "css"]);
  const isExcludedTag = (t) => EXCLUDED_TAGS.has(String(t || "").trim().toLowerCase());

  projectsById.clear();
  const tags = [];
  projects.forEach((project) => {
    (project.tags || []).forEach((tag) => {
      if (tag && !isExcludedTag(tag) && !tags.includes(tag)) tags.push(tag);
    });
  });

  const cards = projects.map((project, index) => {
    const id = `project-${slug(project.title)}`;
    projectsById.set(id, project);
    const projectTags = (project.tags || project.tech || [])
      .filter(Boolean)
      .filter((tag) => !isExcludedTag(tag));
    const features = (project.features || []).filter(Boolean);
    const liveHref = project.liveUrl || project.demo || "";
    const repoHref = project.repoUrl || project.github || "";
    const links = [
      externalAnchor(liveHref, "btn", "Live demo", "external-link"),
      externalAnchor(repoHref, "btn", "GitHub", "github")
    ].filter(Boolean);
    if (hasCase(project)) {
      links.push(el("button", {
        class: "btn",
        type: "button",
        "data-project": id,
        text: "View details"
      }));
    }
    const numText = project.number || String(index + 1).padStart(2, "0");
    const previewFeatures = features.slice(0, 4);
    const extraFeatures = features.slice(4);
    const panelId = `features-${slug(project.title)}-${index}`;

    const featuresBlock = features.length ? el("div", { class: "card__features" }, [
      el("p", { class: "card__features-label", text: "Key features" }),
      el("ul", { class: "card__features-list" }, previewFeatures.map((f) => el("li", { text: f }))),
      extraFeatures.length ? el("div", { class: "card__features-extra", id: panelId, hidden: "hidden" }, [
        el("ul", { class: "card__features-list" }, extraFeatures.map((f) => el("li", { text: f })))
      ]) : null,
      extraFeatures.length ? el("button", {
        type: "button",
        class: "card__features-toggle",
        "aria-expanded": "false",
        "aria-controls": panelId,
        text: `+${extraFeatures.length} more features`
      }) : null
    ]) : null;

    return el("article", {
      class: `card card--tint-${(index % 3) + 1}`,
      "data-reveal": "",
      "data-tags": projectTags.join("\u001f"),
      "data-item-type": "project",
      "data-item-index": String(index)
    }, [
      el("div", { class: "card__meta" }, [
        el("span", { class: "card__number", text: numText }),
        project.subtitle ? el("span", { class: "card__subtitle", text: project.subtitle }) : null,
        project.achievement ? el("span", { class: "card__achievement" }, [
          icon("trophy"),
          el("span", { text: project.achievement })
        ]) : null
      ]),
      el("h3", { class: "card__title", "data-path": `projects.${index}.title`, text: project.title || "Untitled project" }),
      (project.summary || project.description) ? el("p", { class: "card__summary", "data-path": `projects.${index}.summary`, text: project.summary || project.description }) : null,
      featuresBlock,
      projectTags.length ? el("div", { class: "card__tags-wrapper" }, [
        el("ul", { class: "cluster card__tags-chips" }, projectTags.map((tag) => el("li", {}, [
          el("span", { class: "chip chip--tag", text: tag })
        ])))
      ]) : null,
      links.length ? el("div", { class: "cluster card__links" }, links) : null
    ]);
  });

  const filterButtons = [
    el("button", { class: "chip", type: "button", "data-filter": "All", "aria-pressed": "true", text: "All" }),
    ...tags.map((tag) => el("button", { class: "chip", type: "button", "data-filter": tag, "aria-pressed": "false", text: tag }))
  ];

  const grid = el("div", { class: "work-grid", id: "work-grid" }, cards);
  const live = el("p", { class: "sr-only", id: "work-count", "aria-live": "polite" });
  const empty = el("div", { class: "work-empty", id: "work-empty", hidden: "hidden" }, [
    el("p", { text: "No projects with this tag yet." }),
    el("button", { class: "btn", type: "button", id: "work-reset", text: "Show all projects" })
  ]);

  const introBlock = el("div", { class: "projects-intro", "data-reveal": "", style: "--reveal-delay: 80ms" }, [
    el("h2", { class: "section__title projects-intro__title", id: "work-heading" }, [
      el("span", { text: "Featured" }),
      el("span", { class: "projects-intro__hl", text: "Projects" })
    ])
  ]);

  show("work", el("div", { class: "container" }, [
    el("div", { class: "section__head projects-head" }, [
      introBlock
    ]),
    live,
    grid,
    empty
  ]));

  grid.addEventListener("click", (event) => {
    const toggle = event.target.closest(".card__features-toggle");
    if (!toggle) return;
    const panelId = toggle.getAttribute("aria-controls");
    const panel = panelId ? document.getElementById(panelId) : null;
    if (!panel) return;
    const open = toggle.getAttribute("aria-expanded") === "true";
    panel.hidden = open;
    toggle.setAttribute("aria-expanded", !open ? "true" : "false");
    const extraCount = panel.querySelectorAll("li").length;
    toggle.textContent = !open ? "Show less" : `+${extraCount} more features`;
  });

  bindFilters();
  bindDialog();
}

function bindFilters() {
  const filters = document.getElementById("work-filters");
  const grid = document.getElementById("work-grid");
  const live = document.getElementById("work-count");
  const empty = document.getElementById("work-empty");
  const reset = document.getElementById("work-reset");
  if (!grid || !filters) return;

  function apply(tag) {
    let shown = 0;
    grid.querySelectorAll(".card").forEach((card) => {
      const tags = (card.getAttribute("data-tags") || "").split("\u001f").filter(Boolean);
      const match = tag === "All" || tags.includes(tag);
      card.classList.toggle("is-fading", !match);
      if (match) {
        card.hidden = false;
        shown += 1;
      }
    });
    window.setTimeout(() => {
      grid.querySelectorAll(".card.is-fading").forEach((card) => {
        card.hidden = true;
      });
    }, 180);
    if (filters) {
      filters.querySelectorAll("[data-filter]").forEach((button) => {
        button.setAttribute("aria-pressed", button.getAttribute("data-filter") === tag ? "true" : "false");
      });
    }
    if (empty) empty.hidden = shown !== 0;
    if (live) {
      live.textContent = shown === 0
        ? "No projects with this tag yet."
        : `Showing ${shown} ${shown === 1 ? "project" : "projects"}.`;
    }
  }

  if (filters) {
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      apply(button.getAttribute("data-filter") || "All");
    });
  }
  if (reset) reset.addEventListener("click", () => apply("All"));
}

function fillDialog(project) {
  const dialog = document.getElementById("project-dialog");
  if (!dialog) return;
  const tools = (project.tools || []).filter(Boolean);
  const blocks = el("div", {}, [
    project.problem ? el("div", { class: "dialog__block" }, [
      el("p", { class: "dialog__label", text: "Problem" }),
      el("p", { text: project.problem })
    ]) : null,
    project.role ? el("div", { class: "dialog__block" }, [
      el("p", { class: "dialog__label", text: "My role" }),
      el("p", { text: project.role })
    ]) : null,
    tools.length ? el("div", { class: "dialog__block" }, [
      el("p", { class: "dialog__label", text: "Tools" }),
      el("ul", { class: "cluster" }, tools.map((tool) => el("li", {}, [
        el("span", { class: "chip chip--tag", text: tool })
      ])))
    ]) : null,
    project.result ? el("div", { class: "dialog__block" }, [
      el("p", { class: "dialog__label", text: "Result" }),
      el("p", { text: project.result })
    ]) : null,
    project.learned ? el("div", { class: "dialog__block" }, [
      el("p", { class: "dialog__label", text: "What I learned" }),
      el("p", { text: project.learned })
    ]) : null
  ]);
  const links = el("div", { class: "cluster card__links dialog__block" }, [
    externalAnchor(project.liveUrl, "btn", "Live", "external-link"),
    externalAnchor(project.repoUrl, "btn", "Code", "github")
  ].filter(Boolean));
  dialog.replaceChildren(
    el("div", { class: "dialog__top" }, [
      el("h2", { id: "dialog-title", text: project.title || "Project" }),
      el("button", { class: "icon-btn", type: "button", id: "dialog-close", "aria-label": "Close" }, [icon("close")])
    ]),
    project.summary ? el("p", { class: "dialog__summary", text: project.summary }) : null,
    blocks,
    links.childNodes.length ? links : null
  );
  const close = dialog.querySelector("#dialog-close");
  if (close) close.addEventListener("click", () => dialog.close());
}

function openDialog(id, trigger) {
  const project = projectsById.get(id);
  const dialog = document.getElementById("project-dialog");
  if (!project || !dialog) return;
  dialogTrigger = trigger || null;
  fillDialog(project);
  if (typeof dialog.showModal === "function") dialog.showModal();
  document.body.classList.add("is-locked");
}

function bindDialog() {
  let dialog = document.getElementById("project-dialog");
  if (!dialog) {
    dialog = el("dialog", { class: "dialog", id: "project-dialog", "aria-labelledby": "dialog-title" });
    document.body.append(dialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      document.body.classList.remove("is-locked");
      if (dialogTrigger) dialogTrigger.focus();
    });
  }
  const grid = document.getElementById("work-grid");
  if (!grid) return;
  grid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-project]");
    if (!button) return;
    openDialog(button.getAttribute("data-project"), button);
  });
}

export function openFromHash() {
  const hash = window.location.hash;
  if (!/^#project-[a-z0-9-]+$/.test(hash)) return;
  const id = hash.slice(1);
  const trigger = document.querySelector(`[data-project="${id}"]`);
  if (trigger) openDialog(id, trigger);
}

function renderProcess(config) {
  const steps = config.process || [];
  if (!steps.length) {
    hideSection("process");
    return;
  }
  show("process", el("div", { class: "container" }, [
    el("div", { class: "section__head" }, [
      el("h2", { class: "section__title", id: "process-heading", "data-reveal": "", text: "From idea to launch." })
    ]),
    el("ol", { class: "process", id: "process-list" }, steps.map((step, index) => el("li", {
      class: "process__step",
      "data-item-type": "process",
      "data-item-index": String(index)
    }, [
      el("p", { class: "process__index", text: String(index + 1) }),
      el("h3", { class: "process__title", "data-path": `process.${index}.title`, text: step.title || "" }),
      el("p", { class: "process__text", "data-path": `process.${index}.description`, text: step.description || "" })
    ])))
  ]));
}

const TECH_LOGOS = {
  python: [
    ["path", { d: "M12 2c-3.2 0-3 1.4-3 1.4V5h3.1v.6H7.8S5 5.3 5 8.8c0 3.5 2.4 3.4 2.4 3.4h1.4v-1.7s-.1-2.4 2.3-2.4h4s2.2 0 2.2-2.2V3.4S17.6 2 12 2zm-1.6 1.2a.65.65 0 1 1 0 1.3.65.65 0 0 1 0-1.3z", fill: "#3776AB" }],
    ["path", { d: "M12 22c3.2 0 3-1.4 3-1.4V19h-3.1v-.6h4.3s2.8.3 2.8-3.2c0-3.5-2.4-3.4-2.4-3.4h-1.4v1.7s.1 2.4-2.3 2.4h-4s-2.2 0-2.2 2.2v2.5S6.4 22 12 22zm1.6-1.2a.65.65 0 1 1 0-1.3.65.65 0 0 1 0 1.3z", fill: "#FFD43B" }]
  ],
  c: [
    ["path", { d: "M12 2L3.5 7v10L12 22l8.5-5V7L12 2z", fill: "#00599C" }],
    ["path", { d: "M15.4 14.3a4 4 0 1 1 0-4.6", fill: "none", stroke: "#ffffff", "stroke-width": "2.4", "stroke-linecap": "round" }]
  ],
  mongodb: [
    ["path", { d: "M12.3 2.5s-.3 1.6-1.5 2.9C9.4 6.9 7.6 9.1 7.6 12.6c0 3.6 2.5 6.2 4.1 7.3l.3 2.1h.7l.2-2.1c1.6-1.1 4-3.7 4-7.3 0-3.5-1.8-5.7-3.2-7.2-1.1-1.3-1.4-2.9-1.4-2.9z", fill: "#47A248" }],
    ["path", { d: "M12 6.5v13.4", stroke: "#B8E6B8", "stroke-width": "1.2", "stroke-linecap": "round" }]
  ],
  linux: [
    ["path", { d: "M12 2.5c-2.2 0-3.8 1.6-3.8 4.1 0 1.3.4 2.2.4 3.1 0 1.2-2.2 3.1-2.6 5.4-.3 1.7.7 3 2.2 3.3l-.5 1.8c-.2.6.3 1.3 1.1 1.3h1.8c.5 0 .9-.3 1-.7h.8c.1.4.5.7 1 .7h1.8c.8 0 1.3-.7 1.1-1.3l-.5-1.8c1.5-.3 2.5-1.6 2.2-3.3-.4-2.3-2.6-4.2-2.6-5.4 0-.9.4-1.8.4-3.1 0-2.5-1.6-4.1-3.8-4.1z", fill: "currentColor" }],
    ["circle", { cx: "10.6", cy: "6.1", r: "0.7", fill: "var(--bg-elev)" }],
    ["circle", { cx: "13.4", cy: "6.1", r: "0.7", fill: "var(--bg-elev)" }],
    ["path", { d: "M10.5 7.9c.9.7 2.1.7 3 0-.5 1-2.5 1-3 0z", fill: "#F59E0B" }]
  ],
  "google ai studio": [
    ["rect", { x: "3", y: "4", width: "18", height: "16", rx: "3.5", fill: "none", stroke: "#4285F4", "stroke-width": "1.8" }],
    ["path", { d: "M12 7l1.3 3.7L17 12l-3.7 1.3L12 17l-1.3-3.7L7 12l3.7-1.3z", fill: "#8AB4F8" }]
  ],
  gemini: [
    ["path", { d: "M12 2c.4 5.2 4.8 9.6 10 10-5.2.4-9.6 4.8-10 10-.4-5.2-4.8-9.6-10-10 5.2-.4 9.6-4.8 10-10z", fill: "#8AB4F8" }]
  ],
  html: [
    ["path", { d: "M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z", fill: "#E34F26" }],
    ["path", { d: "M16 7H8l.3 3.2h7.4l-.5 5.4L12 16.6l-3.2-1-.2-2.2", fill: "none", stroke: "#ffffff", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]
  ],
  css: [
    ["path", { d: "M4 3h16l-1.5 16.2L12 21l-6.5-1.8L4 3z", fill: "#1572B6" }],
    ["path", { d: "M8 7h8l-.5 3.2H9.2l.2 2.4h5.9l-.3 3-3 1-3-1-.2-1.8", fill: "none", stroke: "#ffffff", "stroke-width": "1.6", "stroke-linecap": "round", "stroke-linejoin": "round" }]
  ],
  javascript: [
    ["rect", { x: "3", y: "3", width: "18", height: "18", rx: "3", fill: "#F7DF1E" }],
    ["path", { d: "M10.5 11v4.4c0 1.2-.6 1.8-1.6 1.8-.8 0-1.3-.4-1.6-1M13.5 16.2c.4.6 1.1 1 2 1 1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.6-.9-.3-1.5-.6-1.5-1.4 0-.8.7-1.4 1.7-1.4.8 0 1.4.3 1.7.8", fill: "none", stroke: "#000000", "stroke-width": "1.6", "stroke-linecap": "round" }]
  ],
  git: [
    ["path", { d: "M21.4 11.1L12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.6 1.6 0 0 1 2 2l2.1 2.1a1.6 1.6 0 1 1-1 1l-2-2v5.1a1.6 1.6 0 1 1-1.3-.1V9.5a1.6 1.6 0 0 1-.9-2.1L8.2 5.3 2.6 11a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.7z", fill: "#F05032" }]
  ],
  github: [
    ["path", { d: "M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z", fill: "currentColor" }]
  ],
  "vs code": [
    ["path", { d: "M17.5 2.6L8.7 10.8 4.4 7.5 2.5 8.5v7l1.9 1 4.3-3.3 8.8 8.2 4-1.9V4.5l-4-1.9zm0 4.5v9.8L11.7 12l5.8-4.9z", fill: "#007ACC" }]
  ]
};

function techLogo(name) {
  const key = String(name || "").trim().toLowerCase();
  const shapes = TECH_LOGOS[key];
  if (!shapes) return icon("code");
  const svg = document.createElementNS(SVG, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "22");
  svg.setAttribute("height", "22");
  svg.setAttribute("aria-hidden", "true");
  shapes.forEach(([tag, attrs]) => {
    const node = document.createElementNS(SVG, tag);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    svg.append(node);
  });
  return svg;
}

function renderTools(config) {
  const tools = (config.tools || []).filter(Boolean);
  if (!tools.length) {
    hideSection("tools");
    return;
  }
  const makeChip = (tool) => el("div", { class: "tech-item" }, [
    techLogo(tool),
    el("span", { text: tool })
  ]);
  const group1 = el("div", { class: "tech-marquee-group" }, tools.map(makeChip));
  const group2 = el("div", { class: "tech-marquee-group", "aria-hidden": "true" }, tools.map(makeChip));
  show("tools", el("div", { class: "container" }, [
    el("div", { class: "section__head" }, [
      el("h2", { class: "section__title", id: "tools-heading", "data-reveal": "", text: "Tools & Technologies." })
    ]),
    el("div", { class: "tech-marquee", tabindex: "0", "aria-label": "Tools and technologies list" }, [
      el("div", { class: "tech-marquee-track" }, [group1, group2])
    ])
  ]));
}

function renderStack(config) {
  const groups = (config.skills || []).filter((group) => (group.items || []).length);
  if (!groups.length) {
    hideSection("stack", "#stack");
    return;
  }
  const cards = groups.map((group, groupIndex) => {
    const panelId = `skill-panel-${groupIndex}`;
    return el("article", {
      class: "skill-card",
      "data-group-index": String(groupIndex)
    }, [
      el("button", {
        type: "button",
        class: "skill-card__trigger",
        "aria-expanded": "false",
        "aria-controls": panelId
      }, [
        el("span", { class: "skill-card__icon" }, [icon(group.icon || "code")]),
        el("span", { class: "skill-card__name", text: group.group || "" }),
        el("span", { class: "skill-card__arrow", "aria-hidden": "true" }, [icon("chevron-down")])
      ]),
      el("div", { class: "skill-card__panel", id: panelId }, [
        el("div", { class: "skill-card__body" }, [
          el("ul", { class: "cluster", id: `stack-items-${groupIndex}` }, (group.items || []).filter(Boolean).map((item, itemIndex) => el("li", {
            "data-item-type": "skill",
            "data-group-index": String(groupIndex),
            "data-item-index": String(itemIndex)
          }, [
            el("span", {
              class: "chip chip--tag",
              "data-path": `skills.${groupIndex}.items.${itemIndex}`,
              text: item
            })
          ])))
        ])
      ])
    ]);
  });

  show("stack", el("div", { class: "container" }, [
    el("div", { class: "section__head" }, [
      el("h2", { class: "section__title", id: "stack-heading", "data-reveal": "", text: "Tech stack." })
    ]),
    el("div", { class: "skill-cards", id: "stack-groups" }, cards)
  ]));

  const container = document.getElementById("stack-groups");
  if (container) {
    container.addEventListener("click", (event) => {
      const btn = event.target.closest(".skill-card__trigger");
      if (!btn) return;
      const card = btn.closest(".skill-card");
      if (!card) return;
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      const isMobile = window.matchMedia("(max-width: 759px)").matches;
      if (isMobile && !isOpen) {
        container.querySelectorAll(".skill-card.is-open").forEach((other) => {
          if (other === card) return;
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".skill-card__trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        });
      }
      card.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", !isOpen ? "true" : "false");
    });
  }
}

function buildCertChip(cert, idx) {
  const url = safeUrl(cert.url || cert.link || "");
  const when = formatDate(cert.date);
  const tipText = [cert.issuer || "", when].filter(Boolean).join(" · ");
  const tag = url ? "a" : "span";
  const attrs = url
    ? { class: "cert-chip", href: url, target: "_blank", rel: "noopener noreferrer" }
    : { class: "cert-chip", tabindex: "0" };
  return el(tag, attrs, [
    el("span", { "data-path": `certificates.${idx}.title`, text: cert.title || "" }),
    tipText ? el("span", { class: "cert-chip__tip", role: "tooltip", text: tipText }) : null
  ]);
}

function renderAchievements(config) {
  const awards = config.achievements || [];
  const certs = config.certificates || [];
  if (!awards.length && !certs.length) {
    hideSection("achievements", "#achievements");
    return;
  }

  const powList = awards.length ? el("ol", { class: "pow-list", id: "timeline-achievements" }, awards.map((item, idx) => {
    const num = item.number || String(idx + 1).padStart(2, "0");
    return el("li", {
      class: "pow-row",
      "data-item-type": "achievement",
      "data-item-index": String(idx)
    }, [
      el("span", { class: "pow-row__num", text: num }),
      el("div", { class: "pow-row__main" }, [
        el("span", { class: "pow-row__badge" }, [
          icon(item.type === "hackathon" || item.type === "ideathon" ? "trophy" : "ai"),
          el("span", { class: "pow-row__cat", text: item.category || (item.type || "MILESTONE").toUpperCase() })
        ]),
        el("h3", { class: "pow-row__title", "data-path": `achievements.${idx}.title`, text: item.title || "" })
      ]),
      el("p", { class: "pow-row__detail", "data-path": `achievements.${idx}.detail`, text: item.detail || "" })
    ]);
  })) : null;

  const sortedCerts = [...certs].map((c, originalIndex) => ({ ...c, originalIndex }))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));

  const directory = certs.length ? el("div", { class: "learning-dir", id: "timeline-certificates" }, [
    el("button", {
      type: "button",
      class: "learning-dir__toggle",
      id: "learning-dir-toggle",
      "aria-expanded": "false",
      "aria-controls": "learning-dir-panel"
    }, [
      el("span", { class: "learning-dir__label", text: "Explore my learning directory" }),
      el("span", { class: "learning-dir__right" }, [
        el("span", { class: "learning-dir__count", text: `${certs.length} ${certs.length === 1 ? "entry" : "entries"}` }),
        el("span", { class: "learning-dir__icon", "aria-hidden": "true", text: "+" })
      ])
    ]),
    el("div", { class: "learning-dir__panel", id: "learning-dir-panel" }, [
      el("div", { class: "learning-dir__inner" }, [
        certs.length > 8 ? el("input", {
          type: "search",
          class: "learning-dir__search",
          id: "learning-dir-search",
          placeholder: "Filter certificates...",
          "aria-label": "Filter certificates"
        }) : null,
        el("div", { class: "learning-dir__scroll" }, [
          el("div", { class: "learning-dir__chips", id: "learning-dir-chips" }, sortedCerts.map((cert) => buildCertChip(cert, cert.originalIndex)))
        ])
      ])
    ])
  ]) : null;

  show("achievements", el("div", { class: "container" }, [
    el("div", { class: "section__head section__head--split" }, [
      el("h2", { class: "section__title", id: "achievements-heading", "data-reveal": "", text: "Proof of Work" }),
      el("p", { class: "section__subtitle", text: "Milestones beyond the code." })
    ]),
    powList,
    directory
  ]));

  const toggle = document.getElementById("learning-dir-toggle");
  const box = document.getElementById("timeline-certificates");
  const search = document.getElementById("learning-dir-search");
  if (toggle && box) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", !open ? "true" : "false");
      box.classList.toggle("is-open", !open);
    });
  }
  if (search) {
    search.addEventListener("input", () => {
      const q = search.value.trim().toLowerCase();
      document.querySelectorAll("#learning-dir-chips .cert-chip").forEach((chip) => {
        const match = !q || chip.textContent.toLowerCase().includes(q);
        chip.hidden = !match;
      });
    });
  }
}

function renderProfiles(config) {
  const valid = (config.codingProfiles || []).filter((p) => p && safeUrl(p.url));
  if (!valid.length) {
    hideSection("profiles");
    return;
  }
  show("profiles", el("div", { class: "container" }, [
    el("div", { class: "section__head" }, [
      el("h2", { class: "section__title", id: "profiles-heading", "data-reveal": "", text: "Coding profiles." })
    ]),
    el("div", { class: "profiles-grid" }, valid.map((p) => el("a", {
      class: "profile-card",
      href: safeUrl(p.url),
      target: "_blank",
      rel: "noopener noreferrer"
    }, [
      el("span", { class: "profile-card__badge", text: initial(p.platform) }),
      el("div", {}, [
        el("h3", { class: "profile-card__name", text: p.platform }),
        p.handle ? el("p", { class: "profile-card__handle", text: p.handle }) : null
      ]),
      el("span", { class: "profile-card__ext" }, [icon("external-link")])
    ])))
  ]));
}

function renderContact(config) {
  const email = isEmail(config.email) ? config.email.trim() : "";
  const digits = String(config.whatsapp || "").replace(/\D/g, "");
  const whatsappOk = digits.length >= 8 && digits === String(config.whatsapp || "").trim();
  const greeting = "Hi, I saw your portfolio and wanted to talk about ...";
  const whatsapp = whatsappOk
    ? el("a", {
      class: "btn btn--whatsapp",
      href: `https://wa.me/${digits}?text=${encodeURIComponent(greeting)}`,
      target: "_blank",
      rel: "noopener noreferrer"
    }, [icon("whatsapp"), "Chat on WhatsApp"])
    : null;
  const linkedinUrl = safeUrl((config.socials || {}).linkedin);
  const linkedinBtn = linkedinUrl
    ? el("a", {
      class: "btn btn--gradient",
      href: linkedinUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, [icon("linkedin"), "Connect on LinkedIn", icon("external-link")])
    : null;

  const socialCards = [
    ["linkedin", "LinkedIn", "Connect professionally"],
    ["github", "GitHub", "Explore repositories"],
    ["instagram", "Instagram", "Follow updates"]
  ].map(([key, label, sub]) => {
    const url = safeUrl((config.socials || {})[key]);
    if (!url || !/^https?:/i.test(url)) return null;
    return el("a", {
      class: "social-card",
      href: url,
      target: "_blank",
      rel: "noopener noreferrer"
    }, [
      el("span", { class: "social-card__icon" }, [icon(key)]),
      el("div", {}, [
        el("p", { class: "social-card__title", text: label }),
        el("p", { class: "social-card__sub", text: sub })
      ]),
      el("span", { class: "social-card__ext" }, [icon("external-link")])
    ]);
  }).filter(Boolean);

  const mailLink = email
    ? el("a", { href: `mailto:${email}` }, [icon("mail"), email])
    : null;

  const form = el("form", { class: "contact__form", id: "contact-form", novalidate: "novalidate" }, [
    el("div", { class: "hp", "aria-hidden": "true" }, [
      el("label", { for: "contact-company", text: "Company" }),
      el("input", { id: "contact-company", name: "company", type: "text", tabindex: "-1", autocomplete: "off" })
    ]),
    el("div", { class: "field" }, [
      el("label", { for: "contact-name", text: "Name (required)" }),
      el("input", { id: "contact-name", name: "name", type: "text", autocomplete: "name", required: "required", "aria-describedby": "error-name" }),
      el("p", { class: "field__error", id: "error-name", role: "alert" })
    ]),
    el("div", { class: "field" }, [
      el("label", { for: "contact-email", text: "Email (required)" }),
      el("input", { id: "contact-email", name: "email", type: "email", autocomplete: "email", required: "required", "aria-describedby": "error-email" }),
      el("p", { class: "field__error", id: "error-email", role: "alert" })
    ]),
    el("div", { class: "field" }, [
      el("label", { for: "contact-message", text: "Message (required)" }),
      el("textarea", { id: "contact-message", name: "message", required: "required", "aria-describedby": "error-message" }),
      el("p", { class: "field__error", id: "error-message", role: "alert" })
    ]),
    el("div", { class: "cluster contact__actions" }, [
      email ? el("button", { class: "btn btn--primary", type: "submit", text: "Send email" }) : null,
      whatsapp
    ]),
    el("p", { class: "form-note", id: "contact-status", "aria-live": "polite" })
  ]);

  show("contact", el("div", { class: "container contact__grid" }, [
    el("div", {}, [
      el("h2", { class: "section__title", id: "contact-heading", "data-reveal": "", text: "Let's build something." }),
      el("p", { class: "section__intro", text: "Send a note about an internship, a project, or a question." }),
      config.replyNote ? el("p", { class: "form-note", text: config.replyNote }) : null,
      el("ul", { class: "contact__links" }, [
        mailLink ? el("li", {}, [mailLink]) : null,
        config.location ? el("li", {}, [el("p", { text: config.location })]) : null
      ]),
      linkedinBtn ? el("div", { class: "contact__cta" }, [linkedinBtn]) : null,
      socialCards.length ? el("div", { class: "contact__socials" }, socialCards) : null
    ]),
    form
  ]));
}

function renderFooter(config) {
  const footer = document.getElementById("footer");
  if (!footer) return;
  const year = new Date().getFullYear();
  footer.replaceChildren(el("div", { class: "container footer__grid" }, [
    el("div", {}, [
      el("p", { class: "footer__meta", text: `© ${year} ${config.name || ""}`.trim() }),
      el("p", { class: "footer__note", text: "Built with HTML, CSS and JavaScript." }),
      cvLink(config.resumeUrl, "hero__cv")
    ]),
    el("a", { class: "footer__top", href: "#top", text: "Back to top" }),
    socialList(config.socials, "cluster socials footer__socials")
  ]));
}

export function renderSite(config) {
  applyAccent((config.theme || {}).accent);
  applySeo(config);
  renderNav(config);
  renderHero(config);
  renderProof(config);
  renderAbout(config);
  renderWork(config);
  renderProcess(config);
  renderTools(config);
  renderStack(config);
  renderAchievements(config);
  renderProfiles(config);
  renderContact(config);
  renderFooter(config);
}
