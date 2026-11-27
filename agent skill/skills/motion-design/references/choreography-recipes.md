# UI Motion Choreography & Recipes Reference

High-quality motion design orchestrates multiple interacting elements without visual clutter. Use these proven choreography patterns.

---

## 1. Staggered List Entrance (Cap Rule)

When displaying lists of cards or rows, stagger their entrance to establish reading flow.

### Rules
- **Individual Item Duration**: 180ms – 240ms.
- **Stagger Delay Between Items**: 20ms – 40ms.
- **Maximum Group Cap**: Total animation duration of the entire sequence **must not exceed 300ms**, regardless of list length. For lists longer than 6 items, stagger only the first 5 and animate the rest concurrently.

```css
/* CSS custom property cascade */
.list-item {
  opacity: 0;
  transform: translateY(12px);
  animation: item-enter 220ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
  animation-delay: calc(min(var(--index), 5) * 35ms);
}

@keyframes item-enter {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

---

## 2. Shared-Element Expansion (FLIP Technique)

When expanding a card or thumbnail into a full-screen detail view:
1. **First**: Record initial bounding box (`getBoundingClientRect()`).
2. **Last**: Render the expanded state in DOM and record final bounding box.
3. **Invert**: Apply a `transform: translate(...) scale(...)` so the final element visually occupies the initial bounding box.
4. **Play**: Remove the transform with a transition towards identity (`transform: none`).

*Note*: In modern browsers, use the native **View Transitions API** to let the browser compute FLIP transforms automatically.

---

## 3. High-Quality Skeleton / Shimmer Animation

Avoid harsh, high-contrast flashing in skeleton loaders.

```css
.skeleton {
  background: linear-gradient(
    90deg,
    rgba(226, 232, 240, 0.6) 0%,
    rgba(241, 245, 249, 0.9) 50%,
    rgba(226, 232, 240, 0.6) 100%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite linear;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## 4. Tactile Micro-Interactions (Button Press & Checkbox)

Buttons should respond immediately to user clicks:

```css
.btn-primary {
  transition: transform 100ms ease, box-shadow 100ms ease;
}

.btn-primary:hover {
  transform: translateY(-1px);
}

.btn-primary:active {
  transform: translateY(1px) scale(0.98);
}
```
*Note*: Never add entrance animations or delayed transitions on `:active` press states — touch and click feedback must be immediate ($\le 50\text{ms}$).
