/* ==========================================================================
   Esraa Gomaa — Portfolio · interactions
   Vanilla JS, no dependencies.
   ========================================================================== */
(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Theme: light / dark ---------- */
  const root = document.documentElement;
  const themeMeta = $('meta[name="theme-color"]');
  const themeToggles = $$("[data-theme-toggle]");
  const THEME_KEY = "esraa-theme";
  const themeColors = { light: "#F6F1E8", dark: "#111716" };
  let themeTimer = 0;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function storedTheme() {
    try {
      const value = localStorage.getItem(THEME_KEY);
      return value === "dark" || value === "light" ? value : null;
    } catch (err) {
      return null;
    }
  }
  function syncThemeUI() {
    const dark = currentTheme() === "dark";
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    themeToggles.forEach((btn) => {
      btn.setAttribute("aria-label", label);
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("title", label);
    });
    if (themeMeta) themeMeta.setAttribute("content", dark ? themeColors.dark : themeColors.light);
  }
  function applyTheme(next, animate) {
    if (animate && !reduceMotion) {
      root.classList.add("theme-anim");
      window.clearTimeout(themeTimer);
      themeTimer = window.setTimeout(() => root.classList.remove("theme-anim"), 420);
    }
    root.setAttribute("data-theme", next);
    syncThemeUI();
  }
  syncThemeUI();
  themeToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      applyTheme(next, true);
      try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* storage blocked */ }
    });
  });
  if (window.matchMedia) {
    const schemeQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const onSchemeChange = (event) => {
      if (!storedTheme()) applyTheme(event.matches ? "dark" : "light", true);
    };
    if (schemeQuery.addEventListener) schemeQuery.addEventListener("change", onSchemeChange);
    else if (schemeQuery.addListener) schemeQuery.addListener(onSchemeChange);
  }

  /* ---------- Header, scroll progress, back-to-top ---------- */
  const header = $("#site-header");
  const progressBar = $("#scroll-progress-bar");
  const toTop = $("#to-top");
  let ticking = false;

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    const doc = document.documentElement;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);
    header.classList.toggle("scrolled", y > 24);
    if (progressBar) progressBar.style.transform = `scaleX(${Math.min(1, y / max)})`;
    if (toTop) toTop.classList.toggle("is-visible", y > 700);
    ticking = false;
  }
  window.addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- Mobile menu ---------- */
  const menu = $("#mobile-menu");
  const menuToggle = $("#menu-toggle");
  const menuClose = $("#menu-close");
  let lastFocused = null;

  function focusableIn(container) {
    return $$('a[href], button:not([disabled])', container).filter((el) => el.offsetParent !== null);
  }
  function setMenu(open, returnFocus = true) {
    if (!menu || !menuToggle) return;
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", String(!open));
    if (open) {
      menu.removeAttribute("inert");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close menu");
      document.body.classList.add("no-scroll");
      window.setTimeout(() => menuClose && menuClose.focus(), 80);
    } else {
      menu.setAttribute("inert", "");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      document.body.classList.remove("no-scroll");
      if (returnFocus) (lastFocused || menuToggle).focus();
    }
  }
  if (menu && menuToggle && menuClose) {
    menuToggle.addEventListener("click", () => {
      lastFocused = document.activeElement;
      setMenu(true);
    });
    menuClose.addEventListener("click", () => setMenu(false));
    $$("a", menu).forEach((link) => link.addEventListener("click", () => setMenu(false, false)));
    document.addEventListener("keydown", (event) => {
      if (!menu.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        event.preventDefault();
        setMenu(false);
        return;
      }
      if (event.key === "Tab") {
        const items = focusableIn(menu);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$("[data-reveal]");
  // Gentle stagger for card grids
  $$(".skills-grid, .services-grid, .projects-grid").forEach((grid) => {
    $$("[data-reveal]", grid).forEach((el, index) => {
      el.style.setProperty("--delay", `${(index % 3) * 70}ms`);
    });
  });

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -7% 0px" });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Animated counters ---------- */
  const counters = $$(".count");
  function animateCount(el) {
    const target = parseInt(el.dataset.count || "0", 10);
    if (reduceMotion || !target) {
      el.textContent = pad(target);
      return;
    }
    const duration = 1100;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = pad(Math.round(target * eased));
      if (p < 1) window.requestAnimationFrame(tick);
    }
    window.requestAnimationFrame(tick);
  }
  if (counters.length) {
    if (reduceMotion || !("IntersectionObserver" in window)) {
      counters.forEach((el) => animateCount(el));
    } else {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.6 });
      counters.forEach((el) => counterObserver.observe(el));
    }
  }

  /* ---------- Active navigation link ---------- */
  const navLinks = $$(".nav-link");
  const sections = ["about", "skills", "services", "work", "journey", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const visibleSections = new Set();
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target.id);
        else visibleSections.delete(entry.target.id);
      });
      const activeId = visibleSections.size ? Array.from(visibleSections).pop() : "";
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${activeId}`;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
    sections.forEach((section) => navObserver.observe(section));
  }

  /* ---------- Subtle hero parallax ---------- */
  const heroVisual = $(".hero-visual");
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (heroVisual && canHover && !reduceMotion) {
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    const apply = () => {
      heroVisual.style.setProperty("--px", `${targetX.toFixed(2)}px`);
      heroVisual.style.setProperty("--py", `${targetY.toFixed(2)}px`);
      rafId = 0;
    };
    heroVisual.addEventListener("pointermove", (event) => {
      const rect = heroVisual.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 14;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    });
    heroVisual.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = window.requestAnimationFrame(apply);
    });
  }

  /* ---------- Copy email ---------- */
  const copyBtn = $("#copy-email");
  const copyStatus = $("#copy-status");
  let copyTimer = 0;

  function legacyCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function showCopyState(ok) {
    if (!copyBtn) return;
    const label = $("span", copyBtn);
    const use = $("use", copyBtn);
    copyBtn.classList.toggle("is-copied", ok);
    if (label) label.textContent = ok ? "Copied!" : "Press Ctrl+C";
    if (use) use.setAttribute("href", ok ? "#i-check" : "#i-copy");
    if (copyStatus) copyStatus.textContent = ok ? "Email address copied to clipboard." : "Could not copy automatically. Please select the email address and copy it manually.";
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyBtn.classList.remove("is-copied");
      if (label) label.textContent = "Copy";
      if (use) use.setAttribute("href", "#i-copy");
      if (copyStatus) copyStatus.textContent = "";
    }, 2200);
  }
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "";
      let ok = false;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          ok = true;
        } else {
          ok = legacyCopy(email);
        }
      } catch (err) {
        ok = legacyCopy(email);
      }
      showCopyState(ok);
    });
  }
})();
