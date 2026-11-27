# Same-Document View Transitions Guide

The **View Transitions API** enables seamless morphing transitions between states or pages in Single Page Applications (SPAs) and multi-view interfaces without layout jumps.

---

## 1. Core Workflow

Wrap DOM updates in `document.startViewTransition()`:

```javascript
function navigateToDetail(itemId) {
  if (!document.startViewTransition) {
    // Graceful fallback for unsupported browsers
    updateDOM(itemId);
    manageFocus("detail-heading");
    return;
  }

  const transition = document.startViewTransition(() => {
    updateDOM(itemId);
  });

  // Focus management after transition completes
  transition.finished.finally(() => {
    manageFocus("detail-heading");
  });
}
```

---

## 2. Shared Transition Names

Connect elements between views using `view-transition-name`:

```css
/* Ensure unique name per transition pair */
.product-card.selected img {
  view-transition-name: hero-product;
}

.detail-view .hero-image {
  view-transition-name: hero-product;
}
```

> [!IMPORTANT]
> A given `view-transition-name` must exist on **at most one element** in the old state and one element in the new state. If duplicate names are present, the browser cancels the transition and updates immediately.

---

## 3. Mandatory Accessibility Routing

View transitions morph page layouts dynamically but do not manage programmatic focus. If focus remains on an element that is hidden or removed during the transition, screen reader and keyboard users lose their place.

- **Shift Focus Programmatically**: Shift focus to an updated page heading or view container (using `tabindex="-1"`) immediately after DOM updates or when `transition.finished` resolves.
- **Respect Reduced Motion**:
  ```css
  @media (prefers-reduced-motion: reduce) {
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation: none !important;
    }
  }
  ```
