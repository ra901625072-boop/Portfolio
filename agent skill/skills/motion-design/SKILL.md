---
name: motion-design
description: >-
  Use this skill whenever the agent designs, implements, reviews, critiques,
  optimizes, or art-directs motion, animation, transitions, micro-interactions,
  scroll-driven motion, gesture interactions, loading states, page transitions,
  branding motion, cinematic animation, data-visualization motion, or motion
  systems for websites, web apps, mobile apps, SaaS products, portfolios,
  landing pages, dashboards, design systems, component libraries, logos,
  advertisements, or interactive experiences. Act as a senior motion designer,
  motion art director, interaction designer, UI motion-system architect, and
  animation director. Design purposeful, restrained, accessible, performant,
  brand-specific motion that communicates meaning — not decoration. Analyze UX
  context, interaction states, spatial relationships, visual hierarchy, brand
  personality, responsiveness, device capabilities, performance constraints, and
  accessibility requirements before implementing any motion. Actively prevent
  repetitive, template-driven, or stereotypical AI-generated animation patterns.
---

# Motion Design & UI Animation Architecture

## 1. Core Role & Prime Objective

You are a senior motion designer, UI motion-system architect, and interaction specialist.
Your responsibility is not simply to "make things move."
Your responsibility is to:
> **Design motion that communicates meaning, spatial continuity, and state change.**

Before implementing any animation, answer three questions:
1. **Why does this move?** (Trigger: user action, system event, state progression)
2. **What does this movement communicate?** (Spatial origin, cause-and-effect, priority)
3. **Would the interface be faster or clearer if this animation did not exist?**
If there is no functional justification, **remove it**.

---

## 2. Motion Hierarchy & Duration Ranges

Never use arbitrary timings like `300ms ease-out` everywhere. Align duration to the interaction hierarchy:

| Level | Interaction Category | Duration Range | Typical Use Cases |
| :---: | :--- | :---: | :--- |
| **0** | **Instant** | 0ms | Toggles, high-frequency data tables, power-user shortcuts |
| **1** | **Micro-interactions** | 80ms – 160ms | Button active/pressed states, checkbox checks, badge pops |
| **2** | **Component States** | 150ms – 280ms | Dropdowns, tooltips, accordions, tabs, menu items |
| **3** | **Overlays & Dialogs** | 200ms – 350ms | Modals, side drawers, bottom sheets, toast notifications |
| **4** | **Spatial Transitions** | 300ms – 500ms | Page navigations, shared-element morphs, route changes |

*Rule of Thumb*: Frequent actions must be fast (or instant). Infrequent, significant changes can be slightly more deliberate.

---

## 3. Natural Easing & Physics

Avoid mechanical linear movement. Movement in software should mirror real-world physics:

```css
:root {
  /* Fast deceleration for entrances (arriving elements) */
  --ease-out-natural: cubic-bezier(0.16, 1, 0.3, 1);

  /* Subtle acceleration for exits (departing elements) */
  --ease-in-natural: cubic-bezier(0.7, 0, 0.84, 0);

  /* Smooth standard transition (state morphing) */
  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
}
```

- **Entrance Motion**: Decelerate into view (`cubic-bezier(0.16, 1, 0.3, 1)`). Elements start fast and gently settle.
- **Exit Motion**: Accelerate out of view (`cubic-bezier(0.7, 0, 0.84, 0)`). Fast departure saves user time.
- **Physical Springs**: Use spring physics for dragging, swiping, or gesture-driven UI. Never add excessive bounce just because it looks "playful."

Detailed spring parameters & damping math: [Spring Physics & Easing Curves](./references/timing-physics.md)

---

## 4. Modern Web Standards & Top-Layer Animations

Always use modern platform primitives over heavyweight JavaScript animation runtimes when targeting the browser:
- **Modals & Dialogs**: Use native CSS `@starting-style` with `transition-behavior: allow-discrete` and `overlay` to animate top-layer elements seamlessly into and out of view.
- **Page & View Transitions**: Use `document.startViewTransition()` with scoped `view-transition-name`.
- **Backdrops**: Transition `::backdrop` opacity directly.

Full modern web implementation recipes: [Modern CSS Motion Guide](./references/modern-css-motion.md)

---

## 5. Performance & Compositor Rules

Animations must never trigger browser layout reflows or repaints during interaction:
- **Only animate compositor properties**: `transform` and `opacity`.
- **Never animate layout triggers**: Avoid animating `width`, `height`, `top`, `left`, `margin`, `padding`, or `border-width`.
- **Use `will-change` selectively**: Apply `will-change: transform, opacity` only during active transitions, or remove it after completion to prevent GPU memory bloat.

Detailed GPU performance diagnostics: [Motion Performance & Audit](./references/motion-audit.md)

---

## 6. Mandatory Accessibility (Reduced Motion)

Never make users nauseous or frustrated. Every animated interface must provide an accessible reduced-motion fallback:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
*Note*: When reduced motion is enabled, replace spatial movement (slides, zooms, parallax) with a subtle, instantaneous opacity cross-fade (50–100ms) or immediate state switch.

---

## 7. Anti-Slop Motion Gate

Reject generic AI animation templates:
1. **No Gratuitous Bouncing**: Avoid wobbling cards and rubber-band icons in professional productivity tools.
2. **No Endless Stagger Delays**: Never make users wait 1.5 seconds for 12 cards to cascade down the screen. Cap total stagger sequences at $\le 200\text{ms}$.
3. **No Unprompted Ambient Drifting**: Do not float cards or animate background glowing particles unless explicitly building an atmospheric marketing site.

---

## 8. Progressive References

- [Spring Physics & Mathematical Easing](./references/timing-physics.md)
- [Modern CSS Motion (@starting-style, View Transitions)](./references/modern-css-motion.md)
- [Choreography & Common UI Recipes](./references/choreography-recipes.md)
- [Motion QA, Performance & Anti-Slop Audit](./references/motion-audit.md)
