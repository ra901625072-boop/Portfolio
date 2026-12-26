import {
  renderProjects,
  initProjectFilters,
  renderAchievements
} from "./modules/projects.js";
import { initAnimations } from "./modules/animations.js";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 768;

export let lenis = null;
if (!isTouchDevice && !prefersReducedMotion) {
  lenis = new Lenis({
    duration: 0.72,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1.05
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

function safeGetItem(key, fallback = null) {
  try { return localStorage.getItem(key); } catch { return fallback; }
}
function safeSetItem(key, value) {
  try { localStorage.setItem(key, value); } catch { /* silent */ }
}

// --- HEADER SCROLL BORDER ---
function initHeaderScroll() {
  const header = document.querySelector("header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

// --- MOBILE NAVIGATION DRAWER ---
function initMobileMenu() {
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");
  const navOverlay = document.getElementById("nav-overlay");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!hamburger || !navMenu) return;

  function closeMenu() {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
    if (navOverlay) navOverlay.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
  }

  function toggleMenu() {
    const isActive = hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    if (navOverlay) navOverlay.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", isActive ? "true" : "false");
    document.body.style.overflow = isActive ? "hidden" : "";
    if (lenis) isActive ? lenis.stop() : lenis.start();
  }

  hamburger.addEventListener("click", toggleMenu);
  if (navOverlay) navOverlay.addEventListener("click", closeMenu);
  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hamburger.classList.contains("active")) {
      closeMenu();
      hamburger.focus();
    }
  });
}

// --- SCROLLSPY ACTIVE UNDERLINE ---
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const linkMap = new Map();
  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href && href.startsWith("#")) linkMap.set(href.slice(1), link);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeLink = linkMap.get(entry.target.id);
          if (activeLink) {
            navLinks.forEach((l) => l.classList.remove("active"));
            activeLink.classList.add("active");
          }
        }
      });
    },
    { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

// --- RESUME IFRAME THEME SYNC ---
function updateIframeTheme(isLight) {
  const iframe = document.querySelector(".resume-iframe");
  if (!iframe) return;

  try {
    if (iframe.contentDocument && iframe.contentDocument.body) {
      iframe.contentDocument.body.classList.toggle("light-theme", isLight);
      iframe.contentDocument.body.classList.toggle("dark-theme", !isLight);
    } else {
      iframe.src = `assets/docs/resume.html?embedded=true&theme=${isLight ? "light" : "dark"}`;
    }
  } catch {
    iframe.src = `assets/docs/resume.html?embedded=true&theme=${isLight ? "light" : "dark"}`;
  }
}

function updateDynamicFavicon(isLight) {
  const icon32 = document.querySelector("link[rel='icon'][sizes='32x32']");
  const icon16 = document.querySelector("link[rel='icon'][sizes='16x16']");
  if (icon32) icon32.href = isLight ? "assets/images/favicon-light-32x32.png" : "assets/images/favicon-32x32.png";
  if (icon16) icon16.href = isLight ? "assets/images/favicon-light-16x16.png" : "assets/images/favicon-16x16.png";
}

function syncResumeButtons(isLight) {
  const btnDark = document.getElementById("dot-theme-dark");
  const btnLight = document.getElementById("dot-theme-light");
  if (!btnDark || !btnLight) return;
  btnLight.classList.toggle("active", isLight);
  btnDark.classList.toggle("active", !isLight);
}

function applyTheme(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  safeSetItem("portfolio-theme", isLight ? "light" : "dark");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", isLight ? "#f5f3ee" : "#0e0e0d");
  updateIframeTheme(isLight);
  updateDynamicFavicon(isLight);
  syncResumeButtons(isLight);
  window.dispatchEvent(new CustomEvent("theme-changed", { detail: { isLight } }));
}

function initTheme() {
  const saved = safeGetItem("portfolio-theme", "dark");
  const isLight = saved === "light";
  const iframe = document.querySelector(".resume-iframe");

  document.body.classList.toggle("light-mode", isLight);
  if (iframe) iframe.src = `assets/docs/resume.html?embedded=true&theme=${isLight ? "light" : "dark"}`;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) themeMeta.setAttribute("content", isLight ? "#f5f3ee" : "#0e0e0d");
  updateDynamicFavicon(isLight);
  syncResumeButtons(isLight);

  const themeToggle = document.getElementById("theme-toggle");
  if (!themeToggle) return;
  themeToggle.addEventListener("click", () => {
    applyTheme(!document.body.classList.contains("light-mode"));
  });
}

function initResumeThemeToggle() {
  const btnDark = document.getElementById("dot-theme-dark");
  const btnLight = document.getElementById("dot-theme-light");
  if (!btnDark || !btnLight) return;

  btnDark.addEventListener("click", () => {
    syncResumeButtons(false);
    updateIframeTheme(false);
  });
  btnLight.addEventListener("click", () => {
    syncResumeButtons(true);
    updateIframeTheme(true);
  });
}

// --- SKILLS TABS (Roving tabindex + Arrow/Home/End keys) ---
function initSkillsTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanes = document.querySelectorAll(".skills-pane");
  if (!tabBtns.length) return;

  tabBtns.forEach((b, i) => {
    b.setAttribute("tabindex", b.classList.contains("active") || (i === 0 && !document.querySelector(".tab-btn.active")) ? "0" : "-1");
  });

  function switchTab(btn) {
    if (btn.classList.contains("active")) return;
    const targetTab = btn.dataset.tab;

    tabBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
      b.setAttribute("tabindex", "-1");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    btn.setAttribute("tabindex", "0");

    tabPanes.forEach((pane) => {
      pane.classList.toggle("active", pane.id === `${targetTab}-skills`);
    });
  }

  tabBtns.forEach((btn) => btn.addEventListener("click", () => switchTab(btn)));

  const tabsList = document.querySelector(".skills-tabs");
  if (tabsList) {
    tabsList.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      const index = Array.from(tabBtns).indexOf(document.activeElement);
      if (index === -1) return;

      e.preventDefault();
      let nextIndex = index;
      if (e.key === "ArrowRight") nextIndex = (index + 1) % tabBtns.length;
      else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabBtns.length) % tabBtns.length;
      else if (e.key === "Home") nextIndex = 0;
      else if (e.key === "End") nextIndex = tabBtns.length - 1;

      tabBtns[nextIndex].focus();
      switchTab(tabBtns[nextIndex]);
    });
  }
}

// --- TOAST NOTIFICATIONS ---
function showToast(title, message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    container.setAttribute("role", "status");
    container.setAttribute("aria-live", "polite");
    document.body.appendChild(container);
  }

  const isSuccess = title.toLowerCase().includes("sent") || title.toLowerCase().includes("success");
  const iconSvg = isSuccess
    ? `<svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`
    : `<svg class="toast-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

  const toast = document.createElement("div");
  toast.className = `toast ${isSuccess ? "toast-success" : "toast-error"}`;
  toast.innerHTML = `
    <div class="toast-header-bar">
      <div class="toast-title-group">
        ${iconSvg}
        <div class="toast-title">${title}</div>
      </div>
      <button type="button" class="toast-close-btn" aria-label="Dismiss notification">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
      </button>
    </div>
    <div class="toast-message">${message}</div>
    <div class="toast-progress-bar-wrapper">
      <div class="toast-progress-bar"></div>
    </div>
  `;
  container.appendChild(toast);

  const dismiss = () => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 240);
  };

  toast.querySelector(".toast-close-btn")?.addEventListener("click", dismiss);

  requestAnimationFrame(() => {
    toast.classList.add("show");
    const bar = toast.querySelector(".toast-progress-bar");
    if (bar) {
      bar.style.transition = "transform 4.2s linear";
      bar.getBoundingClientRect();
      bar.style.transform = "scaleX(0)";
    }
  });

  setTimeout(dismiss, 4250);
}

// --- CONTACT FORM VALIDATION & SUBMISSION ---
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const btnText = submitBtn?.querySelector(".btn-text");

  const fields = [
    { id: "name", validate: (v) => v.length >= 2, errorMsg: "Please enter at least 2 characters." },
    { id: "email", validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), errorMsg: "Please enter a valid email address." },
    { id: "subject", validate: (v) => v.length >= 3, errorMsg: "Please describe the scope briefly (3+ characters)." },
    { id: "message", validate: (v) => v.length >= 10, errorMsg: "Please include at least 10 characters." }
  ];

  fields.forEach((field) => {
    const input = form.querySelector(`#${field.id}`);
    if (!input) return;

    const errId = `${field.id}-error`;
    const errEl = document.createElement("span");
    errEl.id = errId;
    errEl.className = "error-message";
    errEl.setAttribute("role", "alert");
    errEl.textContent = field.errorMsg;
    input.setAttribute("aria-describedby", errId);
    input.parentNode.appendChild(errEl);

    const validateField = (fromSubmit = false) => {
      const val = input.value.trim();
      if (val === "" && !fromSubmit) {
        input.classList.remove("is-valid", "is-invalid");
        input.removeAttribute("aria-invalid");
      } else if (field.validate(val)) {
        input.classList.add("is-valid");
        input.classList.remove("is-invalid");
        input.setAttribute("aria-invalid", "false");
      } else {
        input.classList.add("is-invalid");
        input.classList.remove("is-valid");
        input.setAttribute("aria-invalid", "true");
      }
    };

    input.addEventListener("input", () => {
      if (input.classList.contains("is-invalid") || input.classList.contains("is-valid")) {
        validateField(false);
      }
    });
    input.addEventListener("blur", () => validateField(false));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let firstInvalid = null;
    let isValid = true;

    fields.forEach((field) => {
      const input = form.querySelector(`#${field.id}`);
      if (!input) return;
      const ok = field.validate(input.value.trim());
      input.classList.toggle("is-valid", ok);
      input.classList.toggle("is-invalid", !ok);
      input.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok) {
        isValid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });

    if (!isValid) {
      showToast("Check inputs", "Please fix the highlighted fields before sending.");
      firstInvalid?.focus();
      return;
    }

    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const subject = form.querySelector("#subject").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add("btn-loading");
    }
    if (btnText) btnText.textContent = "Sending...";

    fetch("https://formsubmit.co/ajax/rajput.akshay.dev@gmail.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ Name: name, Email: email, Subject: subject, Message: message })
    })
      .then((res) => {
        if (!res.ok) throw new Error("Request failed");
        return res.json();
      })
      .then(() => {
        if (submitBtn) {
          submitBtn.classList.remove("btn-loading");
          submitBtn.classList.add("btn-success-pulse");
          setTimeout(() => {
            submitBtn.classList.remove("btn-success-pulse");
            submitBtn.disabled = false;
          }, 1400);
        }
        if (btnText) btnText.textContent = "Message Sent";
        setTimeout(() => { if (btnText) btnText.textContent = "Send Message"; }, 2600);
        showToast("Message Sent", `Thank you, ${name}. I will reply shortly.`);
        form.reset();
        fields.forEach((f) => {
          const el = form.querySelector(`#${f.id}`);
          el?.classList.remove("is-valid", "is-invalid");
          el?.removeAttribute("aria-invalid");
        });
      })
      .catch(() => {
        if (submitBtn) {
          submitBtn.classList.remove("btn-loading");
          submitBtn.classList.add("btn-error-shake");
          setTimeout(() => {
            submitBtn.classList.remove("btn-error-shake");
            submitBtn.disabled = false;
          }, 800);
        }
        if (btnText) btnText.textContent = "Send Message";
        showToast("Send Failed", "Could not send your message. Please email directly.");
      });
  });
}

// --- SMOOTH ANCHOR LINKS ---
function initAnchorLinks() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || link.classList.contains("skip-to-content")) return;

    link.addEventListener("click", (e) => {
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, { offset: -16 });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  document.getElementById("scroll-top")?.addEventListener("click", () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

// --- HAIRLINE SCROLL PROGRESS ---
function initScrollProgress() {
  const bar = document.getElementById("scroll-progress");
  if (!bar) return;

  if (lenis) {
    lenis.on("scroll", (e) => {
      bar.style.transform = `scaleX(${e.progress})`;
    });
  } else {
    window.addEventListener(
      "scroll",
      () => {
        const total = document.documentElement.scrollHeight - window.innerHeight;
        if (total > 0) bar.style.transform = `scaleX(${window.scrollY / total})`;
      },
      { passive: true }
    );
  }
}

// --- INIT ---
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initHeaderScroll();
  initMobileMenu();
  initScrollSpy();
  initResumeThemeToggle();
  initSkillsTabs();
  initContactForm();
  initAnchorLinks();
  initScrollProgress();

  renderProjects("all");
  initProjectFilters();
  renderAchievements();
  initAnimations();

  window.addEventListener("recalc-offsets", () => ScrollTrigger.refresh(), { passive: true });
});
