# Changelog

All notable changes to this project will be documented in this file.

## 2025-08-10

### Added
- Admin Panel:
  - Protected route `/admin/dashboard` with auth guard.
  - `AdminLogin` page with demo credentials (username: `admin`, password: `bdsm2024`).
  - Logout, token storage and expiration (24h) in `localStorage`.
  - Password reset via EmailJS (optional), with graceful fallback simulation if keys are not set.
- Auth utilities (`src/utils/admin.js`):
  - `createAdminToken`, `isAdminAuthenticated`, `getCurrentAdmin`, `removeAdminToken`, `isTokenExpired`.
- Room Detail enhancements:
  - Photo-first main image with graceful fallback to SVG.
  - Thumbnail gallery (SVG variants) and extended room data (reviews, amenities, quick info, policies).
  - Pricing cards (per night / per hour), features, rules, reviews.
- Room Images:
  - Added real image URLs (deterministic placeholders) in `src/data/rooms.js` under `image` and `galleryImages`.
  - UI fallback to `RoomImages` SVGs on load error.
- Cookie Banner (`src/components/CookieBanner.vue`):
  - Bottom, slide-up consent banner (Accept / Decline), persists to `localStorage`.
  - Message that the site does not collect personal data via cookies; link to User Agreement.
  - Shown on first visit only.
- Navigation:
  - Conditional "Admin" link visible only when authenticated.
- Deployment & Ops:
  - `vite.config.js` tuned for production (esbuild minify, base `./`, alias `@`).
  - GitHub Pages workflow (`.github/workflows/deploy.yml`).
  - Netlify config (`netlify.toml`).
  - Vercel config (`vercel.json`).
  - Apache `.htaccess` (SPA routing, compression, caching, headers).
  - `nginx.conf` (SPA routing, gzip, caching, headers).
  - `DEPLOYMENT_GUIDE.md` and `QUICK_DEPLOY.md` with hosting recommendations and full instructions.
  - `public/index.html`: EmailJS CDN included for password reset without bundling SDK.

### Changed
- `src/views/Rooms.vue` and `src/views/RoomDetail.vue` now prioritize real images with graceful fallback to SVG.
- `src/components/Navigation.vue` updated to use `isAdminAuthenticated()`.
- Translated admin-related UI and cookie banner to English.

### Fixed
- Removed duplicate closing `</script>` tag in `AdminLogin.vue` that caused a linter error.
- Adjusted token decoding in `src/utils/admin.js` to use simple base64 payload.

### Notes
- Build warnings about dynamic import of `rooms.js` are expected and not harmful.
- EmailJS usage is optional; if `VITE_EMAILJS_*` are not set, password reset is simulated. 