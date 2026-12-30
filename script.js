// Sameh Alouthman — portfolio interactions
(function () {
  "use strict";

  /* ---------- Skills data ---------- */
  var skills = [
    { name: "React.js", note: "Components, hooks, state", cat: "frontend", icon: "<img src=\"assets/icons/react-react-original.svg\" alt=\"React logo\" loading=\"lazy\">" },
    { name: "JavaScript ES6+", note: "My everyday language", cat: "frontend", icon: "<img src=\"assets/icons/javascript-javascript-original.svg\" alt=\"JavaScript logo\" loading=\"lazy\">" },
    { name: "TypeScript", note: "Safer, clearer code", cat: "frontend", icon: "<img src=\"assets/icons/typescript-typescript-original.svg\" alt=\"TypeScript logo\" loading=\"lazy\">" },
    { name: "HTML5 & CSS3", note: "Semantic & responsive", cat: "frontend", icon: "<img src=\"assets/icons/html5-html5-original.svg\" alt=\"HTML5 logo\" loading=\"lazy\" class=\"small\"><img src=\"assets/icons/css3-css3-original.svg\" alt=\"CSS3 logo\" loading=\"lazy\" class=\"small\">" },
    { name: "Tailwind CSS", note: "Fast, consistent styling", cat: "frontend", icon: "<img src=\"assets/icons/tailwindcss-tailwindcss-original.svg\" alt=\"Tailwind CSS logo\" loading=\"lazy\">" },
    { name: "Responsive Design", note: "Mobile-first layouts", cat: "frontend", icon: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#0e5a4d\" stroke-width=\"1.8\"><rect x=\"2\" y=\"5\" width=\"13\" height=\"10\" rx=\"2\"/><rect x=\"16\" y=\"9\" width=\"6\" height=\"11\" rx=\"1.6\"/><path d=\"M6 19h6\"/></svg>" },
    { name: "Node.js", note: "Server-side JavaScript", cat: "backend", icon: "<img src=\"assets/icons/nodejs-nodejs-original.svg\" alt=\"Node.js logo\" loading=\"lazy\">" },
    { name: "Express.js", note: "APIs & routing", cat: "backend", icon: "<img src=\"assets/icons/express-express-original.svg\" alt=\"Express logo\" loading=\"lazy\">" },
    { name: "MongoDB & Mongoose", note: "Data modeling", cat: "backend", icon: "<img src=\"assets/icons/mongodb-mongodb-original.svg\" alt=\"MongoDB logo\" loading=\"lazy\">" },
    { name: "REST APIs", note: "Design & integration", cat: "backend", icon: "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#c75b39\" stroke-width=\"1.9\" stroke-linecap=\"round\"><path d=\"M8 7h9M14 4l3 3-3 3M16 17H7M10 14l-3 3 3 3\"/></svg>" },
    { name: "JWT Auth", note: "Secure sign-in flows", cat: "backend", icon: "<img src=\"assets/icons/jwt.svg\" alt=\"JSON Web Tokens logo\" loading=\"lazy\">" },
    { name: "Socket.io", note: "Real-time features", cat: "backend", icon: "<img src=\"assets/icons/socketio-socketio-original.svg\" alt=\"Socket.io logo\" loading=\"lazy\">" },
    { name: "Git & GitHub", note: "Version control & teamwork", cat: "tools", icon: "<img src=\"assets/icons/git-git-original.svg\" alt=\"Git logo\" loading=\"lazy\" class=\"small\"><img src=\"assets/icons/github-github-original.svg\" alt=\"GitHub logo\" loading=\"lazy\" class=\"small\">" },
    { name: "Figma", note: "From design to code", cat: "tools", icon: "<img src=\"assets/icons/figma-figma-original.svg\" alt=\"Figma logo\" loading=\"lazy\">" },
    { name: "VS Code", note: "Where I live most days", cat: "tools", icon: "<img src=\"assets/icons/vscode-vscode-original.svg\" alt=\"VS Code logo\" loading=\"lazy\">" }
  ];

  var grid = document.getElementById("skillsGrid");
  skills.forEach(function (s) {
    var li = document.createElement("li");
    li.className = "skill";
    li.dataset.cat = s.cat;
    li.innerHTML =
      '<span class="s-icon" aria-hidden="true">' + s.icon + "</span>" +
      "<strong>" + s.name + "</strong><span>" + s.note + "</span>";
    grid.appendChild(li);
  });

  /* ---------- Skill filtering ---------- */
  var chips = document.querySelectorAll(".chip");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.classList.remove("active"); });
      chip.classList.add("active");
      var f = chip.dataset.filter;
      var shown = 0;
      grid.querySelectorAll(".skill").forEach(function (card) {
        var match = f === "all" || card.dataset.cat === f;
        card.classList.toggle("hide", !match);
        if (match) {
          card.classList.remove("pop");
          void card.offsetWidth; // restart animation
          card.style.animationDelay = (shown * 55) + "ms";
          card.classList.add("pop");
          shown++;
        }
      });
    });
  });

  /* ---------- Typing effect ---------- */
  var phrases = [
    "React interfaces.",
    "responsive layouts.",
    "real-time features.",
    "clean, honest code."
  ];
  var typed = document.getElementById("typed");
  var pi = 0, ci = 0, deleting = false;
  function type() {
    var word = phrases[pi];
    ci += deleting ? -1 : 1;
    typed.textContent = word.slice(0, ci);
    var delay = deleting ? 38 : 72;
    if (!deleting && ci === word.length) { delay = 1700; deleting = true; }
    else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 380; }
    setTimeout(type, delay);
  }
  type();

  /* ---------- Reveal on scroll ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });

  /* ---------- Animated counters ---------- */
  var counterIO = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target;
      var target = parseInt(el.dataset.count, 10);
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 1100, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      counterIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll("[data-count]").forEach(function (el) { counterIO.observe(el); });

  /* ---------- Reading progress ---------- */
  var bar = document.getElementById("progressBar");
  window.addEventListener("scroll", function () {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
  }, { passive: true });

  /* ---------- Theme toggle (remembered) ---------- */
  var toggle = document.getElementById("themeToggle");
  if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
  toggle.addEventListener("click", function () {
    var dark = document.body.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var links = document.querySelector(".nav-links");
  menuBtn.addEventListener("click", function () {
    var open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
    menuBtn.textContent = open ? "✕" : "☰";
  });
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      links.classList.remove("open");
      menuBtn.textContent = "☰";
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- Copy email + toast ---------- */
  var toast = document.getElementById("toast");
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2600);
  }
  document.getElementById("copyEmail").addEventListener("click", function () {
    var email = "samehalouthman@gmail.com";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () { showToast("Email copied — talk soon!"); },
        function () { showToast(email); }
      );
    } else {
      showToast(email);
    }
  });

  /* ---------- Gentle tilt on project images ---------- */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".project-media").forEach(function (media) {
      media.addEventListener("mousemove", function (e) {
        var r = media.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        media.style.transform =
          "perspective(900px) rotateY(" + (x * 5) + "deg) rotateX(" + (-y * 5) + "deg)";
      });
      media.addEventListener("mouseleave", function () {
        media.style.transform = "";
      });
      media.style.transition = "transform .35s ease";
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
