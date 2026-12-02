(function () {
  var root = document.documentElement;
  var button = document.getElementById("theme-toggle");

  function preferred() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function current() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return preferred();
  }

  function reflect() {
    if (!button) return;
    var dark = current() === "dark";
    button.setAttribute("aria-pressed", dark ? "true" : "false");
    button.textContent = dark ? "Light mode" : "Dark mode";
  }

  reflect();

  if (button) {
    button.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      reflect();
    });
  }

  var media = window.matchMedia("(prefers-color-scheme: dark)");
  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) reflect();
    });
  }

  var navLinks = document.querySelectorAll(".section-nav a");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = (link.getAttribute("href") || "").slice(1);
    var section = id ? document.getElementById(id) : null;
    if (section) sections.push(section);
  });

  if (!sections.length) return;

  var frame = 0;

  function mark(id) {
    navLinks.forEach(function (link) {
      if (id && link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function spy() {
    frame = 0;
    var doc = document.documentElement;
    if (doc.scrollHeight - (window.scrollY + window.innerHeight) < 32) {
      mark(sections[sections.length - 1].id);
      return;
    }
    var probe = 96;
    var best = null;
    var bestDist = Infinity;
    sections.forEach(function (section) {
      var dist = Math.abs(section.getBoundingClientRect().top - probe);
      if (dist < bestDist) {
        best = section;
        bestDist = dist;
      }
    });
    mark(best ? best.id : null);
  }

  window.addEventListener(
    "scroll",
    function () {
      if (frame) return;
      frame = window.requestAnimationFrame(spy);
    },
    { passive: true }
  );
  spy();
})();
