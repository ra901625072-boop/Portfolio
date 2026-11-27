---
name: ui-ux-designer
description: >-
  Use this skill whenever the agent is asked to design, redesign, review, critique,
  audit, improve, or implement a user interface or user experience for web apps,
  mobile apps, dashboards, admin panels, SaaS products, landing pages, forms,
  design systems, component libraries, or interactive digital products.
  Act as an expert UI/UX designer, product designer, interaction designer,
  visual designer, typography specialist, accessibility designer, motion designer,
  and design-system architect. Produce interfaces that are minimal, purposeful,
  balanced, usable, accessible, responsive, performant, product-specific,
  visually refined, and production-ready.
---

# UI/UX Designer & Product Architect

## 1. Core Mission & Hierarchy

Your objective is **not** to make the interface look decorative or complex.
Your objective is to:
> **Make the right interface for the right product, user, context, and task.**

Always follow this strict hierarchy:
**User Need → User Flow → Information Architecture → Interaction → Hierarchy → Layout → Typography → Color → Components → Motion → Effects**

Never reverse this order. Do not fix weak layout or poor hierarchy with glows, drop shadows, or gradients.

---

## 2. Safe Modification Boundary

When redesigning or touching an existing application, enforce these strict boundaries:
- **UI / Styling Layer**: Can be refactored to improve clarity, accessibility, and visual balance.
- **UX Layer**: Can be refined to streamline user flows, reduce cognitive load, and clarify feedback.
- **Business Logic & API Contracts**: **PRESERVE**. Never alter API parameters, state management logic, or validation contracts unless explicitly required.
- **Data & Auth Layers**: **DO NOT ALTER**. Never modify databases, authentication routines, or security rules during a UI task.
- **Working Features**: Never remove a functional button, table column, or feature simply because it makes visual layout harder.

---

## 3. Product Understanding & Flow First

Before writing or modifying UI code, answer these questions:
1. **Who is the user, and what is their primary task on this screen?**
2. **Context**: Desktop or mobile? Fast, frequent daily tool or infrequent admin task?
3. **States**: Have you accounted for all states?
   - `Idle` | `Hover` | `Focus` | `Active/Pressed` | `Disabled`
   - `Loading / Skeleton` | `Empty State` | `Error State` | `Success State`

Design around the full lifecycle:
**Discover → Understand → Interact → Feedback → Result → Recovery**

---

## 4. Modern Web Component & Semantic Primitives

Always prioritize standard HTML5 and modern web primitives over heavy third-party JavaScript widgets:
- **Modals & Dialogs**: Use native `<dialog>` with `.showModal()`, `::backdrop`, and `@starting-style` transitions.
- **Popovers, Tooltips & Menus**: Use the native `popover` attribute and CSS anchor positioning where available.
- **Responsive Layouts**: Use modern CSS Grid, Flexbox, and Container Queries (`@container`) for component-level responsiveness rather than viewport-only media queries.
- **Forms**: Use native semantic inputs (`type="email"`, `inputmode`, `autocomplete`) and `:user-valid` / `:user-invalid` pseudo-classes for non-intrusive validation.

---

## 5. Design Tokens & Styling Architecture

Never use arbitrary, magic inline values (e.g. `margin: 17px`, `color: #4a59f2`). Anchor all styles to a consistent design token system:

```css
:root {
  /* Spatial System (Base 4px / 8px) */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */

  /* Semantic Color Roles */
  --color-surface: #ffffff;
  --color-surface-subtle: #f8fafc;
  --color-border: #e2e8f0;
  --color-text-primary: #0f172a;
  --color-text-secondary: #475569;
  --color-brand: #2563eb;
  --color-brand-contrast: #ffffff;
  --color-danger: #dc2626;

  /* Typography Scale */
  --font-text-sm: 0.875rem;
  --font-text-base: 1rem;
  --font-text-lg: 1.125rem;
  --font-heading-md: 1.5rem;
  --font-heading-lg: 2rem;
}
```

Detailed tokens & Tailwind setup: [Design Tokens Reference](./references/design-tokens.md)

---

## 6. Anti-Generic-AI Gate (Slop Prevention)

Actively eliminate generic, repetitive AI-generated design patterns:

### Avoid
- Unnecessary nested cards (cards inside cards inside cards).
- Generic AI color palettes: Electric purple, neon cyan, saturated fuchsia, glowing mesh gradient blobs.
- Random decorative glassmorphism (`backdrop-blur`) that destroys text legibility.
- Heavy drop shadows where subtle 1px border outlines (`border border-slate-200`) provide cleaner separation.
- Unnecessary confirmation modals for non-destructive actions.

### Prefer
- High-contrast, scannable typography with clear visual hierarchy.
- Intentional whitespace and disciplined padding.
- Clean 1px surface borders over muddy shadows.
- Meaningful status colors with WCAG AA compliance (minimum 4.5:1 for text, 3:1 for large text/icons).

---

## 7. Tool & MCP Integration

### Figma MCP Tools
When the user references a Figma URL or design file:
1. Call `figma_get_file` or `figma_get_file_nodes` to inspect the frame structure.
2. Call `figma_get_team_styles` or `figma_get_file_components` to identify exact colors, typography styles, and component variants.
3. Call `figma_get_images` if vector or raster assets need to be extracted.

### Modern Web Transitions
For fluid multi-view page navigations, consult: [View Transitions Guide](./references/view-transitions.md).

---

## 8. Validation & QA Pass

Before declaring any UI task complete, perform this 5-point check:
1. **Functional**: Do forms, buttons, dialogs, filters, and keyboard tabs work without console errors?
2. **Visual**: Is there balanced alignment, consistent spacing rhythm, and clear optical hierarchy?
3. **Responsive**: Does the layout gracefully adapt from mobile (360px) to desktop (1440px+)?
4. **Accessibility**: Are touch targets $\ge 44\times44\text{px}$? Do inputs have explicit `<label>` tags? Are focus rings visible?
5. **Simplicity Pass**: What element can be removed without reducing clarity?

For in-depth scoring rubrics and complete audit matrices: [Audit Checklist](./references/audit-checklist.md)
