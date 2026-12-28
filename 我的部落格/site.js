const header = document.querySelector("header");
const home = header.querySelector(".logo");
if (location.protocol === "file:") {
  for (const link of document.querySelectorAll(".logo, .crumbs a:first-child")) {
    link.href = new URL("index.html", link.href).href;
  }
} else if (home.matches("[aria-current]") && location.pathname.endsWith("/index.html")) {
  history.replaceState(history.state, "", "./" + location.search + location.hash);
}
const progress = document.querySelector(".reading-tools progress");
function updateProgress() {
  if (!progress) return;
  const range = document.documentElement.scrollHeight - innerHeight;
  progress.value = range > 0 ? 100 * scrollY / range : 100;
}
if (progress) {
  document.querySelector(".reading-tools button").onclick = () => scrollTo(0, 0);
  new ResizeObserver(updateProgress).observe(document.body);
  addEventListener("resize", updateProgress);
  updateProgress();
}
const crumbs = document.querySelector(".crumbs");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function updateCrumbs() {
  if (!crumbs) return;
  const fraction = Math.min(1, Math.max(0, scrollY / 44));
  crumbs.style.opacity = 1 - fraction;
  crumbs.style.transform = reducedMotion.matches ? "none" : "translateY(" + (-10 * fraction) + "px)";
}
updateCrumbs();
let previous = scrollY;
addEventListener(
  "scroll",
  () => {
    updateProgress();
    if (previous <= 44 || scrollY <= 44) updateCrumbs();
    if (Math.abs(scrollY - previous) < 4 && scrollY > 80) return;
    header.classList.toggle("away", scrollY > 80 && scrollY > previous);
    previous = scrollY;
  },
  { passive: true },
);

const intro = document.querySelector(".intro");
if (intro?.showModal && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const line = intro.querySelector("b");
  const message = intro.getAttribute("aria-label");
  let index = 0;
  let timer;

  function advance() {
    clearTimeout(timer);
    if (!intro.open || document.hidden) return;
    line.textContent = message.slice(0, index);
    if (index === message.length) {
      intro.classList.add("complete");
      timer = setTimeout(() => intro.close(), 1400);
    } else {
      index++;
      timer = setTimeout(advance, 110);
    }
  }

  intro.querySelector("button").onclick = () => intro.close();
  intro.addEventListener("close", () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", advance);
    document.querySelector(".hero").classList.add("play");
  }, { once: true });
  intro.showModal();
  document.addEventListener("visibilitychange", advance);
  advance();
}

const search = document.querySelector("input[type=search]");
search?.addEventListener("input", () => {
  const query = search.value.trim().toLowerCase();
  for (const row of document.querySelectorAll(".row")) {
    row.hidden = !row.textContent.toLowerCase().includes(query);
  }
  document.querySelector("#empty").hidden =
    !!document.querySelector(".row:not([hidden])");
});

const buttons = document.querySelectorAll(".rail button");
function setPanel(active) {
  for (const button of buttons) {
    button.setAttribute("aria-expanded", String(button === active));
  }
}
document.addEventListener("click", (event) => {
  if (event.target.closest(".rail > div") && !event.target.closest("a")) return;
  const button = event.target.closest(".rail button");
  setPanel(button?.getAttribute("aria-expanded") === "false" ? button : null);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelector('.rail button[aria-expanded="true"]')?.focus();
    setPanel(null);
  }
});
