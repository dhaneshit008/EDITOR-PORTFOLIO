# Abu's Portfolio — Video Editor & Meta Ads Creator

A Swiss-editorial, responsive single-page portfolio built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript (ES6+)**—preserving all authentic content, photography, logo, silhouette, statistics, and video works from `https://abu-portfolio-seven.vercel.app/`.

## Preserved Original Assets (`public/`)

- `/LOGO.png` — Original portfolio logo
- `/sillhoute.png` — Original silhouette graphic
- `/abu image.jpeg` — Original profile photograph
- `/assets/video 1.mp4` through `/assets/video 5.mp4` — All 5 original portfolio video works

## Project Structure

```text
├── index.html               # Semantic HTML5 layout & video lightbox modal
├── css/
│   ├── style.css            # Design tokens, typography, layout & light/dark themes
│   ├── animations.css       # Preloader, desktop custom cursor, keyframes & reduced-motion
│   └── responsive.css       # Tablet and mobile breakpoints
├── js/
│   ├── portfolio-data.js    # Centralized preserved profile, videos, Meta Ads & editable Google Ads slot
│   ├── theme.js             # Light/dark theme switcher & localStorage persistence
│   ├── projects.js          # Recent Works video grid & MP4 cinema lightbox player
│   ├── gallery.js           # Featured Reel & Meta Ads / Editable Google Ads section
│   ├── contact.js           # Form validation & direct Instagram / LinkedIn / WhatsApp links
│   ├── animations.js        # Preloader, Lenis smooth scroll, GSAP ScrollTrigger & cursor
│   └── main.js              # App bootstrap & DOM hydration
└── public/                  # Original preserved images and MP4 videos
```

## Editing or Expanding Content

1. **Identity, Copy & Links**: Edit `SITE_CONFIG` and `ABOUT_DATA` in `js/portfolio-data.js` (including completing the final sentence `"Let's work together to bring your vision to life with ."` whenever desired).
2. **Adding Verified Google Ads Case Studies**: Populate `ADVERTISING_DATA.googleAds.campaigns` in `js/portfolio-data.js` once verified campaign data is available.
3. **Contact Form Endpoint**: Set `SITE_CONFIG.contact.formEndpoint` (e.g. Formspree) or `SITE_CONFIG.contact.email` in `js/portfolio-data.js`.

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
