/** Sticky nav, scroll progress bar, mobile menu, active section, and theme toggle. */
import { icon } from "./render.js?v=27";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, select, [tabindex]:not([tabindex="-1"])';

export function applyTheme(next) {
  const root = document.documentElement;
  let theme = next;
  if (theme !== "light" && theme !== "dark") {
    try {
      const saved = localStorage.getItem("theme");
      if (saved === "light" || saved === "dark") theme = saved;
    } catch (error) {
      theme = "";
    }
  }
  if (theme !== "light" && theme !== "dark") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  root.setAttribute("data-theme", theme);
  const color = theme === "light" ? "#f6f7fb" : "#07080b";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", color);
  const button = document.querySelector(".nav__theme");
  if (button) {
    const light = theme === "light";
    button.setAttribute("aria-pressed", light ? "true" : "false");
    button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    button.replaceChildren(icon(light ? "moon" : "sun"));
  }
  return theme;
}

export function initNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("nav-menu");
  const themeButton = document.querySelector(".nav__theme");
  const desktop = window.matchMedia("(min-width: 920px)");

  desktop.addEventListener("change", (e) => {
    if (e.matches) closeMenu(false);
  });

  const progressBar = document.getElementById("scroll-progress-bar");
  let scrollRaf = 0;

  function updateScrollUI() {
    scrollRaf = 0;
    const scrolled = window.scrollY > 10;
    if (header) {
      header.classList.toggle("is-scrolled", scrolled);
      header.classList.toggle("nav--scrolled", scrolled);
    }
    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${progress})`;
    }
  }

  function scheduleScrollUI() {
    if (!scrollRaf) {
      scrollRaf = window.requestAnimationFrame(updateScrollUI);
    }
  }

  updateScrollUI();
  window.addEventListener("scroll", scheduleScrollUI, { passive: true });
  window.addEventListener("resize", scheduleScrollUI, { passive: true });

  const sections = ["hero", "proof", "about", "work", "stack", "achievements", "contact"]
    .map((id) => document.getElementById(id))
    .filter((section) => section && !section.hidden);
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        let matchingLink = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (!matchingLink && (entry.target.id === "hero" || entry.target.id === "proof")) {
          matchingLink = document.querySelector('.nav__links a[href="#top"]');
        }
        if (matchingLink) {
          document.querySelectorAll(".nav__links a").forEach((link) => {
            link.removeAttribute("aria-current");
            link.classList.remove("active");
          });
          matchingLink.setAttribute("aria-current", "page");
          matchingLink.classList.add("active");
        }
      });
    }, { rootMargin: "-30% 0px -40% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }

  function menuOpen() {
    return Boolean(menu && menu.classList.contains("is-open") && !desktop.matches);
  }

  function closeMenu(restoreFocus) {
    if (!menu || !toggle) return;
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    toggle.replaceChildren(icon("menu"));
    if (restoreFocus) toggle.focus();
  }

  function openMenu() {
    if (!menu || !toggle) return;
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Close menu");
    toggle.replaceChildren(icon("close"));
    const first = menu.querySelector("a, button");
    if (first) first.focus();
  }

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      if (menu.classList.contains("is-open")) closeMenu(true);
      else openMenu();
    });
    menu.addEventListener("click", (event) => {
      if (!desktop.matches && event.target.closest("a")) closeMenu(false);
    });
    document.addEventListener("click", (event) => {
      if (!menuOpen()) return;
      if (menu.contains(event.target) || toggle.contains(event.target)) return;
      closeMenu(true);
    });
    document.addEventListener("keydown", (event) => {
      if (!menuOpen()) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;
      const items = [...menu.querySelectorAll(FOCUSABLE)];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  if (themeButton) {
    applyTheme(document.documentElement.getAttribute("data-theme"));
    themeButton.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      try {
        localStorage.setItem("theme", current);
      } catch (error) {
        /* Theme still changes for this visit. */
      }
      applyTheme(current);
    });
  }
}
