# Nông Sản Tú Đức (`nong-san-xanh-viet`)

A static multi-page e-commerce and agricultural services platform for **Nông Sản Tú Đức**, showcasing clean agricultural produce from **Tây Nguyên (Central Highlands)** and **Nam Bộ (Southern Vietnam)**, traditional herbal products, and sustainable farming consulting services.

---

## Features

- **7 Modular Pages**:
  - **Home** (`index.html`): Hero banner, categories, featured products, regional agriculture, farming story, process, sustainability, customer reviews, and CTA.
  - **Product Catalog** (`products.html`): Search, category/region filtering, and sorting.
  - **Product Detail** (`product-detail.html`): Image gallery, origin & lot-code traceability, quantity selector, add-to-cart, related items, and 18+ notices for herbal alcohol products.
  - **Agricultural Services** (`services.html`): Cultivation consulting, seedling supply, and 3-step service process.
  - **About & Origin** (`about.html`): Brand story, founders, regional identity, and sustainability commitments.
  - **Contact** (`contact.html`): Validated inquiry form, farm/office locations, founders, and FAQ.
  - **Cart & Checkout** (`cart.html`): Full cart management, order summary, shipping details, and Zalo order submission.
- **Bilingual Support (VI / EN)**: Instant Vietnamese/English language switching powered by `assets/js/data/i18n.js`.
- **Light & Dark Mode**: Persisted in `localStorage` with flash-free theme initialization before page render.
- **Premium Glassmorphism & Modern Nature UI**: 4-tier glass surface system, responsive layout (`320px`–`1920px+`), WCAG 2.2 AA accessibility targets, and `prefers-reduced-motion` support (see [design/design.md](design/design.md)).
- **Interactive Overlays**: Slide-over cart drawer, order preview modal, consultation booking modal, account modal, toast notifications, and floating quick-contact actions.
- **Zero-Build Modular Architecture**: Pure HTML, CSS, and vanilla JavaScript orchestrated by a single manifest loader (`assets/js/core/loader.js`) — no bundler or build step required.

---

## Tech Stack

- **Markup & Scripting**: HTML5, Vanilla JavaScript (modular IIFE / `window.NSTD_*` architecture)
- **Styling**: [Tailwind CSS (CDN)](https://tailwindcss.com/) + custom design tokens (`assets/css/tokens.css`, `assets/css/glass.css`, `assets/css/main.css`)
- **Typography**: Google Fonts — `Crimson Pro`, `Commissioner`, `Spline Sans Mono`
- **Routing / Hosting**: Static hosting with clean URL rewrites via `_redirects` (compatible with Netlify and Cloudflare Pages)

---

## Project Structure

```text
nong-san-xanh-viet/
├── index.html                  # Homepage
├── products.html               # Product catalog
├── product-detail.html         # Product detail page
├── services.html                # Agricultural services
├── about.html           # About & agricultural origins
├── contact.html                # Contact & FAQ
├── cart.html               # Cart & checkout
├── _redirects                  # Clean URL rewrites for static hosts
├── design/
│   └── design.md               # Complete design system specification
└── assets/
    ├── css/
    │   ├── tokens.css          # Color, typography, and spacing CSS variables
    │   ├── glass.css           # 4-tier light/dark glassmorphism utilities
    │   └── main.css            # Base styles and layout rules
    ├── images/                 # Banners, products, services, and founder photos
    └── js/
        ├── config/             # Tailwind runtime configuration
        ├── core/               # Script loader, app bootstrap, motion, SEO, storage, utils
        ├── data/               # Site config, catalog, i18n (VI/EN), founders, reviews, backgrounds
        ├── components/         # Shared icons, layout (header/footer/nav), cards, overlays
        ├── sections/           # Page-specific section renderers
        └── pages/              # Page controllers for all 7 pages
```

---

## Getting Started

Because this project has no build step or dependencies to install, you can run it locally with any static file server.

### Option 1: Using Python
```bash
python -m http.server 8000
```

### Option 2: Using Node.js (`npx serve`)
```bash
npx serve .
```

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** using the Live Server extension.

Then open `http://localhost:8000` (or the port shown by your server) in your browser.

> **Note:** Opening HTML files directly via `file://` may restrict certain browser features; serving over `http://localhost` is recommended.

---

## Clean URL Routes

The `_redirects` file maps Vietnamese-friendly URLs to the static HTML files when deployed on Netlify or Cloudflare Pages:

| Route | Target |
| :--- | :--- |
| `/san-pham` | `/products.html` |
| `/san-pham/:slug` | `/product-detail.html?id=:slug` |
| `/dich-vu` | `/services.html` |
| `/ve-chung-toi` | `/about.html` |
| `/nguon-goc-nong-san` | `/about.html` |
| `/lien-he` | `/contact.html` |
| `/gio-hang` | `/cart.html` |
| `/thanh-toan` | `/cart.html` |

---

## Customization

- **Site Contact Info**: Update hotline, email, and Zalo link in `assets/js/data/site.js`.
- **Products & Services**: Add or edit items in `assets/js/data/catalog.js`.
- **Translations (VI / EN)**: Edit copy in `assets/js/data/i18n.js`.
- **Design System**: Refer to `design/design.md` for color tokens, typography scale, glassmorphism tiers, and accessibility guidelines.
