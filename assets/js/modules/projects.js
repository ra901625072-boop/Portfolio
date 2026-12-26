import { PROJECTS_DATA, ACHIEVEMENTS_DATA } from "../data/projects-data.js";
import { lenis } from "../app.js";

// --- RENDER STATIC EDITORIAL PROJECT PLATES ---
export function renderProjects(filterValue = "all") {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  container.innerHTML = "";

  const filtered = filterValue === "all"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => {
        const categories = Array.isArray(p.categories) ? p.categories : [p.category];
        return categories.includes(filterValue);
      });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 3rem 0; color: var(--text-secondary);">
        <p>No projects found in this category.</p>
      </div>
    `;
    return;
  }

  filtered.forEach((project, idx) => {
    // Only span the lead card full-width when filtered count is odd (prevents lonely orphan cards)
    const isFeatured = filtered.length % 2 === 1 && idx === 0;
    const card = document.createElement("article");
    card.className = isFeatured ? "project-card is-featured" : "project-card";
    card.dataset.id = project.id;
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", `Open case study for ${project.title}`);

    const indexLabel = String(idx + 1).padStart(2, "0");
    const tagsInline = project.tags.slice(0, 3).join(" · ");
    const webpSrc = project.image.replace(/\.(png|jpg|jpeg)$/i, ".webp");

    card.innerHTML = `
      <div class="project-img-container shimmer-wrapper">
        <picture>
          <source srcset="${webpSrc}" type="image/webp">
          <img src="${project.image}" alt="${project.title}" loading="lazy" width="1000" height="625" decoding="async">
        </picture>
      </div>
      <div class="project-card-content">
        <div class="project-meta-row">
          <span class="project-index">${indexLabel}</span>
          <span class="project-tags-inline">${tagsInline}</span>
        </div>
        <h3 class="project-card-title">${project.title}</h3>
        <p class="project-card-desc">${project.description}</p>
        <span class="project-card-cta" aria-hidden="true">Read case study &rarr;</span>
      </div>
    `;

    card.addEventListener("click", () => openCaseStudy(project.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCaseStudy(project.id);
      }
    });

    container.appendChild(card);
  });
}

// --- FILTER TABS ---
export function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const grid = document.getElementById("projects-grid");
  if (!filterButtons.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("active")) return;

      filterButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-pressed", "true");

      const filterValue = btn.dataset.filter;
      if (grid && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        grid.style.opacity = "0";
        setTimeout(() => {
          renderProjects(filterValue);
          grid.style.opacity = "1";
          window.dispatchEvent(new CustomEvent("recalc-offsets"));
        }, 160);
      } else {
        renderProjects(filterValue);
        window.dispatchEvent(new CustomEvent("recalc-offsets"));
      }
    });
  });
}

// --- CASE STUDY MODAL ---
function getScrollbarWidth() {
  return window.innerWidth - document.documentElement.clientWidth;
}

let previouslyFocusedElement = null;
let modalKeydownHandler = null;

function setupModalOverlayListeners(modalOverlay, modalWrapper) {
  previouslyFocusedElement = document.activeElement;
  const sbWidth = getScrollbarWidth();
  if (sbWidth > 0) {
    document.body.style.paddingRight = `${sbWidth}px`;
    const header = document.querySelector("header");
    if (header) header.style.paddingRight = `${sbWidth}px`;
  }

  document.body.style.overflow = "hidden";
  if (lenis) lenis.stop();

  modalOverlay.classList.remove("is-closing");
  modalOverlay.classList.add("active");

  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) {
    closeBtn.focus();
    closeBtn.addEventListener("click", closeCaseStudy);
  }

  const handleOverlayClick = (e) => {
    if (e.target === modalOverlay) closeCaseStudy();
  };
  modalOverlay.addEventListener("click", handleOverlayClick);
  modalOverlay._overlayClick = handleOverlayClick;

  const focusableSelectors =
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex="0"]';

  modalKeydownHandler = (e) => {
    if (e.key === "Escape") {
      closeCaseStudy();
      return;
    }
    if (e.key === "Tab") {
      const focusables = modalWrapper.querySelectorAll(focusableSelectors);
      if (!focusables.length) return;
      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) {
        lastEl.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        firstEl.focus();
        e.preventDefault();
      }
    }
  };
  document.addEventListener("keydown", modalKeydownHandler);
}

export function openCaseStudy(projectId) {
  const project = PROJECTS_DATA.find((p) => p.id === projectId);
  if (!project) return;

  const modalOverlay = document.getElementById("case-study-modal");
  if (!modalOverlay) return;
  const modalWrapper = modalOverlay.querySelector(".modal-wrapper");
  if (!modalWrapper) return;

  const tagsHtml = project.tags.map((tag) => `<span>${tag}</span>`).join("<span>&middot;</span>");
  const webpSrc = project.image.replace(/\.(png|jpg|jpeg)$/i, ".webp");

  modalWrapper.innerHTML = `
    <div class="modal-drag-handle" aria-hidden="true"></div>
    <button type="button" class="modal-close-btn" id="modal-close" aria-label="Close case study">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
    </button>
    <div class="modal-cover-wrapper shimmer-wrapper">
      <picture>
        <source srcset="${webpSrc}" type="image/webp">
        <img src="${project.image}" alt="${project.title}" class="modal-cover-img" width="1000" height="560" decoding="async">
      </picture>
    </div>
    <div class="modal-content-inner">
      <div class="modal-tags">${tagsHtml}</div>
      <h2 class="modal-title">${project.title}</h2>

      <div class="modal-meta-grid">
        <div class="meta-item">
          <h5>Client</h5>
          <p>${project.client}</p>
        </div>
        <div class="meta-item">
          <h5>Timeline</h5>
          <p>${project.date}</p>
        </div>
        <div class="meta-item">
          <h5>Role</h5>
          <p>${project.role}</p>
        </div>
        <div class="meta-item">
          <h5>Primary Focus</h5>
          <p>${project.tags[0]}</p>
        </div>
      </div>

      <div class="modal-body">
        <p>${project.description}</p>
        ${project.body}
      </div>

      <div class="modal-actions">
        ${project.demoUrl ? `
        <a href="${project.demoUrl}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">
          ${project.demoLabel || "Open Live Project"}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>` : ""}
        ${project.githubUrl ? `
        <a href="${project.githubUrl}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          ${project.githubLabel || "Source Repository"}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>` : ""}
      </div>
    </div>
  `;

  modalWrapper.scrollTop = 0;
  setupModalOverlayListeners(modalOverlay, modalWrapper);
}

export function closeCaseStudy() {
  const modalOverlay = document.getElementById("case-study-modal");
  if (!modalOverlay || modalOverlay.classList.contains("is-closing")) return;

  modalOverlay.classList.add("is-closing");

  setTimeout(() => {
    modalOverlay.classList.remove("active", "is-closing");
    document.body.style.overflow = "";
    if (lenis) lenis.start();
    document.body.style.paddingRight = "";
    const header = document.querySelector("header");
    if (header) header.style.paddingRight = "";

    if (modalKeydownHandler) {
      document.removeEventListener("keydown", modalKeydownHandler);
      modalKeydownHandler = null;
    }
    if (modalOverlay._overlayClick) {
      modalOverlay.removeEventListener("click", modalOverlay._overlayClick);
      modalOverlay._overlayClick = null;
    }
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
      previouslyFocusedElement = null;
    }
  }, 180);
}

// --- RENDER STATIC RECOGNITION LEDGER ---
export function renderAchievements() {
  const container = document.getElementById("carousel-track");
  if (!container) return;

  container.innerHTML = "";

  ACHIEVEMENTS_DATA.forEach((a) => {
    const row = document.createElement("article");
    row.className = "recognition-row";
    row.dataset.id = a.id;
    row.innerHTML = `
      <span class="recognition-issuer">${a.issuer}</span>
      <h3 class="recognition-title">${a.title}</h3>
      <p class="recognition-desc">${a.desc}</p>
    `;
    container.appendChild(row);
  });
}

// Kept as a no-op export so any external imports remain valid
export function initializeSpotlightEffects() {}
