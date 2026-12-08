# Zero21 — React / TypeScript / Vite website

A responsive, single-page consultancy website based on the revised Zero21 visual direction and the professional experience supplied in James Ashton's CV.

## Getting started

Requirements: Node.js 20.19+ (or 22.12+) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

For a deployable static build:

```bash
npm run build
npm run preview
```

Upload the `dist/` folder to Netlify, Vercel, Cloudflare Pages or any static host. Set build command to `npm run build` and publish directory to `dist`.

## Website sections

- **Home** — hero and consulting proposition
- **Expertise** — architecture, full stack engineering, AI, technical leadership; expandable details
- **Selected Work** — four cards with accessible detailed case-study dialogs
- **Platform** — the CHAD framework's architecture diagram, headline figures and featured articles from the [platform documentation](https://platform-docs.zero21.cloud/)
- **Experience** — cross-sector credentials
- **Approach** — engagement process and models
- **About** — short context about James Ashton, not a separate founder/company pitch
- **Contact** — LinkedIn call to action (no email address is published)

The main navigation links to sections on the same page. This keeps the first version compact and easy to update.

## Content / configuration

- Change case studies, tags and engagement attribution in `src/data/content.ts`.
- Change platform documentation links and the Platform section's figures in `src/data/platformDocs.ts`. To link a new article, add one entry to `docLinks` with its path on the docs site: `featured: true` adds a card to the Platform section, and `expertise` lists it under the matching Expertise cards' "See it in practice" links. Then run `npm run check:docs`, which fails if any docs link does not answer 200; `npm run deploy:cloudflare` runs it first.
- Change expertise descriptions, service approach and navigation in `src/App.tsx`.
- Change brand colours, typography and layout in `src/styles.css`.
- Change SEO title, description and social metadata in `index.html`.
- Replace `/public/images/` illustrations with approved project screenshots later, if desired.
- The LinkedIn contact URL is configured in `src/data/content.ts`. The site deliberately does not publish an email address.
- The personal website **jamesashton.com** is intentionally not linked, since it is still being designed.

### Contact behaviour

There is no backend, and the site never includes an email address in its HTML or JavaScript. Visitors are sent to LinkedIn to start a conversation. If a contact form is wanted later, use a form service or backend that keeps the recipient address server-side.

### Accuracy and illustrative imagery

The 2026 broadcasting case study is attributed to a Zero21 client engagement. Relative North, In the Loop and the CHAD framework are Zero21's own platform and products. Relative North is the flagship and is live at [relativenorth.zero21.cloud](https://relativenorth.zero21.cloud), linked from its dialog through the project's `liveUrl`; In the Loop is described as feature-complete, not as in production. The immersive-platform example is explicitly marked as **prior leadership**, not work performed by Zero21 on behalf of that organisation.

Photography and illustrations are **illustrative**, not screenshots from private client systems. The hero is an AI-generated conceptual image, and the immersive-platform image is a bespoke SVG illustration. The three architecture diagrams (`platform-architecture.webp`, `relativenorth-architecture.webp`, `in-the-loop-architecture.webp`) are real: they are dark-theme exports of the `hero`, `containers_relativenorth` and `containers_hitl` views from the platform-docs LikeC4 model (`likec4 export png --dark`), converted with `cwebp`. The two container views are cropped to the application's own containers. Each project sets `illustrativeImage` to control the dialog's "illustrative" note.

## Accessibility and responsive design

- Semantic sections, labelled navigation, focus styles, skip link and form labels
- Keyboard dismissible case-study dialogs
- Tablet and mobile layouts, mobile navigation, and reduced-motion support
- No client secrets, API keys, analytics scripts, or cookie tracking

## Notes

This package is an implementation source project, not a deployed website. Install dependencies and run the Vite build in a network-enabled environment. If you later want dedicated multi-page routes, React Router can be added without redesigning the core components.
