# Brand Identity & Production Specifications

Professional graphic design requires strict adherence to brand geometry, clearspace, and technical export standards across print and digital media.

---

## 1. Logo Construction & Clearspace

- **Clearspace Rule**: Define an immutable exclusion zone around logos based on a proportional unit (e.g. height of the logo mark $X$, or letterform height). No typography, borders, or graphics may enter this boundary.
- **Minimum Size Constraints**:
  - Digital: Minimum height of $24\text{px}$ (or $16\text{px}$ for dedicated favicon simplified mark).
  - Print: Minimum height of $10\text{mm}$ (or $0.4\text{in}$).
- **Monochrome & High-Contrast Variants**: Always design primary full-color, solid black, and reversed (white) variants. A logo that fails on a fax or single-color embroidery is an incomplete mark.

---

## 2. Digital vs Print Production Specifications

| Specification | Digital Display (Web / App / Social) | Commercial Print (Offset / Digital) |
| :--- | :--- | :--- |
| **Color Space** | sRGB / Display P3 | CMYK / Pantone (PMS) Spot |
| **Resolution** | 72–144 DPI (Vector preferred) | 300 DPI at 100% scale |
| **Bleed** | Not applicable | Minimum 3mm (0.125 in) on all trim edges |
| **Safety Margin** | Minimum 16px from viewport edges | Minimum 5mm inside cut line |
| **File Formats** | SVG (vectors), WebP / AVIF (photos), PNG (transparency) | Print-ready PDF/X-1a, EPS, AI |

---

## 3. Vector Optimization Guidelines

When exporting or generating vector assets:
- **Convert Fonts to Outlines**: Ensure fonts are converted to curves/paths before sending to third-party printers to eliminate missing font dependencies.
- **Merge Overlapping Shapes**: Use boolean union (`path merge`) to eliminate redundant intersecting nodes and internal strokes.
- **Decimal Precision**: For web SVGs, limit coordinate precision to 1 or 2 decimal places (`transform="matrix(1 0 0 1 ...)"` rounding) to minimize file payload.
