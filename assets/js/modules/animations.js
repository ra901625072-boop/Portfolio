import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Calm Swiss Editorial Motion — subtle 10–12px settle reveals, zero theatrics
const EDITORIAL_EASE = "power2.out";

function initSectionReveals() {
  const sections = document.querySelectorAll(".reveal");
  if (!sections.length) return;

  sections.forEach((section) => {
    const header = section.querySelector(".section-header");
    if (header) {
      gsap.from(header, {
        opacity: 0,
        y: 12,
        duration: 0.42,
        ease: EDITORIAL_EASE,
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: header,
          start: "top 90%",
          once: true
        }
      });
    }

    if (section.id === "about") {
      ScrollTrigger.create({
        trigger: section,
        start: "top 82%",
        once: true,
        onEnter: () => animateStatsCounters()
      });
    }
  });
}

let statsAnimated = false;
export function animateStatsCounters() {
  if (statsAnimated) return;
  statsAnimated = true;

  const stats = document.querySelectorAll(".stat-number span");
  stats.forEach((stat) => {
    const target = parseInt(stat.dataset.target, 10);
    if (Number.isNaN(target)) return;
    const obj = { count: 0 };
    gsap.to(obj, {
      count: target,
      duration: 0.9,
      ease: "power2.out",
      onUpdate: () => {
        stat.textContent = Math.floor(obj.count);
      },
      onComplete: () => {
        stat.textContent = target;
      }
    });
  });
}

export function initAnimations() {
  document.body.classList.add("site-loaded");

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    statsAnimated = true;
    return;
  }

  initSectionReveals();
}

// Lightweight stubs kept for module API compatibility
export function updateNavIndicator() {}
export function animatePercentageText() {}
export function triggerPageTransition(targetId, callback) {
  const target = document.getElementById(targetId);
  if (target) target.scrollIntoView({ behavior: "smooth" });
  if (callback) callback();
}
