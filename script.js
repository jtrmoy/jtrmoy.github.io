(function () {
  // Hero CV buttons. Set either value to "" to hide that button
  // without requesting a missing file.
  var CV_LINKS = {
    cv: "assets/cv.pdf",
    europass: "assets/europass-cv.pdf"
  };

  var root = document.documentElement;
  var themeButton = document.getElementById("theme-toggle");

  function preferred() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function currentTheme() {
    var set = root.getAttribute("data-theme");
    if (set === "dark" || set === "light") return set;
    return preferred();
  }

  function reflectTheme() {
    if (!themeButton) return;
    var dark = currentTheme() === "dark";
    themeButton.setAttribute("aria-pressed", dark ? "true" : "false");
    themeButton.textContent = dark ? "Light mode" : "Dark mode";
  }

  reflectTheme();

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (e) {}
      reflectTheme();
    });
  }

  var themeMedia = window.matchMedia("(prefers-color-scheme: dark)");
  if (typeof themeMedia.addEventListener === "function") {
    themeMedia.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) reflectTheme();
    });
  }

  var actions = document.querySelector(".actions");
  var cvTemplate = document.getElementById("cv-button-template");
  if (actions && cvTemplate) {
    var fragment = cvTemplate.content.cloneNode(true);
    var buttons = fragment.querySelectorAll("[data-cv]");
    var anchor = actions.firstChild;
    buttons.forEach(function (button) {
      var key = button.getAttribute("data-cv");
      var path = CV_LINKS[key];
      if (!path) return;
      button.setAttribute("href", path);
      actions.insertBefore(button, anchor);
    });
  }

  var header = document.querySelector(".site-header");

  function syncHeaderOffset() {
    if (!header) return;
    root.style.scrollPaddingTop = header.offsetHeight + 12 + "px";
  }

  syncHeaderOffset();
  window.addEventListener("resize", syncHeaderOffset);

  var navLinks = document.querySelectorAll(".section-nav a");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = (link.getAttribute("href") || "").slice(1);
    var section = id ? document.getElementById(id) : null;
    if (section) sections.push(section);
  });

  if (sections.length) {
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
      if (doc.scrollHeight - (window.scrollY + window.innerHeight) < 40) {
        mark(sections[sections.length - 1].id);
        return;
      }
      var probe = (header ? header.offsetHeight : 72) + 24;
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
  }

  document.querySelectorAll(".cite-toggle").forEach(function (button) {
    button.addEventListener("click", function () {
      var panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      var open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", open ? "false" : "true");
      var label = button.querySelector(".cite-label");
      if (label) label.textContent = open ? "Cite" : "Hide citation";
      if (open) panel.setAttribute("hidden", "");
      else panel.removeAttribute("hidden");
    });
  });

  var portrait = document.querySelector(".avatar img");
  if (portrait && portrait.dataset.gif) {
    var playPortrait = function () {
      var gif = new Image();
      gif.onload = function () {
        portrait.src = portrait.dataset.gif;
      };
      gif.src = portrait.dataset.gif;
    };
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(playPortrait);
    } else {
      playPortrait();
    }
  }

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    document.querySelectorAll("main section:not(.hero)").forEach(function (section) {
      if (section.getBoundingClientRect().top < window.innerHeight * 0.92) return;
      section.classList.add("reveal");
      observer.observe(section);
    });
  }
})();
