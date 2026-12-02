# Petroplantico — Website (React + Vite + Tailwind CSS)

The full Petroplantico website, built with **React 19**, **Vite 6**, **React Router 7** and **Tailwind CSS v4**, with **GSAP** for scroll animations.

## Pages

| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us — who we are, what we stand for, why Petroplantico, vision & mission, approach |
| `/services` | Services overview |
| `/services/process-design` | Process Design & Engineering |
| `/services/piping-design` | Piping Design & Engineering |
| `/services/3d-plant-design` | 3D Plant Design |
| `/services/distillery-automation` | Distillery Process Automation (pending confirmation) |
| `/industries` | Industries (each industry has an anchor, e.g. `/industries#petrochemical`) |
| `/projects` | Projects — honest "case studies coming" page (no project data supplied) |
| `/contact` | Contact — full enquiry form and contact details |
| `/privacy-policy`, `/terms` | Legal templates (**must be reviewed by legal counsel**) |
| `*` | 404 page |

Each page sets its own `<title>` and meta description, and navigation scrolls to the top (or to the `#anchor`).

## Getting started

```bash
npm install
npm run dev       # local dev server at http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build locally
```

Node 18+ is required (Node 20 LTS recommended).

## Project structure

```
petroplantico-react/
├── index.html                  Meta/SEO tags, fonts, hero image preload, JSON-LD
├── vite.config.js              React + Tailwind (@tailwindcss/vite) plugins
├── vercel.json                 SPA rewrite for Vercel
├── .env                        optional VITE_ENQUIRY_ENDPOINT
├── public/
│   ├── _redirects  .htaccess   SPA fallbacks for Netlify and Apache
│   ├── images/                 Photos (WebP, 2 sizes each) + OG image
│   └── icons/                  Logo variants, favicons
└── src/
    ├── main.jsx                Entry point (BrowserRouter)
    ├── App.jsx                 Layout + routes
    ├── index.css               Tailwind import, @theme tokens, base + component classes
    ├── data/content.js         ALL copy: services (incl. detail pages), industries, about, stages, contact
    ├── hooks/
    │   ├── index.js            useMediaQuery, useScrolled, useInView, usePageMeta, useScrollOnRouteChange
    │   └── useScrollReveal.js  GSAP + ScrollTrigger reveals (re-run per page; off for reduced motion)
    ├── pages/                  HomePage, AboutPage, ServicesPage, ServiceDetailPage, IndustriesPage,
    │                           ProjectsPage, ContactPage, LegalPage, NotFoundPage
    └── components/
        ├── Header.jsx  Footer.jsx  PageHeader.jsx  CtaBand.jsx  EnquiryForm.jsx  ProcessFlow.jsx
        ├── Hero.jsx  About.jsx  Services.jsx  Industries.jsx  Automation.jsx      (home sections)
        ├── Approach.jsx  Advantage.jsx  ProjectsVision.jsx  Contact.jsx           (home sections)
        ├── Icon.jsx            Custom inline SVG icon set
        └── ui.jsx              Eyebrow, SectionHead, ArrowButton/ArrowLink (route or anchor), Img, twoLines
```

**To edit text, start in `src/data/content.js`.** Most content lives there, not in the components.

## Design tokens (Tailwind v4 `@theme` in `src/index.css`)

| Token | Value | Utility examples |
|---|---|---|
| `navy` | `#0C2043` (logo) | `bg-navy`, `text-navy` |
| `brand` | `#00719A` (logo blue) | `bg-brand`, `text-brand`, `border-brand` |
| `accent` / `accent-soft` | `#5FA845` / `#9BD48A` (logo green, dark backgrounds only) | `text-accent-soft`, `border-accent/40` |
| `deep`, `mist`, `ink`, `muted`, `line` | supporting neutrals | `bg-deep`, `bg-mist`, `text-muted`, `border-line` |
| Fonts | Manrope (headings), DM Sans (body) | `font-head`, `font-body` |
| Breakpoint | `xs` = 480px, plus Tailwind's `md`/`lg`/`xl` | `xs:grid-cols-2` |

Custom utilities include `container-x` (1440px max width, responsive side padding), `section-y` (fluid section spacing), `h2-display` and `text-lead`. Reusable component classes are `btn`, `btn-primary`, `btn-ghost`, `btn-outline`, `link-arrow`, and `eyebrow`.

## Behaviour

- **Routing:** React Router. The current page is highlighted in the nav, menus close on navigation, and the window scrolls to the top or to the `#anchor`.
- **Header:** transparent over the hero, then turns white after scrolling. The logo switches between its light and full-colour versions, and the current section is highlighted in the nav.
- **Mega menu (desktop):** opens on click or hover intent. Arrow keys move between items, and Esc closes it and returns focus to the button.
- **Mobile menu:** full-screen panel with a Services submenu. It locks page scroll, keeps keyboard focus inside, and closes on Esc.
- **Services (home):** expanding panels on desktop and an accordion on mobile. Each panel links to its service page.
- **Distillery process flow:** accessible tabs with arrow-key navigation and a progress line.
- **Approach:** the timeline line draws in when scrolled into view.
- **Enquiry form:** validates on the client. Set `VITE_ENQUIRY_ENDPOINT` in `.env` to POST JSON (`name`, `email`, `message`) to your backend, Formspree or CRM. Without it, submitting shows a development notice and sends nothing.
- **Motion:** CSS animations for the hero, GSAP ScrollTrigger for scroll reveals. Everything respects `prefers-reduced-motion`, and content is never hidden if JavaScript animation fails.

## Before launch — action required

1. Confirm or remove the content still pending sign-off:
   - Distillery Process Automation (service 04, section 04, Distillery & Ethanol industry)
   - Pharmaceutical industry
   - the "Our Approach" workflow
   - that the Chemstruct source documents apply to Petroplantico
2. Add contact details (`CONTACT` in `content.js`) and, if available, a LinkedIn link.
3. Replace the 3D Plant Design illustration (`public/images/3d-plant-model-*.webp`) with a real render of one of your own models.
4. Add verified project case studies (Projects is currently a "coming soon" band).
5. Set `VITE_ENQUIRY_ENDPOINT`, and add spam protection and a privacy consent line to the form.
6. Once the domain is known, add `<link rel="canonical">` and make the `og:image` URL absolute in `index.html`.
7. Have the Privacy Policy and Terms templates reviewed and completed by legal counsel (bracketed items need real details).
8. Hosting: this is a single-page app. `public/_redirects` (Netlify), `vercel.json` (Vercel) and `public/.htaccess` (Apache) send every route to `index.html`. On Nginx, use `try_files $uri /index.html;`.

## Images

| File | Used in |
|---|---|
| `hero-refinery-{1200,1920}.webp` | Hero (preloaded LCP image), Piping service, Industries |
| `engineers-on-site-{800,1600}.webp` | About |
| `process-plant-{800,1448}.webp` | Process + Automation services, mega menu, "Why" feature, contact background |
| `3d-plant-model-{800,1600}.webp` | 3D Plant Design (illustration — replace) |

To add or replace an image, export WebP at the same widths. Images use `srcset`, explicit dimensions and lazy loading (except the hero).

## Testing notes

All 14 routes were checked in headless Chrome at 1440, 768 and 375px (home also at 1024 and 320px):

- No horizontal overflow, no console errors and no broken images.
- Exactly one H1 per page, no duplicate IDs, and the correct page title on every route.
- Navigation checked: header links, mega menu to a service page (menu closes), footer link to an industry anchor, browser Back, mobile menu (closes and unlocks scroll), and 404 for unknown routes.

These tests ran on a bundle compiled with esbuild and the Tailwind v4 engine, using a small stand-in for the parts of react-router-dom the app uses, because the build environment couldn't download npm packages. **Run `npm install && npm run build` once on your machine** to confirm the real Vite + React Router build, and check that the GSAP scroll animations play.
