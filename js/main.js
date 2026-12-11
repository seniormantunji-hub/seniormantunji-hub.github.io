(() => {
  // ---------- Mobile Menu (with Escape & outside-click) ----------
  const toggle = document.querySelector(".nav__toggle");
  const menu = document.getElementById("menu");
  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  };

  if (toggle && menu) {
    toggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    menu.addEventListener("click", (e) => {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("click", (e) => {
      if (menu.classList.contains("is-open") && !menu.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });
  }

  // ---------- Theme Toggle (Dark / Warm Paper Light) ----------
  const themeBtn = document.getElementById("theme-toggle");
  const root = document.documentElement;
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch {}
    });
  }

  // ---------- Print / Save Resume PDF ----------
  document.querySelectorAll("[data-print-resume]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMenu();
      window.print();
    });
  });

  // ---------- Sticky Nav Border, Progress Bar & Scroll Spy ----------
  const nav = document.querySelector(".nav");
  const progressBar = document.getElementById("scroll-progress");
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  const onScroll = () => {
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 12);
    if (progressBar) {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    const pos = window.scrollY + 140;
    let current = "";
    for (const sec of sections) {
      if (sec.offsetTop <= pos) current = sec.id;
    }
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.nav === current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Live Timezone Clocks ----------
  const clocks = [
    { el: document.getElementById("clock-lagos"), tz: "Africa/Lagos" },
    { el: document.getElementById("clock-london"), tz: "Europe/London" },
    { el: document.getElementById("clock-ny"), tz: "America/New_York" },
  ];
  const tzStatus = document.getElementById("tz-status");

  const updateClocks = () => {
    const now = new Date();
    clocks.forEach(({ el, tz }) => {
      if (!el) return;
      el.textContent = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      }).format(now);
    });

    if (tzStatus) {
      const lagosHour = Number(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Africa/Lagos",
          hour: "numeric",
          hour12: false,
        }).format(now)
      );
      const isOnline = lagosHour >= 9 && lagosHour < 22;
      tzStatus.textContent = isOnline
        ? "Online now · US Eastern & UK/EU overlap"
        : "Offline · Replies within 1 business day";
      tzStatus.style.color = isOnline ? "var(--online)" : "var(--muted)";
    }
  };
  updateClocks();
  setInterval(updateClocks, 30000);

  // ---------- Interactive Case Study Modal ----------
  const CASE_DATA = {
    lshomes: {
      tag: "LSHOMES NG · GENERAL MANAGER · 2025 – 2026",
      title: "Standardizing luxury short-term rental operations across 10 properties",
      metrics: [
        { val: "+20%", label: "Guest satisfaction" },
        { val: "−40%", label: "Resolution time" },
        { val: "−15%", label: "Maintenance costs" },
      ],
      challenge:
        "Guest requests, check-ins, and property repairs were handled ad hoc across WhatsApp threads and individual staff, creating slow issue resolution and unpredictable vendor spend.",
      system: [
        "Authored an end-to-end booking-to-checkout SOP covering pre-arrival QA, check-in verification, mid-stay pulse checks, and turnover inspection.",
        "Built a structured Slack + Google Forms escalation pipeline so every guest issue was logged, triaged by severity, and owned to close.",
        "Implemented a central inventory and asset-tracking ledger tied to vendor SLA checklists and monthly maintenance budgets.",
        "Collaborated directly on building and shipping the company website.",
      ],
      tools: ["Slack", "Google Workspace", "Airbnb", "Booking.com", "Inventory Ledger"],
    },
    shortlets: {
      tag: "SHORTLETS.NG · FOUNDING TEAM → COO · 2018 – 2025",
      title: "Scaling a short-term rental agency from apartment onboarding to C-suite operations",
      metrics: [
        { val: "+25%", label: "Faster occupancy cycles" },
        { val: "+15%", label: "Completed bookings" },
        { val: "+30%", label: "Facility reliability" },
      ],
      challenge:
        "Growing from a handful of onboarded apartments into a high-volume booking agency exposed gaps in unit turnover speed, contractor accountability, and 24/7 booking conversion.",
      system: [
        "Built a real-time turnover tracker coordinating housekeeping, inspection, and listing availability to shorten gaps between stays.",
        "Standardized 24/7 sales and customer success operations — handling modifications, refunds, and service recovery while feeding guest insights back into SOPs.",
        "Rolled out contractor QA checklists and digital maintenance logs across the property network.",
      ],
      tools: ["CRM & Booking Systems", "Google Sheets", "SOP Playbooks", "WhatsApp Business"],
    },
    bluealligator: {
      tag: "BLUE ALLIGATOR ACQUISITION CORP. (US) · ADMIN OPS · 2026",
      title: "Building an executive Master Operations Hub for a US acquisition firm",
      metrics: [
        { val: "1 Hub", label: "Master Ops System" },
        { val: "6 PPMs", label: "Portfolio companies" },
        { val: "US ET", label: "Cross-timezone ops" },
      ],
      challenge:
        "Leadership needed a single source of truth for cross-timezone communications, investor documentation across six portfolio entities, and rapid executive research.",
      system: [
        "Designed and launched the Master Operations Hub: unified communication logs, daily sync cadences, and standardized inbox routing.",
        "Created a reusable master template to draft and format Private Placement Memorandums for six portfolio companies with consistent executive polish.",
        "Delivered a placement agent directory and corporate bond strategy brief to support CEO decision-making.",
      ],
      tools: ["Google Workspace", "Notion", "Slack", "Executive Research", "Document Ops"],
    },
  };

  const modal = document.getElementById("case-modal");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalMetrics = document.getElementById("modal-metrics");
  const modalBody = document.getElementById("modal-body");
  const modalTools = document.getElementById("modal-tools");
  const modalClose = document.getElementById("modal-close");
  const modalCta = document.getElementById("modal-cta");

  const openCase = (id) => {
    const data = CASE_DATA[id];
    if (!data || !modal) return;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalMetrics.innerHTML = data.metrics
      .map((m) => `<div><strong>${m.val}</strong><span>${m.label}</span></div>`)
      .join("");
    modalBody.innerHTML = `
      <h3>The Bottleneck</h3>
      <p>${data.challenge}</p>
      <h3>The System Built</h3>
      <ul>${data.system.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;
    modalTools.innerHTML = data.tools.map((t) => `<li>${t}</li>`).join("");
    modal.showModal();
  };

  document.querySelectorAll("[data-open-case]").forEach((btn) => {
    btn.addEventListener("click", () => openCase(btn.dataset.openCase));
  });

  if (modal) {
    modalClose?.addEventListener("click", () => modal.close());
    modalCta?.addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.close();
    });
  }

  // ---------- Voice Over Reel Player & Video Sync ----------
  const tracks = [...document.querySelectorAll(".reel-track")];
  const voVideo = document.getElementById("vo-video");
  let activeAudio = null;
  let activeTrack = null;

  const stopActive = () => {
    if (activeAudio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    }
    if (activeTrack) {
      activeTrack.classList.remove("is-playing");
      const bar = activeTrack.querySelector(".reel-progress");
      if (bar) bar.style.width = "0%";
    }
    activeAudio = null;
    activeTrack = null;
  };

  voVideo?.addEventListener("play", stopActive);

  tracks.forEach((track) => {
    const btn = track.querySelector(".reel-play");
    const progress = track.querySelector(".reel-progress");
    const bar = track.querySelector(".reel-bar");
    const note = track.querySelector(".reel-note");
    const src = track.dataset.src;
    if (!btn || !src) return;

    const audio = new Audio(src);
    audio.preload = "metadata";

    audio.addEventListener("timeupdate", () => {
      if (!audio.duration || !progress) return;
      progress.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    });

    audio.addEventListener("ended", stopActive);

    audio.addEventListener("error", () => {
      track.classList.remove("is-playing");
      if (note) {
        note.textContent = `Could not load ${src}.`;
      }
      activeAudio = null;
      activeTrack = null;
    });

    btn.addEventListener("click", () => {
      if (activeTrack === track && activeAudio && !activeAudio.paused) {
        stopActive();
        return;
      }
      stopActive();
      if (voVideo && !voVideo.paused) voVideo.pause();
      if (note) note.textContent = "";
      activeAudio = audio;
      activeTrack = track;
      track.classList.add("is-playing");
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch((err) => {
          track.classList.remove("is-playing");
          if (note) note.textContent = `Playback blocked: ${err?.message || "tap again to play"}`;
          activeAudio = null;
          activeTrack = null;
        });
      }
    });

    bar?.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = bar.getBoundingClientRect();
      audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
    });
  });

  // ---------- One-Click Copy Email ----------
  const copyBtn = document.getElementById("copy-email");
  if (copyBtn) {
    const email = copyBtn.dataset.email;
    const original = copyBtn.textContent;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied to clipboard ✓";
        setTimeout(() => { copyBtn.textContent = original; }, 2200);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  // ---------- Scroll Reveal (with hash-jump & safety fallback) ----------
  const reveals = document.querySelectorAll(".reveal");
  const showAllReveals = () => reveals.forEach((el) => el.classList.add("is-visible"));

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px" }
    );
    reveals.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 3) * 50}ms`;
      io.observe(el);
    });
    window.addEventListener("hashchange", showAllReveals);
    if (window.location.hash) showAllReveals();
    setTimeout(showAllReveals, 1200);
  } else {
    showAllReveals();
  }

  // ---------- Subtle Metric Count-Up ----------
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if ("IntersectionObserver" in window && !reduceMotion) {
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          cio.unobserve(entry.target);
          const el = entry.target;
          const m = el.textContent.trim().match(/^([^0-9]*)(\d+)(.*)$/);
          if (!m) return;
          const [, pre, num, post] = m;
          const end = Number(num);
          const start = performance.now();
          const dur = 1100;
          const tick = (t) => {
            const p = Math.min((t - start) / dur, 1);
            el.textContent = `${pre}${Math.round(end * (1 - Math.pow(1 - p, 3)))}${post}`;
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      },
      { threshold: 0.6 }
    );
    document.querySelectorAll(".metrics-strip dt[data-count]").forEach((el) => cio.observe(el));
  }

  // ---------- Footer Year ----------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
