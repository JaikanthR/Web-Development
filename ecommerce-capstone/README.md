# E-Commerce Product Catalog — Capstone Project

## Overview
A production-oriented single page application showcasing a modular front-end architecture built with vanilla ES Modules. It demonstrates client-side routing, centralized state, API integration (Fake Store API), accessibility, and deployment readiness.

## Features
- Client-side routing with dynamic imports (code-splitting)
- Product catalog, product details, categories, favorites, contact, about, and 404
- Centralized state with pub/sub and localStorage persistence for favorites
- API service layer with caching and robust error handling
- Performance: lazy images, async decoding, minimal DOM updates
- Accessibility: semantic HTML, focus management, aria-live helper

## Tech
- Vanilla JavaScript (ES Modules)
- HTML5 + CSS3 (mobile-first responsive CSS)
- Uses Fake Store API (https://fakestoreapi.com)

## Installation
No build step required. To run locally:

1. Serve the folder (recommended: use `npx serve` or `python -m http.server 5173`)

```bash
# using a simple static server
npx serve -s . -l 5173
# or
python -m http.server 5173
```

2. Open `http://localhost:5173` in your browser.

## Deployment
Deploy as a static site to Vercel, Netlify, or Render.

- Vercel: `vercel --prod` in project root.
- Netlify: drag-and-drop the folder in Netlify dashboard or connect the repo.
- Render: Create a new static site, point to repo, and set build command to `none`.

## Project Structure
- `index.html` — App shell
- `css/` — Styles
- `js/` — Modules, router, API, state
- `pages/` — Page modules (lazy loaded)
- `assets/` — Images & icons

## Notes & Future Enhancements
- Add unit tests and E2E tests
- Add pagination/infinite scroll with IntersectionObserver
- Replace Fake Store API with backend for cart and orders

