/**
 * AUTHORITATIVE PORTFOLIO DATA — SOURCE: https://abu-portfolio-seven.vercel.app/
 * ---------------------------------------------------------------------------
 * Preserves Abu Siddiq's verified identity, photography, silhouette graphic,
 * logo, copy, skills, statistics, social links, and 5 video works.
 * Unverified sections (such as Google Ads) are kept strictly as unpopulated
 * editable templates until verified data is provided.
 */

export const SITE_CONFIG = {
  pageTitle: "Abu's Portfolio",
  brandName: 'Abu Siddiq',
  logoUrl: '/LOGO.png',
  silhouetteUrl: '/sillhoute.png',
  brandStatements: ['Consistent', 'Affordable', 'Quality'],
  roles: ['Video Editor', 'Meta ads creator', 'Content Creator'],
  hero: {
    kicker: 'Consistent · Affordable · Quality',
    headline: 'Abu Siddiq',
    subtext:
      'Video Editor, Meta Ads Creator & Content Creator combining creativity with technical precision to maximize impact and engagement.',
    silhouetteUrl: '/sillhoute.png',
    primaryCtaText: 'Recent Works',
    secondaryCtaText: 'Get in Touch',
  },
  stats: [
    { number: '30+', label: 'Hired Works' },
    { number: '500+', label: 'Completed Works' },
  ],
  contact: {
    heading: 'GET IN TOUCH',
    leadText:
      "Let's work together to bring your vision to life. Connect directly via Instagram, LinkedIn, or WhatsApp, or prepare an inquiry below.",
    instagramUrl: 'https://www.instagram.com/a6u.ogg?utm_source=qr&igsh=dHh0cHA1ZWV1emh0',
    linkedinUrl:
      'https://www.linkedin.com/in/abu-siddiq-853704414?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    whatsappUrl: 'https://wa.me/qr/Q6WSQ7O6BM44G1',
    // Optional: set an email or Formspree endpoint later when verified
    email: '',
    formEndpoint: '',
    socials: [
      {
        label: 'Instagram',
        handle: '@a6u.ogg',
        url: 'https://www.instagram.com/a6u.ogg?utm_source=qr&igsh=dHh0cHA1ZWV1emh0',
        icon: 'aperture',
      },
      {
        label: 'LinkedIn',
        handle: 'Abu Siddiq',
        url: 'https://www.linkedin.com/in/abu-siddiq-853704414?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        icon: 'briefcase',
      },
      {
        label: 'WhatsApp',
        handle: 'Direct Chat',
        url: 'https://wa.me/qr/Q6WSQ7O6BM44G1',
        icon: 'message-circle',
      },
    ],
  },
  attribution: {
    owner: 'Abu Siddiq',
    originalCreditLabel: 'Original Reference Credit: Mugil',
    originalCreditUrl: 'https://mugil-page.netlify.app',
  },
};

export const ABOUT_DATA = {
  heading: 'ABOUT ME',
  name: 'Abu Siddiq',
  title: 'Video Editor · Meta Ads Creator · Content Creator',
  portraitUrl: '/abu image.jpeg',
  portraitAlt: 'Abu',
  // Exact verbatim copy preserved from https://abu-portfolio-seven.vercel.app/
  bioParagraphs: [
    'My approach combines creativity with technical precision.',
    "With years of experience in visual storytelling, I've developed a unique style that resonates across different platforms.",
    "Whether it's editing dynamic videos or crafting compelling meta ads, my goal is always to maximize impact and engagement.",
    "Let's work together to bring your vision to life with .",
  ],
  platformsUsing: 'CapCut',
  trainingIn: 'Adobe Premiere Pro',
};

export const SHOWREEL_DATA = {
  id: 'featured-reel',
  title: 'Featured Video Work — Reel 01',
  category: 'Recent Works',
  duration: '00:43',
  description: 'Primary featured vertical reel from the original portfolio collection.',
  videoType: 'mp4',
  videoUrl: '/assets/video 1.mp4',
  tools: ['CapCut', 'Adobe Premiere Pro (Training)'],
};

export const RECENT_WORKS_DATA = [
  {
    id: 'work-01',
    index: '01',
    title: 'Recent Work 01',
    category: 'Video Editing',
    duration: '00:43',
    videoType: 'mp4',
    videoUrl: '/assets/video 1.mp4',
    tools: ['CapCut'],
    note: 'Original portfolio reel 01',
  },
  {
    id: 'work-02',
    index: '02',
    title: 'Recent Work 02',
    category: 'Video Editing',
    duration: '00:35',
    videoType: 'mp4',
    videoUrl: '/assets/video 2.mp4',
    tools: ['CapCut'],
    note: 'Original portfolio reel 02',
  },
  {
    id: 'work-03',
    index: '03',
    title: 'Recent Work 03',
    category: 'Video Editing',
    duration: '00:36',
    videoType: 'mp4',
    videoUrl: '/assets/video 3.mp4',
    tools: ['CapCut'],
    note: 'Original portfolio reel 03',
  },
  {
    id: 'work-04',
    index: '04',
    title: 'Recent Work 04',
    category: 'Video Editing',
    duration: '01:39',
    videoType: 'mp4',
    videoUrl: '/assets/video 4.mp4',
    tools: ['CapCut'],
    note: 'Original portfolio reel 04',
  },
  {
    id: 'work-05',
    index: '05',
    title: 'Recent Work 05',
    category: 'Video Editing',
    duration: '00:58',
    videoType: 'mp4',
    videoUrl: '/assets/video 5.mp4',
    tools: ['CapCut'],
    note: 'Original portfolio reel 05',
  },
];

export const ADVERTISING_DATA = {
  metaAds: {
    status: 'Verified Experience',
    title: 'Meta Ads Creation & Video Creative',
    summary:
      "Crafting compelling Meta ads engineered to maximize impact and engagement across social feeds and vertical placements.",
    focusAreas: [
      'Dynamic video hooks tailored for social platforms',
      'Platform-native pacing and visual storytelling',
      'Creative alignment between edit rhythm and audience engagement',
    ],
  },
  googleAds: {
    status: 'Editable Placeholder — Not Yet Populated',
    title: 'Google Ads Case Studies (Optional Future Section)',
    summary:
      'No verified Google Ads campaigns, certifications, or performance metrics have been supplied yet. This slot is intentionally left unpopulated so you can add verified Google Ads case studies in js/portfolio-data.js whenever ready.',
    campaigns: [],
  },
};

export const SKILLS_DATA = [
  {
    label: 'Platforms Using',
    value: 'CapCut',
    detail: 'Primary editing platform used across dynamic short-form and multi-platform edits.',
  },
  {
    label: 'Training In',
    value: 'Adobe Premiere Pro',
    detail: 'Currently training in Adobe Premiere Pro for expanded timeline and post-production workflows.',
  },
  {
    label: 'Advertising Focus',
    value: 'Meta Ads',
    detail: 'Crafting compelling Meta ads focused on maximizing impact and engagement.',
  },
];

export const SERVICES_DATA = [
  {
    name: 'Video Editing',
    description:
      'Dynamic editing combining creativity with technical precision across social and digital platforms.',
    pricing: 'Consistent · Affordable (Custom Quote)',
  },
  {
    name: 'Meta Ads Creation',
    description:
      'Compelling Meta ad edits designed to capture attention and maximize engagement.',
    pricing: 'Consistent · Affordable (Custom Quote)',
  },
  {
    name: 'Content Creation',
    description:
      'Visual storytelling tailored to resonate across different platforms.',
    pricing: 'Consistent · Affordable (Custom Quote)',
  },
];
