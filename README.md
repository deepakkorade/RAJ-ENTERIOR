# RAJ ENTERIOR — False Ceiling & POP Design Website

A modern, responsive React.js + Tailwind CSS website for a residential False Ceiling and Plaster of Paris (POP) Design business covering Living Rooms, Halls, Bedrooms, Kitchens, and Architectural LED Cove Lighting.

## Tech Stack

- **React 19 + Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM** (`react-router-dom`)
- **Lucide React** (`lucide-react`)
- **EmailJS Browser SDK** (`@emailjs/browser`) with optional custom API fallback
- **Typography:** Playfair Display (headings) & Poppins (body)
- **Palette:** Ivory/White (`#FDFBF7`), Warm Beige (`#F5EFE6`), Charcoal (`#1E1E20`), Gold Accent (`#C59B38`)

## Pages Included

- **Home (`/`)**: Hero banner, 5 room category cards, 6 featured designs with lightbox, Why Choose Us, 4-step Process, Testimonials slider, CTA banner.
- **About Us (`/about`)**: Story, mission & vision, animated experience counters, team section, certified materials (Gypsum, POP, PVC, Wood, LED, GI framing).
- **Services (`/services`)**: False ceiling installation, POP design, living room/hall/bedroom/kitchen ceilings, LED cove & profile lighting, ceiling repair & renovation.
- **Our Products / Gallery (`/gallery`)**: Category & style filters (`Modern`, `Classic`, `Minimal`, `Luxury`, `Tray Ceiling`, `Cove Ceiling`), interactive Lightbox modal with keyboard support, and direct `"Get Quote"` pre-fill links.
- **Contact Us (`/contact`)**: Validated contact form, address, working hours, embedded Google Map, click-to-call & WhatsApp buttons.
- **Get a Quote (`/quote`)**: Detailed quote form with room size, live ballpark cost estimator, budget, design & material preferences.
- **Ceiling Design Ideas / Blog (`/blog`)**: Category-filterable articles with full-article reader modal.
- **FAQ (`/faq`)**: Categorized accordion (Cost, Material, Time, Maintenance) + `FAQPage` JSON-LD Schema.
- **Testimonials (`/testimonials`)**: Verified client reviews filterable by room type.
- **Privacy Policy (`/privacy-policy`)** & **Terms & Conditions (`/terms`)**.

## Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/              # Custom interior ceiling photography assets
├── src/
│   ├── components/          # Navbar, Footer, LightboxModal, SeoHead, FloatingActions, etc.
│   ├── data/                # siteConfig.js, designsData.js, servicesData.js, aboutData.js, contentData.js
│   ├── pages/               # All 11 routes + 404 page
│   ├── services/            # emailService.js (EmailJS + REST API + demo fallback)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── netlify.toml
├── vercel.json
└── package.json
```

## Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Connect Contact & Quote Forms to Email

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. **Option A (EmailJS — Recommended for static hosting):**
   - Sign up at [emailjs.com](https://www.emailjs.com/), create an Email Service and Template, then add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to `.env`.
3. **Option B (Custom Backend API):**
   - Set `VITE_CONTACT_API_URL` to your REST endpoint (`POST` JSON payload).

*(Without `.env` keys set, forms run in Demo Mode so you can test validation and UX immediately.)*

## Customize Business Info

Edit [`src/data/siteConfig.js`](src/data/siteConfig.js) to update the brand name, phone number, WhatsApp number, email, studio address, and Google Maps embed URL across the entire site.

## Deploy to Vercel or Netlify

### Deploy on Vercel
1. Push this project to GitHub, GitLab, or Bitbucket (or run `npx vercel`).
2. Import the repository in [vercel.com](https://vercel.com/).
3. Framework preset: **Vite** | Build command: `npm run build` | Output directory: `dist`.
4. Add your `VITE_*` environment variables in Vercel Project Settings → Environment Variables.
5. `vercel.json` is already included so client-side routes refresh cleanly without 404 errors.

### Deploy on Netlify
1. Push this repository to GitHub (or drag-and-drop the `dist/` folder after `npm run build`).
2. In [app.netlify.com](https://app.netlify.com/), `netlify.toml` automatically configures `npm run build`, publish directory `dist`, and SPA routing redirects.
3. Add your `VITE_*` environment variables under Site Configuration → Environment Variables.
