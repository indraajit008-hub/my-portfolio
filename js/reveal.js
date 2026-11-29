/** Fades headings and cards in smoothly when they enter the screen, and runs stats count-up. */

export function initReveal() {
  const nodes = [...document.querySelectorAll("[data-reveal]")];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const revealNode = (node) => {
    if (!node.classList.contains("is-visible")) {
      node.classList.add("is-visible");
    }
  };

  if (reduce || !("IntersectionObserver" in window)) {
    nodes.forEach(revealNode);
  } else {
    // Reveal with generous bottom margin so content appears before reaching viewport bottom
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealNode(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px 150px 0px",
      threshold: 0.01
    });

    nodes.forEach((node) => {
      // Check if already in viewport on load
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= vh + 150 && rect.bottom >= -100) {
        revealNode(node);
      } else {
        observer.observe(node);
      }
    });

    // Fallback scroll listener using requestAnimationFrame for continuous smooth scroll
    let ticking = false;
    const checkOnScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const vh = window.innerHeight || document.documentElement.clientHeight;
        nodes.forEach((node) => {
          if (!node.classList.contains("is-visible")) {
            const rect = node.getBoundingClientRect();
            if (rect.top <= vh + 150 && rect.bottom >= -100) {
              revealNode(node);
              observer.unobserve(node);
            }
          }
        });
        ticking = false;
      });
    };
    window.addEventListener("scroll", checkOnScroll, { passive: true });

    // Safety timeout: ensure no section is ever permanently hidden
    window.setTimeout(() => {
      nodes.forEach(revealNode);
    }, 1200);
  }

  initStatsCountUp(reduce);
}

function initStatsCountUp(reduce) {
  const proof = document.getElementById("proof");
  const stats = [...document.querySelectorAll(".stat__value[data-target]")];
  if (!proof || !stats.length) return;

  const setFinal = () => {
    stats.forEach((el) => {
      const target = Number(el.getAttribute("data-target") || "0");
      const suffix = el.getAttribute("data-suffix") || "";
      el.textContent = `${target}${suffix}`;
    });
  };

  if (reduce || !("IntersectionObserver" in window)) {
    setFinal();
    return;
  }

  let inView = false;
  let introDone = Boolean(window.__introDone);
  let started = false;

  function maybeStart() {
    if (started || !inView || !introDone) return;
    started = true;
    const duration = 1600;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      stats.forEach((el) => {
        const target = Number(el.getAttribute("data-target") || "0");
        const suffix = el.getAttribute("data-suffix") || "";
        el.textContent = `${Math.round(target * eased)}${suffix}`;
      });
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        setFinal();
      }
    }
    window.requestAnimationFrame(step);
  }

  if (!introDone) {
    window.addEventListener("intro:done", () => {
      introDone = true;
      maybeStart();
    }, { once: true });
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      inView = true;
      observer.disconnect();
      maybeStart();
    }
  }, { threshold: 0.05 });
  observer.observe(proof);
}
