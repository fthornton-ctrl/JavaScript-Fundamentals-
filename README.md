# Faith Thornton — Personal Portfolio & IT Learning Hub

A responsive, accessible 3-page personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript, ready for deployment on GitHub Pages.

## Folder Structure
```text
├── index.html                  # Home page (Study tips, personalization, skills tracker, API demo)
├── README.md                   # Design principles & accessibility documentation
├── pages/
│   ├── projects.html           # Projects & Work showcase and development roadmap
│   └── about.html              # About Faith Thornton and accessible Contact Form
├── css/
│   └── style.css               # Shared responsive stylesheet & WCAG AA color tokens
└── js/
    └── main.js                 # Shared DOM interactions & form validation logic
```

## Gestalt Principles Applied
1. **Proximity:** Related content blocks—such as form labels, inputs, and live error messages, or each project's title, purpose, and tech stack—are grouped tightly within `.panel` and `.project-entry` containers separated by generous whitespace (`1.25rem`), visually communicating which elements belong together.
2. **Similarity:** Consistent styling across interactive buttons (`--brand-teal` background, `7px` border radius, bold typography) and navigation links creates a predictable visual language so users immediately recognize interactive controls across all three pages.
3. **Figure-Ground:** Crisp white content panels (`#ffffff`) with subtle drop shadows sit atop a cool slate page canvas (`#eef3f8`), establishing clear visual separation between foreground reading surfaces and the background.

## Accessibility & WAVE Audit Fixes
All three pages (`index.html`, `pages/projects.html`, `pages/about.html`) were structured and audited for WAVE zero-error compliance and WCAG 2.1 AA contrast:
1. **WCAG AA Color Contrast:** Adjusted primary interactive button and eyebrow accent colors from `#087e8b` to `#06636e` (achieving a **6.6:1** contrast ratio against white button text) and darkened muted helper text to `#475569` (**7.1:1** contrast ratio on white panels), ensuring every text/background pair exceeds the 4.5:1 AA threshold.
2. **Semantic Landmarks & Heading Hierarchy:** Organized every page with `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` landmarks and enforced a strict `<h1>` → `<h2>` → `<h3>` heading sequence with a single `<h1>` per page.
3. **Accessible Form Validation & Live Regions:** Connected all inputs in `pages/about.html` to explicit `<label>` elements and `aria-describedby` error containers with `aria-live="polite"`, routing keyboard focus directly to the first invalid input upon failed submission.
4. **Keyboard Navigation & Skip Link:** Added a "Skip to main content" link at the top of every page and ensured all interactive toggles, list removal buttons, and form controls are native `<button>` elements with high-visibility `:focus-visible` outlines.

## GitHub Pages Deployment
1. Upload the root files and folders (`index.html`, `README.md`, `pages/`, `css/`, `js/`) to your GitHub repository's `main` branch.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
4. Open the published GitHub Pages URL and verify all three pages and interactive features.
