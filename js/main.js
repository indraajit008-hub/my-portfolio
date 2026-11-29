/** Starts the page: theme, render, intro, then interaction. */
import { getActiveConfig } from "./config.js?v=34";
import { renderSite, openFromHash } from "./render.js?v=34";
import { runLoader } from "./loader.js?v=34";
import { applyTheme, initNav } from "./nav.js?v=34";
import { initReveal } from "./reveal.js?v=34";
import { initContact } from "./contact.js?v=34";
import { initCursor } from "./cursor.js?v=34";

const activeConfig = getActiveConfig();
let heroIntroStarted = false;

function runHeroIntro(instant) {
  if (heroIntroStarted) return;
  heroIntroStarted = true;
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (instant || reduce) {
    root.classList.add("hero--ready");
    window.__introDone = true;
    window.dispatchEvent(new CustomEvent("intro:done"));
    return;
  }

  root.classList.add("hero--animate");
  // Immediately reveal Home page hero content with fast, snappy transitions
  window.setTimeout(() => {
    root.classList.add("hero--seq-ready");
  }, 40);

  window.setTimeout(() => {
    root.classList.add("hero--ready");
    window.__introDone = true;
    window.dispatchEvent(new CustomEvent("intro:done"));
  }, 400);
}

function startPage(instantIntro = false) {
  initNav();
  initReveal();
  initContact(activeConfig);
  initCursor();
  openFromHash();
  runHeroIntro(instantIntro);
}

async function boot() {
  document.documentElement.classList.add("js");
  applyTheme();
  renderSite(activeConfig);

  const isEditMode = window.location.hash === "#edit";
  if (isEditMode) {
    const loader = document.getElementById("loader");
    if (loader) {
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
    }
    document.body.classList.remove("is-locked");
    startPage(true);
    const { initEditMode } = await import("./editmode.js");
    initEditMode(activeConfig, () => renderSite(activeConfig));
  } else {
    runLoader({ name: activeConfig.name, onDone: () => startPage(false) });
  }

  // If visitor appends #edit while on page, transition into edit mode
  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#edit") {
      window.location.reload();
    }
  });
}

try {
  boot();
} catch (error) {
  document.documentElement.classList.add("js");
  const loader = document.getElementById("loader");
  if (loader) {
    loader.hidden = true;
    loader.setAttribute("aria-hidden", "true");
  }
  document.body.classList.remove("is-locked");
}
