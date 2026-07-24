# Modern Developer Portfolio — Sai Gangadhar

An ultra-clean, minimalist, high-performance developer portfolio built with modern HTML5, Vanilla CSS, and JavaScript. Designed with a Warm Ivory & Terracotta aesthetic (#F7F5F0), custom radial circular preloader animations, interactive particle canvas background, developer command palette (Cmd+K), Formspree AJAX contact form, and 100% mobile responsiveness.

---

## Features & Architecture

- **Warm Ivory & Terracotta Design System**:
  - Curated color palette: Warm Ivory (#F7F5F0), Charcoal (#18181B), Terracotta (#C25E00), and Soft Muted (#52525B).
  - Sleek glassmorphism pill navigation header with smooth section highlights.

- **Studio Silk Circular SVG Preloader**:
  - Radial SVG loading ring (stroke-dashoffset) that fills in an arc directly surrounding the SG. monogram badge.
  - Live progress counter (0% to 100%) with ambient terracotta aura pulses and smooth blur dissolve transition into hero reveal.

- **Interactive Hero & Decrypt Animations**:
  - Monogram character decrypt reveal effect on landing.
  - Dynamic typewriter subtitle cycling through "I build [web applications | SaaS platforms | AI-powered products | cloud infrastructure | automated CI/CD pipelines]".
  - Interactive HTML5 Canvas background with mouse inertia particles.

- **Developer Command Palette (Cmd+K)**:
  - Accessible via Cmd+K (Mac) / Ctrl+K (Windows) or the navbar button.
  - Keyboard shortcuts (1-6) to quickly jump to Featured Projects, Work Experience, Skills, About, Contact, or GitHub.

- **Restructured Work Track Record**:
  - Highlighted senior engineering roles (Mercor, Bosch, Wipro, AVR Web Consulting) with punchy 1-liner bullet points focusing on Full-Stack, Servers, AWS Cloud, DevOps, and CI/CD pipelines.

- **Functional Formspree Contact Form**:
  - Asynchronous background AJAX POST submission directly to Formspree (xykrbyba).
  - Zero page redirects, zero file origin errors, and instant email delivery to your inbox with a green inline status confirmation.

- **100% Pixel-Perfect Mobile Responsiveness**:
  - Collapsible mobile pill navbar with an animated 3-bar hamburger drawer menu.
  - Fluid typography (clamp()) and single-column responsive grids across all devices.

---

## Repository Directory Structure

```text
PORTIFOLIO/
├── assets/
│   ├── css/
│   │   └── styles.css        # Custom CSS design system, typography, & keyframes
│   ├── js/
│   │   └── script.js         # Vanilla JS logic (Preloader, Typewriter, Particle Canvas, Cmd+K, Formspree)
│   └── images/
│       ├── favicon.png       # Site favicon icon
│       ├── favicon.ico       # Site shortcut icon
│       └── apple-touch-icon.png
├── index.html                # Main semantic HTML5 layout & section structures
├── LICENSE                   # MIT Open-Source License
└── README.md                 # Documentation & setup guide
```

---

## Quick Start & Local Setup

No build tools, npm packages, or bundlers required!

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/im-sg/PORTFOLIO.git
   cd PORTFOLIO
   ```

2. **Run Locally**:
   - Simply double-click `index.html` to open it directly in any browser, or use a local dev server:
   ```bash
   npx serve .
   ```

---

## Customization Guide

### 1. Contact Form Setup
To receive messages in your own email inbox via Formspree:
1. Create a free form at [Formspree.io](https://formspree.io/).
2. In `assets/js/script.js`, replace the Formspree endpoint URL with your own:
   ```javascript
   fetch('https://formspree.io/f/YOUR_FORM_ID', { ... })
   ```

### 2. Social Links & Email
In `index.html`, update the links under the `#contact` section:
```html
<a href="mailto:your.email@example.com" class="contact-btn">...</a>
<a href="https://linkedin.com/in/yourprofile" class="contact-btn">...</a>
<a href="https://github.com/yourusername" class="contact-btn">...</a>
```

---

## License

This project is open-source and available under the [MIT License](LICENSE).
Feel free to fork, customize, and use this portfolio template for your own personal developer website!
