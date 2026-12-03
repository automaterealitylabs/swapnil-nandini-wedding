# Security Audit & Hardening Report — The Royal Gateway

**Project:** The Royal Gateway — Swapnil & Nandini Wedding Invitation  
**Stack:** React 19, Vite 8, Tailwind CSS v4, Framer Motion 14, Vercel Hosting  
**Git Checkpoint:** `security-checkpoint-pre-hardening` (commit `6fb49ad`)  
**Audit Date:** 2026-12-04  

---

## 1. Architecture & Attack Surface Summary

This application is a **static client-side React SPA** hosted on **Vercel** (`swapnil-nandini-wedding.automaterealitylabs.in`) with no backend server, database, or authentication system.  
External integrations are limited to:
1. **Google Fonts** (`https://fonts.googleapis.com`, `https://fonts.gstatic.com`)
2. **Google Maps Embed & Directions** (`https://maps.google.com`, `https://www.google.com`)
3. **Creator Link** (`https://www.automaterealitylabs.in/`)
4. **Client-side `localStorage`** (`src/services/rsvpService.js`)

---

## 2. Vulnerabilities & Hardening Gaps Discovered

| # | Severity | Finding | Location |
|---|---|---|---|
| 1 | **High** | Missing HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`, `CORP`) | Missing `vercel.json` |
| 2 | **Medium** | Inline `onload="this.media='all'"` event handler on Google Fonts `<link>`, which would require `'unsafe-inline'` in `script-src` CSP | `index.html:34` |
| 3 | **Medium** | Third-party Google Maps `<iframe>` lacked a `sandbox` attribute to restrict top-level navigation, form submission, and unnecessary capabilities | `src/sections/VenueSection.jsx` |
| 4 | **Low** | `localStorage` parser (`getStoredResponses`) lacked size limits, string length bounds, control-character sanitization, array-item caps, and strict ISO date validation | `src/services/rsvpService.js` |
| 5 | **Low** | Production source-map generation was not explicitly disabled (`build.sourcemap: false`), and `.env*` ignore rules were missing from `.gitignore` | `vite.config.js`, `.gitignore` |
| 6 | **Info** | Root-relative `/favicon.svg` href in `index.html` could fail under subpath deployments | `index.html:11` |

### Checks Passed with Zero Findings
- **Secrets / Credentials Scan:** No API keys, tokens, passwords, or `.env` files found in the codebase.
- **XSS / Unsafe DOM Scan:** Zero occurrences of `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, `eval()`, `new Function()`, or `javascript:` URLs. All external `target="_blank"` links use `rel="noopener noreferrer"`.
- **NPM Dependency Audit (`npm audit`):** `0` vulnerabilities across 105 dependencies (`8` prod, `98` dev, `66` optional).

---

## 3. Fixes Implemented

1. **Strict Vercel Security Headers, Enforced CSP & Cache Controls ([vercel.json](vercel.json))**
   - Enforced `Content-Security-Policy`:
     - `default-src 'self'`
     - `script-src 'self'` *(no `'unsafe-inline'`, no `'unsafe-eval'`)*
     - `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com` *(inline styles required by Framer Motion runtime transforms)*
     - `font-src 'self' https://fonts.gstatic.com`
     - `img-src 'self' data: blob:`
     - `media-src 'self'`
     - `connect-src 'self'`
     - `frame-src https://maps.google.com https://www.google.com`
     - `frame-ancestors 'none'`
     - `base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests`
   - Added `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`
   - Added `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()`, `Cross-Origin-Opener-Policy: same-origin`, `Cross-Origin-Resource-Policy: same-origin`, `X-DNS-Prefetch-Control: off`.
   - Configured immutable caching for `/assets/*`, 24h + stale-while-revalidate caching for `/images/*` and `/audio/*`, and `no-cache, must-revalidate` for `/index.html`.

2. **Removed Inline `onload` Handler for Strict `script-src 'self'` ([index.html](index.html), [src/main.jsx](src/main.jsx))**
   - Removed `onload="this.media='all'"` from `index.html` and added `id="google-fonts-css"` + `crossorigin="anonymous"`.
   - Activated the non-blocking stylesheet cleanly from `src/main.jsx`.
   - Updated `/favicon.svg` to relative `favicon.svg`.

3. **Sandboxed Third-Party Map Embed ([src/sections/VenueSection.jsx](src/sections/VenueSection.jsx))**
   - Added `sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"` to the Google Maps `<iframe>`.

4. **Hardened Client-Side Storage Validation ([src/services/rsvpService.js](src/services/rsvpService.js))**
   - Added `stripControlChars()` and `sanitizeText()` with strict length caps (`MAX_NAME_LENGTH = 100`, `MAX_BLESSING_LENGTH = 500`, `MAX_STORED_ITEMS = 50`, raw payload cap `100,000` chars).
   - Validated ISO timestamps and rejected non-plain objects / oversized arrays.

5. **Disabled Production Source Maps & Hardened `.gitignore` ([vite.config.js](vite.config.js), [.gitignore](.gitignore))**
   - Set `build.sourcemap: false` in `vite.config.js`.
   - Added `.env*` (preserving `!.env.example`) to `.gitignore`.

---

## 4. Files Modified / Added

- `vercel.json` *(created)*
- `SECURITY_AUDIT.md` *(created)*
- `index.html` *(modified)*
- `src/main.jsx` *(modified)*
- `src/sections/VenueSection.jsx` *(modified)*
- `src/services/rsvpService.js` *(modified)*
- `vite.config.js` *(modified)*
- `.gitignore` *(modified)*

---

## 5. Verification & Security Test Results

| Check | Result |
|---|---|
| `npm run lint` (`oxlint`) | **Passed** — 0 warnings, 0 errors across 46 files |
| `npm run build` (`vite build`) | **Passed** — built cleanly in 455ms |
| Source map check (`dist/**/*.map`) | **Passed** — 0 `.map` files generated |
| `npm audit` | **Passed** — 0 vulnerabilities |
| `vercel.json` syntax check (`ConvertFrom-Json`) | **Passed** — valid JSON |
| Live Chrome DevTools browser verification | **Not run** — Chrome remote debugging (`DevToolsActivePort`) was unavailable |

---

## 6. Remaining Risks & Mitigations

- **Framer Motion Inline Styles:** `style-src` includes `'unsafe-inline'` because Framer Motion mutates inline `style` attributes during animations. This is low risk because `script-src` is strictly `'self'` with zero inline scripts or `eval`.
- **Large Audio Asset in Git:** `public/audio/...mp3` is ~59.3 MB. While not a security vulnerability, it increases clone/deploy size; consider hosting large media via Git LFS or CDN if needed.
- **Third-Party Embed Trust:** Google Maps iframe is sandboxed and restricted to `https://maps.google.com` / `https://www.google.com`, but remains governed by Google's availability and privacy policy.

---

## 7. Manual Vercel Configuration Still Required

Before or after approving deployment of these changes, configure the following in the **Vercel Dashboard**:

1. **Vercel Firewall / WAF & DDoS Protection** *(Project → Firewall)*:
   - Enable **Attack Challenge Mode** if experiencing bot/traffic spikes.
   - Keep Vercel's built-in **DDoS Mitigation** enabled (active by default).
   - Add a **Rate Limiting Rule** on `/*` (e.g., 100–200 requests / 10 seconds per IP) if you want extra anti-scraping protection.
2. **Protect Preview Deployments** *(Project → Settings → Deployment Protection)*:
   - Enable **Vercel Authentication** (or **Password Protection**) for **Preview Deployments** so unapproved/staging links are not publicly accessible.
   - Keep **Production** publicly accessible for wedding guests.
3. **Verify Production Headers After Deploying**:
   - Once you approve and push these changes, verify live headers using `curl -I https://swapnil-nandini-wedding.automaterealitylabs.in` or https://securityheaders.com.
