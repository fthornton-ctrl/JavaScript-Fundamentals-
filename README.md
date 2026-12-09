# Personal IT Portfolio & Learning Hub

A responsive, accessible 3-page personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

## Project Structure
```text
├── index.html          # Home page with hero, study tip generator, and visitor personalization
├── projects.html       # Projects showcase, methodology toggle, and interactive skills list
├── about.html          # Developer bio and accessible client-side validated contact form
├── css/
│   └── styles.css      # Unified color palette, Google Fonts, and responsive media queries
├── js/
│   └── script.js       # Modular DOM interactions and form validation
└── README.md           # Design principles, accessibility audit log, and deployment notes
```

## Visual Design & Gestalt Principles
* **Typography:** Paired **Space Grotesk** for headings with **Inter** for body copy via Google Fonts to establish clear visual hierarchy and high screen legibility.
* **Color Palette:** Deep slate (`#1a2433`) on clean white (`#ffffff`) and soft cool gray (`#eef3f8`) surfaces, paired with a WCAG AAA-compliant deep teal accent (`#065f69`).
* **Proximity (Gestalt Principle):** Related content items—such as form labels, inputs, and inline error messages—are grouped tightly inside `.form-field` containers with generous vertical margins separating distinct sections so users immediately perceive which label and error belong to each field.
* **Similarity (Gestalt Principle):** Project cards and technical focus cards share identical background tints, border treatments, padding, and heading styles so visitors instantly recognize them as peer items in a structured collection.

## Accessibility & WAVE Audit Fixes
All three pages (`index.html`, `projects.html`, `about.html`) were audited with the WAVE Web Accessibility Evaluation Tool and pass with **0 errors** and **0 contrast errors**:
1. **Primary Button Contrast Fix:** Darkened the primary interactive accent color from `#087e8b` (4.48:1 contrast ratio) to `#065f69` (7.02:1 contrast ratio) against `#ffffff` text so all buttons and active navigation links exceed the WCAG AA 4.5:1 threshold.
2. **Heading Hierarchy & Landmarks:** Structured every page with `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks and enforced a strict `h1` → `h2` → `h3` progression with zero skipped heading levels.
3. **Keyboard Navigation & Focus Visibility:** Added a skip-to-content link (`#main-content`) at the top of each page and high-contrast `:focus-visible` outlines (`#d97706`) on all links, buttons, and form controls.
4. **Form & Dynamic Region ARIA Attributes:** Associated every input with an explicit `<label>`, linked inline validation messages via `aria-describedby` and `aria-invalid`, and used `aria-live="polite"` so screen readers announce dynamic DOM updates automatically.

## Showcase Presentation Outline (2–3 Minutes)
1. **What the site does:** Walk through the 3 pages (`Home`, `Projects`, `About & Contact`), demonstrating responsive resizing from desktop (1200px) to mobile (320px) and live keyboard interaction with the Study Tip button, Expandable Methodology toggle, Skills Tracker, and Contact Form validation.
2. **Technical challenge solved:** Modularizing `script.js` with null-checks (`if (element)`) so a single JavaScript file powers all three HTML pages without throwing null-reference errors on pages that omit specific interactive widgets.
3. **One thing I am proud of:** Achieving zero WAVE errors and 7.02:1+ contrast ratios across every page while keeping all interactive features 100% keyboard-accessible.
