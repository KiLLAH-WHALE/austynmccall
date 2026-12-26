# Austyn McCall Website - Static Site

A clean, accessible, and performant static website rebuilt from the original Squarespace site at https://www.austynmccall.com/

## 📁 Project Structure

```
austynmccall-site/
├── index.html          # Home page
├── zines.html          # Zines/Shop page
├── film.html           # Film photography gallery
├── meet-aus.html       # About/Contact page
├── booking.html        # Booking page (conversational multi-step form)
├── .nojekyll           # Disable Jekyll processing on GitHub Pages
├── netlify.toml        # Netlify deployment config
├── dev-server.py       # Local dev server (Netlify-style pretty URLs)
├── css/
│   └── styles.css      # All styles (CSS custom properties, responsive)
├── js/
│   ├── main.js         # Core functionality (nav, marquee, animations)
│   ├── film-gallery.js # Film page gallery loader
│   └── booking.js      # Booking page multi-step form
├── images/
│   ├── hero-bg.jpg     # Hero background texture (504x378)
│   ├── hero-fg.jpg     # Hero foreground artwork (1366x910)
│   ├── profile.jpg     # Profile photo for Meet Aus page
│   ├── zine-1.jpg...zine-13.jpg  # Zine product thumbnails
│   ├── social-sprite.svg         # Combined social icons (Instagram, Email)
│   ├── instagram-icon.svg        # Individual Instagram icon
│   ├── email-icon.svg            # Individual Email icon
│   └── favicon.ico               # Site favicon
└── fonts/
    ├── poppins-latin-400.woff2        # Poppins 400/500/700 - display face
    ├── poppins-latin-500.woff2        # (marquee, booking questions)
    ├── poppins-latin-700.woff2
    ├── space-grotesk-latin-400.woff2  # Space Grotesk 400/500 - UI voice
    ├── space-grotesk-latin-500.woff2  # (wordmark, corner nav, body)
    └── OFL-*.txt                      # font licenses (SIL OFL 1.1)
```

## 🚀 Quick Start

### Local Development

```bash
# Recommended — mimics Netlify's pretty URLs (/zines serves zines.html)
python3 dev-server.py 8000
```

Then open http://localhost:8000

> **Note:** nav links use relative `.html` paths (`zines.html`, …) so the site
> works on GitHub Pages, any self-hosted server, and even under a subpath like
> `username.github.io/repo-name/`. `dev-server.py` is still recommended: it
> adds Netlify-style pretty URLs (`/zines` works too), simulates form POSTs so
> the booking flow can be tested locally, and sends `no-store` so edits show
> up immediately.

### Dev tooling

```bash
tools/serve.sh 8000     # start a dev server, PID tracked in .run/
tools/stop.sh 8000      # stop it by PID (never by pattern)
python3 tools/check.py  # guardrails: js syntax, css balance, assets, versions, structure
```

`check.py` also runs as a pre-commit hook and in CI (`.github/workflows/check.yml`).
Parallel design copies and their ports: `docs/variants.md`. Adding photos
(inbox, names, swap-in, dimensions): `docs/adding-photos.md`.
When inspecting through the in-app browser, close stale tabs first — they
serve old CSS and mislead diagnosis.

### Deploy to Netlify

1. Push this folder to a Git repository (GitHub, GitLab, Bitbucket)
2. Connect the repository to Netlify
3. Build settings:
   - Build command: (leave empty)
   - Publish directory: `.` (root)
4. Deploy!

The `netlify.toml` handles headers, caching, and redirects automatically.

### Deploy to Vercel

```bash
npx vercel --prod
```

Or connect your Git repository to Vercel.

### Deploy to Cloudflare Pages

1. Push to Git
2. Connect to Cloudflare Pages
3. Build command: (none)
4. Build output directory: `.`

### Deploy to GitHub Pages

Enable GitHub Pages in repository settings, set source to main branch / root folder.

**Live test site:** https://killah-whale.github.io/austynmccall/ (repo
`KiLLAH-WHALE/austynmccall`, public; every push to `main` redeploys
automatically). This is the test deploy for sharing with friends; the real
site will be self-hosted.

GitHub Pages compatibility notes:

- All internal links and assets use **relative paths**, so the site works at
  `username.github.io` (user/org repo) and `username.github.io/repo-name/`
  (project repo) alike, and on any self-hosted server
- `.nojekyll` disables GitHub's Jekyll processing (unnecessary here, but
  standard practice and harmless)
- **Forms:** GitHub Pages serves static files only and cannot receive form
  submissions (a POST to the site returns 405). The booking form currently
  uses a mailto fallback that works on any host; a real backend (e.g. a
  self-hosted endpoint) is a `CONFIG` flip in `js/booking.js`
- Free tier requires a **public** repository; published site limit is 1 GB

### Self-Hosted (nginx/Apache)

Copy all files to your web server document root. Ensure:
- `index.html` is the default index file
- Proper MIME types for `.woff2`, `.svg`, `.webp`
- Gzip/Brotli compression enabled
- Cache headers for static assets
- **Note:** the booking form's backend is set in `CONFIG` at the top of `js/booking.js` (currently `mailto`; point `mode: 'endpoint'` at your own receiver when you run one)

## 🎨 Customization

### Colors

Edit CSS custom properties in `css/styles.css`:

```css
:root {
  --color-primary: #000;        /* Main brand color */
  --color-bg-primary: #fff;     /* Page background */
  --color-text-primary: #000;   /* Main text color */
  --max-width: 1920px;          /* Max content width */
  --page-padding: 4vw;          /* Page side padding */
}
```

Dark sections (hero, footer) use `.section-theme-dark` class which overrides:
```css
.section-theme-dark {
  --color-bg-primary: #000;
  --color-text-primary: #fff;
  /* ... */
}
```

### Fonts

Two self-hosted families (latin subsets, SIL Open Font License 1.1 — licenses
in `/fonts/OFL-*.txt`), declared via `@font-face` at the top of
`css/styles.css` and wired through two tokens in `:root`:

- `--font-display` — **Poppins** 400/500/700: the display anchor (marquee,
  booking questions)
- `--font-ui` — **Space Grotesk** 400/500: the voice for the wordmark, corner
  nav and body text

To change a voice: add the font files, add its `@font-face` blocks, and point
the matching token at it. Bump the `styles.css?v=` version when you do.

### Images

Replace images in `/images/` keeping the same filenames, or update references in HTML.

**Recommended formats:**
- Photos: WebP or optimized JPEG
- Graphics: SVG or WebP
- Use responsive images with `srcset` for art direction

### Content

Edit the HTML files directly:
- `index.html` - Home page hero
- `zines.html` - Zine products (add/remove cards)
- `film.html` - Gallery images (edit `filmImages` array in `js/film-gallery.js`)
- `meet-aus.html` - Bio and contact text
- `booking.html` - Booking flow (questions in HTML, logic in `js/booking.js`)

## ♿ Accessibility Features

- Semantic HTML5 structure
- Skip to main content link
- ARIA labels and roles
- Focus visible states
- Reduced motion support (`prefers-reduced-motion`)
- Alt text for all images
- Proper heading hierarchy
- Keyboard navigable mobile menu
- Marquee pauses on hover/focus

## ⚡ Performance

- **No external dependencies** (except fonts which are self-hosted)
- **Critical CSS inlined** in `<head>` (consider inlining for production)
- **Lazy loading** for below-fold images
- **Preconnect** hints for external domains
- **Cache-Control** headers via `netlify.toml`
- **Minimal JavaScript** (~3KB gzipped)
- **CSS Custom Properties** for theming (no runtime calculation)

### Lighthouse Targets

- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## 📱 Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13.1+
- Edge 80+
- Mobile Safari/Chrome current versions

Uses modern CSS (custom properties, grid, flexbox) with graceful degradation.

## 🔧 Maintenance

### Adding a New Zine

1. Add product image to `/images/` (e.g., `zine-14.jpg`)
2. Add new `<article class="zine-card">` to `zines.html`
3. Update price/title as needed

### Adding Film Photos

Edit `js/film-images.js` and add entries to the `FILM_IMAGES` array - this
list is shared by the film gallery and the homepage hero rotation
(`js/hero-carousel.js` controls the hero's dwell time and behavior):

```javascript
const filmImages = [
  { src: 'https://your-cdn.com/image.jpg?format=1500w', alt: 'Description' },
  // ...
];
```

For self-hosted images, place in `/images/film/` and use relative paths.

### Updating Bio

Edit the `<p>` content in `meet-aus.html` under `.bio-text`.

### Changing CSS or JavaScript

Asset URLs carry a version query (`css/styles.css?v=2`, `js/main.js?v=2`, …).
When you change a CSS or JS file, bump the version on every page that
references it (e.g. `?v=2` → `?v=3`).

Why: `netlify.toml` serves `/css/*` and `/js/*` with `must-revalidate` (not
`immutable`, since filenames aren't content-hashed). That covers fresh
visitors, but anyone who loaded the site while the old one-year-`immutable`
policy was in place has a cached copy their browser will never revalidate —
a new URL is the only way to reach them.

### Navigation

The site uses a **corner navigation**: four links pinned to the viewport
corners (`.corner-tl/-tr/-bl/-br` in `css/styles.css`), the wordmark fixed
top-center, social icons under it, and the marquee fixed bottom-center.
Pages are single-viewport; content scrolls under the pinned chrome.

### Booking Form

The booking page (`booking.html`) is a conversational multi-step form adapted from paintcracking.com: one question per screen, Enter to advance, submitted at the end.

- Questions live in `booking.html` (one `.booking-step` div per question); the count is mirrored by `TOTAL_QUESTIONS` in `js/booking.js`
- **Current backend: `mailto`** (test phase) — on the last Enter the visitor's email client opens with a pre-filled message to `artbyaustyn@gmail.com`; delivery depends on them sending it. Works on any host with zero backend
- **Future backend:** flip `CONFIG.mode` to `'endpoint'` and set `CONFIG.endpoint` in `js/booking.js` (e.g. a small form receiver on the homelab server) — the urlencoded fetch path is already written; nothing else changes
- Step illustrations: add an `<img class="booking-step-image" src="..." alt="">` above a step's question when ready

## 📝 Migration Notes

### What Was Rebuilt

| Original (Squarespace) | New (Static) |
|------------------------|--------------|
| Fluid Engine sections | Semantic HTML sections |
| Gallery block (masonry) | CSS Grid masonry |
| Product list (shop) | Static product cards |
| Marquee block | CSS animation |
| Social links block | SVG sprite + links |
| Header/Navigation | Custom responsive header |
| Custom CSS | Consolidated in `styles.css` |

### Assets Downloaded

- ✅ Hero background (504×378)
- ✅ Hero foreground artwork (1366×910)
- ✅ Profile photo
- ✅ 13 Zine thumbnails
- ✅ 117 Film gallery images (loaded from CDN in `film-gallery.js`)
- ✅ Poppins font (3 subsets)
- ✅ Instagram + Email icons
- ✅ Favicon

### Squarespace Dependencies Removed

- All `@squarespace` scripts/styles
- Template-specific CSS/JS
- Polyfiller, vendor bundles
- Component definition loaders
- Analytics/tracking scripts
- Cookie consent (was disabled)

## 📄 License

Content © Austyn McCall. Code released for personal use.

## 🤝 Support

For questions about this rebuild, refer to the analysis document at `../website-analysis.md`