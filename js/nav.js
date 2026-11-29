/** Sticky nav, scroll progress bar, mobile menu, active section. */
import { icon } from "./render.js?v=32";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([tabindex="-1"]), textarea, select, [tabindex]:not([tabindex="-1"])';

export function applyTheme() {
  const root = document.documentElement;
  root.setAttribute("data-theme", "dark");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", "#07080b");
  return "dark";
}

export function initNav() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("nav-menu");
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
}
