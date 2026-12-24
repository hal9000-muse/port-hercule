// PORT HERCULE — menu overlay + hero slideshow (no libraries)
(function () {
  "use strict";

  var button = document.querySelector(".menu-button");
  if (button) {
    button.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".site-menu a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
      });
    });
  }

  var slides = document.querySelectorAll(".hero-slide");
  var dotsBox = document.querySelector(".hero-dots");
  if (slides.length > 1 && dotsBox) {
    var current = 0;
    var timer = null;
    var dots = [];
    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "スライド " + (i + 1));
      dot.addEventListener("click", function () { show(i); restart(); });
      dotsBox.appendChild(dot);
      dots.push(dot);
    });
    function show(i) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = i;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(function () {
        show((current + 1) % slides.length);
      }, 5000);
    }
    show(0);
    restart();
  }
})();
