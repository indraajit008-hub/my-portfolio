/** Shows the centered name intro with underline, then reveals the Home page. */

export function runLoader({ name, onDone }) {
  const loader = document.getElementById("loader");
  const nameEl = document.getElementById("loader-name");
  const skip = document.getElementById("loader-skip");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let finished = false;
  function finish() {
    if (finished) return;
    finished = true;
    document.body.classList.remove("is-locked");
    if (!loader || reduce) {
      if (loader) {
        loader.hidden = true;
        loader.setAttribute("aria-hidden", "true");
      }
      onDone();
      return;
    }
    // Start Home page reveal immediately while loader smoothly dissolves (zero blank delay)
    loader.classList.add("is-done");
    onDone();
    window.setTimeout(() => {
      loader.hidden = true;
      loader.setAttribute("aria-hidden", "true");
    }, 320);
  }

  if (reduce || !loader || !nameEl) {
    finish();
    return;
  }

  const letters = Array.from(name || "Indraajit B");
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

  // Exact timing: 1550ms allows the slower name reveal and underline drawing to finish smoothly
  const total = 1550;
  window.setTimeout(finish, total);
}
