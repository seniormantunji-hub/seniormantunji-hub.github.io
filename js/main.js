// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Nav border on scroll
const nav = document.querySelector(".nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll reveal
const items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;
    io.observe(el);
  });
} else {
  items.forEach((el) => el.classList.add("is-visible"));
}

// Voice demos: only one plays at a time
const audios = document.querySelectorAll(".demo audio");
audios.forEach((audio) => {
  const card = audio.closest(".demo");
  audio.addEventListener("play", () => {
    audios.forEach((a) => { if (a !== audio) a.pause(); });
    card.classList.add("is-playing");
  });
  audio.addEventListener("pause", () => card.classList.remove("is-playing"));
  audio.addEventListener("ended", () => card.classList.remove("is-playing"));
});

// Spotlight that follows the cursor on cards
document.querySelectorAll(".card, .result, .toolgroup").forEach((el) => {
  el.addEventListener("pointermove", (e) => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

// Count up the numbers in Results when they scroll into view
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if ("IntersectionObserver" in window && !reduce) {
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      cio.unobserve(entry.target);
      const el = entry.target;
      const m = el.textContent.match(/^([^0-9]*)(\d+)(.*)$/);
      if (!m) return;
      const [, pre, num, post] = m;
      const end = +num, start = performance.now(), dur = 1400;
      const tick = (t) => {
        const p = Math.min((t - start) / dur, 1);
        el.textContent = pre + Math.round(end * (1 - Math.pow(1 - p, 3))) + post;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll(".result strong, .stats dt").forEach((el) => cio.observe(el));
}

document.getElementById("year").textContent = new Date().getFullYear();
