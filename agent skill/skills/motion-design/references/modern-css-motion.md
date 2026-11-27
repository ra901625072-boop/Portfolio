# Modern CSS Motion & Top-Layer Transitions Reference

Historically, animating elements transitioning into and out of the browser's top layer (such as `<dialog>`, `popover`, or tooltips) was difficult because toggling `display: none` immediately breaks transitions. Modern CSS provides `@starting-style`, `transition-behavior: allow-discrete`, and the `overlay` property to solve this natively.

---

## 1. Top-Layer Entry & Exit Pattern

To smoothly animate elements entering and leaving the top layer:

```css
/* 1. Base (Closed / Exit) State */
dialog,
[popover] {
  opacity: 0;
  transform: scale(0.95) translateY(8px);

  /* MANDATORY: transition display and overlay for top-layer elements */
  transition-property: opacity, transform, display, overlay;
  transition-duration: 250ms;
  transition-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
  /* Allows discrete properties like display and overlay to transition */
  transition-behavior: allow-discrete;
}

/* 2. Open / Active State */
dialog[open],
[popover]:popover-open {
  opacity: 1;
  transform: scale(1) translateY(0);

  /* 3. Starting State for Entrance (Cascades on first render) */
  @starting-style {
    opacity: 0;
    transform: scale(0.95) translateY(8px);
  }
}

/* 4. Backdrop Animation */
dialog::backdrop,
[popover]::backdrop {
  background-color: rgba(15, 23, 42, 0);
  transition:
    display 250ms allow-discrete,
    overlay 250ms allow-discrete,
    background-color 250ms ease-out;
}

dialog[open]::backdrop,
[popover]:popover-open::backdrop {
  background-color: rgba(15, 23, 42, 0.5);

  @starting-style {
    background-color: rgba(15, 23, 42, 0);
  }
}
```

---

## 2. Mandatory Rules & Gotchas

1. **`overlay` Transition**: You **must** include `overlay` in your `transition-property` list. This keeps the element in the browser's top layer until the exit transition completes, preventing instant clipping.
2. **`transition-behavior: allow-discrete`**: Must be specified when animating `display` or `overlay`. If using transition shorthands (`transition: opacity 0.2s, display 0.2s allow-discrete`), place `allow-discrete` explicitly.
3. **`@starting-style` Placement**: Place the `@starting-style` block inside or after the `:popover-open` / `[open]` selector to ensure correct CSS cascade inheritance.
4. **Exit Definition**: Never put exit animations in `@starting-style`. Exit animations are defined on the base (closed) selector (`dialog`, `[popover]`).

---

## 3. Fallbacks & Polyfills

- **Browser Support**: `@starting-style` and `transition-behavior: allow-discrete` are Baseline (supported across Chrome, Edge, Firefox, Safari).
- **Popover Polyfill**: When supporting legacy browsers without native `popover`, feature detect:
  ```javascript
  if (!("popover" in HTMLElement.prototype)) {
    import("@oddbird/popover-polyfill");
  }
  ```
- **Styling Polyfill Caveat**: The polyfill uses the class `.\:popover-open` instead of the pseudo-class. Combine both safely:
  ```css
  [popover]:is(:popover-open, .\:popover-open) {
    display: block;
  }
  ```
