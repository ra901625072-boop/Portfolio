# UI/UX Quality & Audit Checklist

Use this reference to perform a comprehensive audit before shipping or submitting any user interface design or implementation.

---

## 1. Functional Verification
- [ ] **State Coverage**: Verify default, hover, focus-visible, active/pressed, disabled, loading, empty, and error states for all interactive elements.
- [ ] **Keyboard Navigation**: Can the user navigate every action using `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`?
- [ ] **Focus Management**: Does closing a modal or drawer return focus to the trigger element that opened it?
- [ ] **Form Resilience**: Are error messages positioned adjacent to the relevant inputs? Does submitting invalid data highlight fields with `aria-invalid="true"`?
- [ ] **Data Boundaries**: Test with empty lists, 1 item, and 100+ items to prevent pagination or layout breakage.

---

## 2. Visual & Layout Audit
- [ ] **Grid & Alignment**: Are elements aligned to a shared grid or explicit baseline?
- [ ] **Optical Balance**: Do icons inside buttons visually center based on optical weight, not just mathematical bounding boxes?
- [ ] **Spacing Rhythm**: Are all paddings and margins derived from the 4px/8px spacing scale?
- [ ] **Density Appropriateness**: Is data density matched to user context (compact for analytical dashboards, comfortable for consumer flows)?
- [ ] **Border Consistency**: Are card borders, input borders, and dividers uniform in color and stroke width?

---

## 3. Responsive & Adaptive Audit
- [ ] **Small Screen (360px–420px)**: No horizontal scrolling, no text truncation on critical labels, navigation converts to drawer or bottom bar.
- [ ] **Touch Targets**: All interactive targets are at least $44\times44\text{px}$ on mobile viewports.
- [ ] **Large Screen (1440px+)**: Content width is properly capped (e.g. `max-w-7xl` or `1280px`) with balanced page margins.
- [ ] **Zoom Tolerance**: Does the layout survive 200% browser zoom without overlapping text or hiding critical buttons?

---

## 4. Accessibility (WCAG 2.2 AA)
- [ ] **Color Contrast**:
  - Regular text (<18pt / 24px): Minimum contrast ratio of **4.5:1** against surface background.
  - Large text ($\ge$18pt or bold $\ge$14pt): Minimum contrast ratio of **3.0:1**.
  - UI components and graphical objects: Minimum contrast ratio of **3.0:1**.
- [ ] **Non-Color Indicators**: Are error states, links, and selected items indicated by icons, underlines, or shapes in addition to color alone?
- [ ] **Form Labels**: Every input has an associated `<label for="...">` or `aria-label`.
- [ ] **Motion Sensitivity**: Does the interface respect `@media (prefers-reduced-motion: reduce)`?

---

## 5. Genericness & AI-Slop Scoring Rubric

Evaluate the interface on a 30-point scale:

| Category | Description | Score (0–5) |
| :--- | :--- | :---: |
| **Product-Specific Palette** | Colors directly express product domain rather than default purple/cyan gradient. | /5 |
| **Layout Relevance** | Layout structure is custom-tailored to data type (e.g. financial table vs media feed). | /5 |
| **Typography Specificity** | Font choice and weights reflect brand character, not just system default sans-serif. | /5 |
| **Component Language** | Components have intentional radius, elevation, and border styling tailored to the tool. | /5 |
| **Microcopy & Voice** | System messages are concise, helpful, and brand-appropriate (no robotic AI prose). | /5 |
| **Restraint / Subtraction** | Decorative elements that add no functional or brand value have been ruthlessly removed. | /5 |

### Score Interpretation
- **0 – 14**: *Generic / AI-Template Look.* Must redesign key surfaces and remove decorative noise.
- **15 – 24**: *Acceptable but Conventional.* Refine typography, tighten spacing, and sharpen product identity.
- **25 – 30**: *World-Class Product Design.* Purposeful, distinctive, accessible, and production-ready.
