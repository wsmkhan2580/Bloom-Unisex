# Bloom Unisex Parlour

A premium, luxury, fully responsive website for **Bloom Unisex Parlour** — built with React (Vite), Tailwind CSS, and Framer Motion.

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion (animations)
- React Icons & Lucide React (icons)
- React Scroll (smooth in-page navigation)
- Google Fonts — Playfair Display (headings) & Poppins (body)

## Getting Started

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  assets/            Static assets
  components/        Navbar, Hero, About, Services, WhyChooseUs,
                      Gallery, Pricing, Reviews, Booking, Contact,
                      Footer, FloatingButtons
  data/               siteData.js — all editable site content & links
  pages/
    Home.jsx          Assembles all homepage sections
  App.jsx
  main.jsx
  index.css
```

## Customizing Content

Almost everything — phone number, WhatsApp link, address, working hours,
services, pricing, reviews, gallery images — lives in **`src/data/siteData.js`**.
Update that single file to rebrand the site for a different salon.

### Important: Update these before going live

- `SITE.phoneHref` and `SITE.phone` — your real phone number
- `SITE.whatsapp` — your real WhatsApp number (`https://wa.me/<countrycode><number>`)
- `SITE.email` and `SITE.address`
- `SITE.mapsEmbed` — replace with your real Google Maps "Embed a map" iframe `src`
- `SITE.mapsLink` — a normal Google Maps link to your location

## Deployment

This project is ready to deploy on **Vercel** or **Netlify** as a static Vite build.

- **Vercel:** Import the repo → Framework Preset: Vite → Build Command: `npm run build` → Output Directory: `dist`
- **Netlify:** Build Command: `npm run build` → Publish Directory: `dist`

## License

Built for Bloom Unisex Parlour. All content and imagery placeholders should be replaced with real brand assets before production use.
