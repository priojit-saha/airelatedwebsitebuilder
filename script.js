/* ===== Loading Screen ===== */
(function initLoader() {
  const bar = document.getElementById("loaderBar");
  const percentEl = document.getElementById("loaderPercent");
  const statusEl = document.getElementById("loaderStatus");
  const loader = document.getElementById("loader");

  const steps = [
    "Booting love.exe...",
    "Compiling memories...",
    "Fetching butterflies...",
    "Resolving forever dependencies...",
    "Optimizing happiness index...",
    "Deploying to your heart ❤",
  ];

  let progress = 0;
  const tick = setInterval(() => {
    progress += Math.random() * 9 + 4;
    if (progress >= 100) progress = 100;

    bar.style.width = progress + "%";
    percentEl.textContent = Math.floor(progress) + "%";
    statusEl.textContent = steps[Math.min(steps.length - 1, Math.floor(progress / (100 / steps.length)))];

    if (progress >= 100) {
      clearInterval(tick);
      setTimeout(() => {
        loader.classList.add("hidden");
        document.body.style.overflow = "";
      }, 550);
    }
  }, 180);

  document.body.style.overflow = "hidden";
})();

/* ===== Floating Particles ===== */
(function initParticles() {
  const container = document.getElementById("particles");
  if (!container) return;
  const glyphs = ["❤", "♡", "✦", "❀"];
  const count = window.innerWidth < 600 ? 14 : 26;

  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "particle";
    p.textContent = glyphs[Math.floor(Math.random() * glyphs.length)];
    p.style.left = Math.random() * 100 + "vw";
    p.style.fontSize = Math.random() * 14 + 10 + "px";
    p.style.animationDuration = Math.random() * 12 + 10 + "s";
    p.style.animationDelay = Math.random() * 12 + "s";
    p.style.color = Math.random() > 0.5 ? "var(--pink)" : "var(--gold)";
    container.appendChild(p);
  }
})();

/* ===== Navbar scroll + mobile toggle ===== */
(function initNav() {
  const navbar = document.getElementById("navbar");
  const toggle = document.getElementById("navToggle");
  const links = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  toggle.addEventListener("click", () => links.classList.toggle("open"));
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => links.classList.remove("open"))
  );
})();

/* ===== Reveal on scroll ===== */
(function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
})();

/* ===== Animated counters ===== */
(function initCounters() {
  // Days together — change this date to your real start date
  const START_DATE = new Date("2025-01-01T00:00:00");
  const daysEl = document.querySelector("[data-count-days]");
  if (daysEl) {
    const days = Math.max(
      0,
      Math.floor((Date.now() - START_DATE.getTime()) / 86400000)
    );
    daysEl.dataset.count = String(days);
  }

  function animate(el) {
    const target = parseFloat(el.dataset.count || "0");
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const duration = 1600;
    const start = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      el.textContent = val.toLocaleString(undefined, {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      });
      if (t < 1) requestAnimationFrame(frame);
      else
        el.textContent = target.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        });
    }
    requestAnimationFrame(frame);
  }

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  document
    .querySelectorAll("[data-count], [data-count-days]")
    .forEach((el) => counterObserver.observe(el));
})();

/* ===== Background Music ===== */
(function initMusic() {
  const audio = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const label = document.getElementById("musicLabel");
  if (!audio || !toggle) return;

  audio.volume = 0.55;
  let started = false;

  function play() {
    audio.play().then(() => {
      toggle.classList.add("playing");
      toggle.setAttribute("aria-pressed", "true");
      label.textContent = "Aj Se Teri";
      started = true;
    }).catch(() => {
      // Autoplay blocked — wait for explicit click
    });
  }

  function pause() {
    audio.pause();
    toggle.classList.remove("playing");
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "Play song";
  }

  toggle.addEventListener("click", () => {
    if (audio.paused) play();
    else pause();
  });

  // Try to start music on the first user interaction anywhere on the page
  function tryAutoStart() {
    if (!started && audio.paused) play();
    window.removeEventListener("pointerdown", tryAutoStart);
    window.removeEventListener("keydown", tryAutoStart);
  }
  window.addEventListener("pointerdown", tryAutoStart);
  window.addEventListener("keydown", tryAutoStart);
})();

/* ===== Smooth anchor scrolling ===== */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
