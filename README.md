# Luxury BDSM Hotel

A modern Vue 3 + Vite single-page application for a luxury BDSM-themed hotel with room browsing, detailed room view, and an admin dashboard for managing room prices.

## Features
- Responsive UI with Tailwind CSS and a dark, elegant theme
- Rooms listing with search and filters
- Detailed room page (pricing, features, amenities, reviews, policies)
- Photo-first room images (with graceful fallback to SVG illustrations)
- Cookie consent banner (non-tracking notice; Accept/Decline, persisted in localStorage)
- Admin panel (protected route) to edit room prices
- Admin login + password reset (EmailJS optional)

## Admin Panel
- Route: `/admin/login` → `/admin/dashboard`
- Demo credentials: `admin` / `bdsm2024`
- Auth is simulated with a base64 token stored in `localStorage` (24h expiration)
- You can remove the token by logging out or clearing browser storage

### Password Reset
- Optional via EmailJS (CDN included in `public/index.html`)
- If `.env` variables are not set, request is simulated
- Required `.env` keys:
```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Images
- Real photos are linked using deterministic placeholders from `picsum.photos` via `image` and `galleryImages` in `src/data/rooms.js`
- If an image fails to load, the UI falls back to the SVG `RoomImages` component
- To use your photos: place files under `public/images` and update the paths in `src/data/rooms.js`

## Cookie Banner
- Component: `src/components/CookieBanner.vue`
- Displays a bottom banner notifying that the site does not collect personal data via cookies
- Buttons: Accept / Decline; persisted in `localStorage` as `cookieConsentDecision`
- Shown only on first visit (until a decision is saved)

## Development
```
npm ci
npm run dev
```
Local dev server: `http://localhost:3000/` (Vite may auto-switch ports if occupied)

## Build
```
npm run build
```
Artifacts output to `dist/`

## Deployment
- GitHub Pages: `.github/workflows/deploy.yml` (push to `main`)
- Netlify: `netlify.toml` (build: `npm run build`, publish: `dist/`)
- Vercel: `vercel.json` (static build)
- Traditional hosting: use `dist/` + `.htaccess` (Apache) or `nginx.conf` (Nginx)
- See `DEPLOYMENT_GUIDE.md` and `QUICK_DEPLOY.md` for detailed steps and hosting recommendations

## Tech Stack
- Vue 3, Vue Router, Vite
- Tailwind CSS
- EmailJS (optional, CDN)

## Changelog
See `CHANGELOG.md` for a list of changes. 