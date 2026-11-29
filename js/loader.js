/** Shows the name once per visit, then reveals the page. */

export function runLoader({ name, onDone }) {
  const loader = document.getElementById("loader");
  const nameEl = document.getElementById("loader-name");
  const skip = document.getElementById("loader-skip");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let seen = false;
  try {
    seen = sessionStorage.getItem("seenIntro") === "1";
  } catch (error) {
    seen = false;
  }

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    try {
      sessionStorage.setItem("seenIntro", "1");
    } catch (error) {
      /* Storage can be blocked. The page still works. */
    }
    document.body.classList.remove("is-locked");
    if (!loader || reduce || seen) {
      if (loader) {
        loader.hidden = true;
        loader.setAttribute("aria-hidden", "true");
      }
      onDone();
      return;
    }
    loader.classList.add("is-done");
    window.setTimeout(() => {
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
      onDone();
    }, 600);
  }

  if (reduce || seen || !loader || !nameEl) {
    finish();
    return;
  }

  const letters = Array.from(name || " ");
  nameEl.replaceChildren();
  letters.forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "loader__letter";
    span.style.setProperty("--i", String(index));
    span.textContent = char === " " ? "\u00a0" : char;
    nameEl.append(span);
  });

  loader.hidden = false;
  loader.removeAttribute("aria-hidden");
  document.body.classList.add("is-locked");
  if (skip) skip.addEventListener("click", finish);

  /* Leave room for the 600ms fade so the intro stays under 2 seconds. */
  const total = Math.min(1400, 900 + letters.length * 35);
  window.setTimeout(finish, total);
}
