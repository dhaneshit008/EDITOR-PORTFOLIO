# Abu's Portfolio — Video Editor & Meta Ads Creator

A Swiss-editorial, responsive single-page portfolio built with semantic **HTML5**, modular **CSS3**, and **Vanilla JavaScript (ES6+)**.

## Preserved Original Assets (`public/`)

- `/LOGO.png` — Original portfolio logo
- `/sillhoute.png` — Original silhouette graphic
- `/abu image.jpeg` — Original profile photograph
- `/assets/video 1.mp4` through `/assets/video 5.mp4` — Original portfolio video works

## Project Structure

```text
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── portfolio-data.js
│   ├── theme.js
│   ├── projects.js
│   ├── gallery.js
│   ├── contact.js
│   ├── animations.js
│   └── main.js
└── public/
```

## Running Locally

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Editing or Expanding Content

1. Edit identity, copy and links in `js/portfolio-data.js`.
2. Add verified Google Ads case studies to `ADVERTISING_DATA.googleAds.campaigns`.
3. Configure the contact form endpoint or email in `SITE_CONFIG.contact`.
