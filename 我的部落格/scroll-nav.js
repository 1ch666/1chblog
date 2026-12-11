(function () {
  var nav = document.querySelector(".site-nav");
  if (!nav) return;

  var lastY = window.scrollY;
  var threshold = 3;

  window.addEventListener("scroll", function () {
    var currentY = window.scrollY;
    var delta = currentY - lastY;

    if (currentY <= 80) {
      nav.classList.remove("is-floating");
    } else if (delta < -threshold) {
      nav.classList.add("is-floating");
    } else if (delta > threshold) {
      nav.classList.remove("is-floating");
    }

    lastY = currentY;
  }, { passive: true });
}());
