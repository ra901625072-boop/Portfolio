# Design Token System Reference

A structured design token system ensures visual consistency, rapid theme changes, and seamless collaboration between design and code.

---

## 1. Spatial Scale (Base 4px / 8px)

Always use numeric increments of 4px for fine-grained alignment and 8px for component layout:

| Token | Pixels | Rem (16px base) | Primary Usage |
| :--- | :--- | :--- | :--- |
| `--space-0.5` | 2px | 0.125rem | Border widths, subtle offsets, badge padding |
| `--space-1` | 4px | 0.25rem | Icon gaps, tight chip padding |
| `--space-2` | 8px | 0.5rem | Button vertical padding, input padding, list item gap |
| `--space-3` | 12px | 0.75rem | Small card padding, button horizontal padding |
| `--space-4` | 16px | 1.0rem | Standard container padding, form field gap |
| `--space-6` | 24px | 1.5rem | Card padding, section spacing on mobile |
| `--space-8` | 32px | 2.0rem | Section spacing on tablet/desktop |
| `--space-12` | 48px | 3.0rem | Major page section breaks |
| `--space-16` | 64px | 4.0rem | Hero section vertical padding |

---

## 2. Typographic Scale

Use a musical or geometric ratio (Major Third 1.250 or Perfect Fourth 1.333) for clean vertical hierarchy:

```css
:root {
  --font-size-xs: 0.75rem;    /* 12px - Footers, timestamps, badges */
  --font-size-sm: 0.875rem;   /* 14px - Table data, secondary labels, helper text */
  --font-size-base: 1.0rem;   /* 16px - Body text, input values, primary buttons */
  --font-size-md: 1.125rem;   /* 18px - Lead paragraphs, card titles */
  --font-size-lg: 1.25rem;    /* 20px - Subheadings, modal titles */
  --font-size-xl: 1.5rem;     /* 24px - Section headings (H3) */
  --font-size-2xl: 2.0rem;    /* 32px - Page titles (H2) */
  --font-size-3xl: 2.5rem;    /* 40px - Hero headers (H1) */

  --line-height-tight: 1.2;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.625;
}
```

---

## 3. Semantic Color Role Mapping

Do not reference raw hex values in components. Map primitives to semantic functional roles:

```text
[Raw Primitives]          [Semantic Role Tokens]         [Component Tokens]
slate-900 (#0f172a)  -->  --color-text-primary      -->  table-cell-text
slate-500 (#64748b)  -->  --color-text-muted        -->  helper-text
blue-600  (#2563eb)  -->  --color-brand-primary     -->  btn-primary-bg
red-600   (#dc2626)  -->  --color-feedback-danger   -->  alert-danger-icon
```

---

## 4. Production Tailwind Configuration Example

For projects using Tailwind CSS (v3 or v4), define theme extensions referencing these semantic tokens:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "var(--color-surface)",
          subtle: "var(--color-surface-subtle)",
          muted: "var(--color-surface-muted)",
        },
        content: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
          muted: "var(--color-text-muted)",
        },
        brand: {
          DEFAULT: "var(--color-brand)",
          hover: "var(--color-brand-hover)",
          subtle: "var(--color-brand-subtle)",
        },
        border: {
          DEFAULT: "var(--color-border)",
          strong: "var(--color-border-strong)",
        },
      },
      borderRadius: {
        sm: "0.25rem",
        md: "0.375rem",
        lg: "0.5rem",
        xl: "0.75rem",
      },
    },
  },
};
```
