/** Minimalist glow arrow cursor with trailing soft dot and click ripple. */

const POINTER_SELECTOR = [
  "a",
  "button",
  "[role='button']",
  "input[type='submit']",
  "input[type='button']",
  "summary",
  ".card",
  "[data-project]",
  ".chip",
  "a.cert-chip",
  ".skill-card",
  ".profile-card",
  ".social-card",
  ".pow-row",
  ".learning-dir__toggle",
  ".nav__toggle",
  ".nav__logo",
  ".theme-toggle",
  ".filter-btn",
  ".btn",
  ".building-link"
].join(", ");

const FORM_SELECTOR = "input:not([type='submit']):not([type='button']), textarea, select, [contenteditable='true'], [contenteditable='plaintext-only']";

export function initCursor() {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reducedMotion) return;

  // Clean up any existing cursor elements in DOM
  document.querySelectorAll(".cursor-arrow, .cursor-follower, .cursor-dot, .cursor-ring, .cursor-ripple").forEach((el) => el.remove());

  // Prevent duplicate listener bindings
  if (window.__cursorCleanup) {
    window.__cursorCleanup();
  }

  // 1. Primary Minimalist Arrow Cursor
  const arrow = document.createElement("div");
  arrow.className = "cursor-arrow";
  arrow.setAttribute("aria-hidden", "true");

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("class", "cursor-arrow__svg");
  svg.setAttribute("viewBox", "-2 -2 20 22");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "22");
  svg.setAttribute("fill", "none");

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute("class", "cursor-arrow__path");
  path.setAttribute("d", "M0 0 L0 16 L4.5 12 L8 18.5 L10.5 17.2 L7 10.8 L13 10.8 Z");
  svg.append(path);
  arrow.append(svg);

  // 2. Trailing Soft Glow Dot
  const follower = document.createElement("div");
  follower.className = "cursor-follower";
  follower.setAttribute("aria-hidden", "true");
  const followerInner = document.createElement("div");
  followerInner.className = "cursor-follower__inner";
  follower.append(followerInner);

  document.body.append(arrow, follower);
  document.documentElement.classList.add("has-custom-cursor");

  let mouseX = -100;
  let mouseY = -100;
  let dotX = -100;
  let dotY = -100;
  let started = false;
  let rafId = 0;
  let isHovering = false;
  let isHidden = false;

  function updateHoverState(target) {
    const el = target instanceof Element ? target : (target && target.parentElement ? target.parentElement : null);
    if (!el) return;

    if (el.closest(FORM_SELECTOR)) {
      if (!isHidden) {
        isHidden = true;
        arrow.classList.add("is-hidden");
        follower.classList.add("is-hidden");
      }
    } else {
      if (isHidden) {
        isHidden = false;
        arrow.classList.remove("is-hidden");
        follower.classList.remove("is-hidden");
      }
      const shouldHover = !!el.closest(POINTER_SELECTOR);
      if (shouldHover !== isHovering) {
        isHovering = shouldHover;
        arrow.classList.toggle("is-hovering", isHovering);
        follower.classList.toggle("is-hovering", isHovering);
      }
    }
  }

  function tick() {
    const dx = mouseX - dotX;
    const dy = mouseY - dotY;
    dotX += dx * 0.18;
    dotY += dy * 0.18;
    follower.style.transform = `translate3d(${dotX.toFixed(2)}px, ${dotY.toFixed(2)}px, 0)`;

    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  const onMouseMove = (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    if (!started) {
      started = true;
      dotX = mouseX;
      dotY = mouseY;
    }

    if (!isHidden) {
      arrow.classList.add("is-visible");
      follower.classList.add("is-visible");
    }

    arrow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    updateHoverState(event.target);

    if (!rafId) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const onMouseOver = (event) => {
    updateHoverState(event.target);
  };

  const onDocMouseLeave = () => {
    arrow.classList.remove("is-visible");
    follower.classList.remove("is-visible");
  };

  const onDocMouseEnter = () => {
    if (started && !isHidden) {
      arrow.classList.add("is-visible");
      follower.classList.add("is-visible");
    }
  };

  const onMouseDown = (event) => {
    arrow.classList.add("is-pressed");
    if (isHidden) return;

    const ripple = document.createElement("div");
    ripple.className = "cursor-ripple";
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.append(ripple);

    ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    window.setTimeout(() => {
      if (ripple.parentNode) ripple.remove();
    }, 500);
  };

  const onMouseUp = () => {
    arrow.classList.remove("is-pressed");
  };

  window.addEventListener("mousemove", onMouseMove, { passive: true });
  document.addEventListener("mouseover", onMouseOver, { passive: true });
  document.documentElement.addEventListener("mouseleave", onDocMouseLeave);
  document.documentElement.addEventListener("mouseenter", onDocMouseEnter);
  window.addEventListener("mousedown", onMouseDown);
  window.addEventListener("mouseup", onMouseUp);

  window.__cursorCleanup = () => {
    window.removeEventListener("mousemove", onMouseMove);
    document.removeEventListener("mouseover", onMouseOver);
    document.documentElement.removeEventListener("mouseleave", onDocMouseLeave);
    document.documentElement.removeEventListener("mouseenter", onDocMouseEnter);
    window.removeEventListener("mousedown", onMouseDown);
    window.removeEventListener("mouseup", onMouseUp);
    if (rafId) window.cancelAnimationFrame(rafId);
  };
}
