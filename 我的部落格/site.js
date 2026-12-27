const header = document.querySelector("header");
let previous = scrollY;
addEventListener(
  "scroll",
  () => {
    if (Math.abs(scrollY - previous) < 4 && scrollY > 80) return;
    header.classList.toggle("away", scrollY > 80 && scrollY > previous);
    previous = scrollY;
  },
  { passive: true },
);

const intro = document.querySelector(".intro");
if (intro && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  intro.showModal();
  const timer = setTimeout(() => intro.close(), 1750);
  intro.querySelector("button").onclick = () => intro.close();
  intro.addEventListener("close", () => {
    clearTimeout(timer);
    document.querySelector(".hero").classList.add("play");
  }, { once: true });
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
  const button = event.target.closest(".rail button");
  setPanel(button?.getAttribute("aria-expanded") === "false" ? button : null);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setPanel(null);
});
