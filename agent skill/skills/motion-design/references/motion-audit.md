# Motion QA, Performance & Anti-Slop Audit Reference

Use this checklist to audit animation performance, accessibility, and aesthetic restraint before production deployment.

---

## 1. 60 FPS Compositor Audit

Browser rendering pipelines follow three stages: **Layout $\rightarrow$ Paint $\rightarrow$ Composite**.
Animations running on the Compositor thread bypass Layout and Paint entirely, avoiding CPU jank.

### Allowed Compositor Properties (Green Light)
- `transform: translate3d(...)` / `translate()`, `scale()`, `rotate()`
- `opacity`
- `filter` (with caution on low-end mobile devices)

### Prohibited Animation Properties (Red Light - Forces CPU Reflow)
- `top`, `left`, `right`, `bottom`
- `width`, `height`, `max-width`, `max-height`
- `margin`, `padding`
- `border-width`, `border-radius`
- `box-shadow`

> [!WARNING]
> Animating `height: 0` to `height: auto` using CSS transitions forces full page layout recalculation on every frame. Use modern grid animation (`grid-template-rows: 0fr` to `1fr`) or transforms with clipping masks instead.

---

## 2. Attention Budget & Motion Economy

User attention is a scarce cognitive resource. Audit your screen against the **Attention Budget Rule**:

1. **At most ONE primary focal animation at any single moment**: If a modal is opening, do not also animate secondary sidebar charts or floating ambient icons.
2. **Infinite Looping Motion Prohibited**: Banners, cards, and buttons must NEVER loop infinitely. The only acceptable infinite animations are indeterminate progress spinners, subtle audio equalizers, and loading shimmers.
3. **Interruptibility**: If a user clicks to close a dialog while it is animating open, the animation must immediately reverse or snap to the closed state. Never trap user input inside unskippable transition locks.

---

## 3. Anti-AI-Slop Motion Diagnostic

Ask these 4 diagnostic questions:

| Question | AI Slop Trap | Professional Standard |
| :--- | :--- | :--- |
| **Why did the card move?** | "To make the hero section look dynamic." | It moved to indicate a direct user drag or filter state change. |
| **How does it bounce?** | Heavy rubber-band overshoot with wobble. | Critically damped settling ($\zeta \approx 1.0$), stopping with zero overshoot. |
| **How long does it take?** | 800ms fade-and-slide down the entire screen. | 200ms crisp deceleration into place. |
| **What happens on reduced-motion?** | Ignored completely. | Smooth, instant cross-fade or instantaneous switch. |
