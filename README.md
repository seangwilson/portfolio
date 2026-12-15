# Sean Wilson — Web Development Portfolio

A responsive personal portfolio website built for my Web Development course at Nova Scotia Community College (NSCC). The site showcases my background across software and web development, and multi-camera live broadcast production using semantic HTML5, modern CSS3, and vanilla JavaScript.

## Overview

- **Business inquiries:** [cartridgebros@gmail.com](mailto:cartridgebros@gmail.com)
- **GitHub:** [@seangwilson](https://github.com/seangwilson)

## Key Features

- **Responsive & Accessible Navigation:** Sticky header with a JavaScript-powered mobile menu toggle (`aria-expanded`, `aria-controls`) that collapses automatically when a navigation link is selected.
- **Modern CSS Architecture:** Built with CSS custom properties (`:root`), CSS Grid and Flexbox layouts, fluid `clamp()` typography, and consolidated mobile breakpoints (`<= 768px`).
- **Accessibility & Motion Preferences:** High-contrast dark theme, clear `:focus-visible` outlines, semantic landmarks (`<header>`, `<main>`, `<section>`, `<aside>`, `<footer>`), and `@media (prefers-reduced-motion: reduce)` support.
- **Featured Work & Tech Stack:** Highlights key projects—including the [Piano Students Management System](https://github.com/seangwilson/nscc-dbas1007-final-project), [Brackish Bracing](https://brackishbracing.ca), and live multi-camera OBS Studio productions—alongside a categorized technical skills table.

## Project Structure

```text
├── index.html          # Semantic page markup and section layout
├── style.css           # Theme variables, grid/flex layouts, and responsive rules
├── script.js           # Mobile navigation menu toggle and link handlers
├── README.md           # Project documentation
└── img/
    ├── hero_background.jpg
    ├── class.png
    ├── coding.png
    ├── editing.png
    ├── live.png
    ├── prioritize.png
    └── programming.png
