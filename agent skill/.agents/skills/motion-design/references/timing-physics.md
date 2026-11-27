# Spring Physics & Mathematical Easing Reference

Movement in natural physics involves mass, velocity, acceleration, and resistance. This reference provides mathematical models and configuration values for natural digital motion.

---

## 1. Easing Curves & Cubic Beziers

### Natural Deceleration (Entrances / Arriving Objects)
Use when elements enter from offscreen or expand into view.
- **Fast Decel (Snappy)**: `cubic-bezier(0.16, 1, 0.3, 1)` (Expo Out equivalent)
- **Smooth Decel (Subtle)**: `cubic-bezier(0, 0, 0.2, 1)` (Material Decelerate)
- **Gentle Settle**: `cubic-bezier(0.25, 1, 0.5, 1)` (Quart Out)

### Natural Acceleration (Exits / Departing Objects)
Use when elements leave the screen or collapse.
- **Fast Accel**: `cubic-bezier(0.7, 0, 0.84, 0)` (Expo In equivalent)
- **Standard Accel**: `cubic-bezier(0.4, 0, 1, 1)` (Material Accelerate)

### Symmetric State Morphing
Use for color fades, crossfades, or dimension adjustments where start and end have equal significance:
- **Standard Ease**: `cubic-bezier(0.4, 0, 0.2, 1)` (Standard Curve)

---

## 2. Spring Physics Parameter Matrix

Springs are defined by three physical attributes:
1. **Mass ($m$)**: Weight of the object. Higher mass creates sluggish, deliberate motion.
2. **Stiffness ($k$)**: Tension of the spring. Higher stiffness produces faster, snappier movement.
3. **Damping ($\zeta$)**: Resistance or friction.
   - $\zeta < 1$: Underdamped (oscillates / bounces).
   - $\zeta = 1$: **Critically Damped** (fastest possible return to rest *without* any bounce).
   - $\zeta > 1$: Overdamped (sluggish, no overshoot).

### Recommended Spring Presets (e.g. Framer Motion, React Spring)

| Preset Name | Stiffness ($k$) | Damping ($c$) | Mass ($m$) | Damping Ratio ($\zeta$) | Best Used For |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Snappy / Tight** | 300 – 400 | 28 – 35 | 1.0 | $\approx 1.0$ (Critically damped) | Modals, menus, dropdowns, tabs |
| **Gentle / Smooth** | 180 – 220 | 22 – 26 | 1.0 | $\approx 1.0$ | Card expansions, bottom sheets |
| **Tactile Press** | 500 – 600 | 35 – 40 | 0.8 | $\approx 0.95$ | Button clicks, thumb toggles |
| **Playful Accent** | 250 | 18 | 1.0 | $\approx 0.75$ (Slight bounce) | Success celebrations, badge counters |

---

## 3. CSS `linear()` Spring Emulation

Modern CSS supports `linear()` keyframe curves to simulate true physics springs without loading JavaScript physics engines:

```css
/* Critically damped spring simulation in pure CSS */
--spring-critically-damped: linear(
  0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%,
  0.938 16.7%, 1.017 20.3%, 1.037 23.4%, 1.026 27.6%,
  1.002 33.3%, 0.995 38.5%, 1
);
```
