/**
 * APPLICATION ENTRY POINT
 * Hydrates Abu Siddiq's preserved identity, copy, stats, tools, recent works,
 * Meta Ads specialization, and contact channels.
 */

import {
  SITE_CONFIG,
  ABOUT_DATA,
  SKILLS_DATA,
  SERVICES_DATA,
} from './portfolio-data.js';
import { initTheme } from './theme.js';
import { initProjectsSection } from './projects.js';
import { initShowreel, initAdvertisingSection } from './gallery.js';
import { initContactSection, preselectServiceAndScroll } from './contact.js';
import { initAnimations, scrollToTarget } from './animations.js';
import { createIcons, icons } from 'lucide';

function hydrateIdentityAndHero() {
  const brandTargets = ['nav-brand-name', 'mobile-brand-name', 'footer-brand-name'];
  brandTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = SITE_CONFIG.brandName;
  });

  const statementEl = document.getElementById('hero-brand-statement');
  const headlineEl = document.getElementById('hero-headline');
  const subtextEl = document.getElementById('hero-subtext');
  const roleCycleEl = document.getElementById('hero-role-cycle');
  const silhouetteEl = document.getElementById('hero-silhouette-img');
  const copyrightEl = document.getElementById('footer-copyright');
  const creditEl = document.getElementById('footer-original-credit');

  if (statementEl) statementEl.textContent = SITE_CONFIG.brandStatements.join(' · ');
  if (headlineEl) headlineEl.textContent = SITE_CONFIG.hero.headline;
  if (subtextEl) subtextEl.textContent = SITE_CONFIG.hero.subtext;
  if (silhouetteEl && SITE_CONFIG.silhouetteUrl) {
    silhouetteEl.src = SITE_CONFIG.silhouetteUrl;
  }

  if (copyrightEl) {
    const year = new Date().getFullYear();
    copyrightEl.innerHTML = `&copy; ${year} ${SITE_CONFIG.attribution.owner}. All rights reserved.`;
  }
  if (creditEl) {
    creditEl.textContent = SITE_CONFIG.attribution.originalCreditLabel;
    creditEl.href = SITE_CONFIG.attribution.originalCreditUrl;
  }

  // Subtle Role Cycling ("Video Editor", "Meta ads creator", "Content Creator")
  const reduceMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (roleCycleEl && SITE_CONFIG.roles.length > 0) {
    let idx = 0;
    roleCycleEl.textContent = SITE_CONFIG.roles[0];
    if (!reduceMotion && SITE_CONFIG.roles.length > 1) {
      setInterval(() => {
        idx = (idx + 1) % SITE_CONFIG.roles.length;
        roleCycleEl.textContent = SITE_CONFIG.roles[idx];
      }, 3000);
    }
  }
}

function hydrateAboutAndStats() {
  const headingEl = document.getElementById('about-heading');
  const nameEl = document.getElementById('about-name');
  const roleEl = document.getElementById('about-role');
  const imgEl = document.getElementById('about-portrait-img');
  const bioEl = document.getElementById('about-bio');
  const platformsEl = document.getElementById('about-platforms-using');
  const trainingEl = document.getElementById('about-training-in');
  const statsStrip = document.getElementById('verified-stats-strip');
  const contactStats = document.getElementById('contact-stats-inline');

  if (headingEl) headingEl.textContent = ABOUT_DATA.heading;
  if (nameEl) nameEl.textContent = ABOUT_DATA.name;
  if (roleEl) roleEl.textContent = ABOUT_DATA.title;

  if (imgEl) {
    imgEl.src = ABOUT_DATA.portraitUrl;
    imgEl.alt = ABOUT_DATA.portraitAlt;
    imgEl.addEventListener('error', () => {
      imgEl.closest('.media-frame')?.classList.add('is-broken');
    });
  }

  if (bioEl) {
    bioEl.innerHTML = ABOUT_DATA.bioParagraphs.map((p) => `<p>${p}</p>`).join('');
  }

  if (platformsEl) platformsEl.textContent = ABOUT_DATA.platformsUsing;
  if (trainingEl) trainingEl.textContent = ABOUT_DATA.trainingIn;

  if (statsStrip) {
    statsStrip.innerHTML = SITE_CONFIG.stats
      .map(
        (stat) => `
        <div class="verified-stat-card">
          <span class="verified-stat-number tabular-nums">${stat.number}</span>
          <span class="verified-stat-label">${stat.label}</span>
        </div>
      `
      )
      .join('');
  }

  if (contactStats) {
    contactStats.innerHTML = SITE_CONFIG.stats
      .map(
        (stat) => `
        <div class="contact-stat-box">
          <span class="contact-stat-num tabular-nums">${stat.number}</span>
          <span class="contact-stat-lbl">${stat.label}</span>
        </div>
      `
      )
      .join('');
  }
}

function hydrateSkillsAndServices() {
  const container = document.getElementById('skills-and-services-grid');
  if (!container) return;

  container.innerHTML = `
    <div class="skills-column">
      <h3 class="skills-col-title">Platforms &amp; Training</h3>
      <ul class="skills-ledger">
        ${SKILLS_DATA.map(
          (skill) => `
          <li class="skill-row">
            <span class="skill-name">${skill.label}: ${skill.value}</span>
            <span class="skill-role">${skill.detail}</span>
          </li>
        `
        ).join('')}
      </ul>
    </div>

    <div class="skills-column">
      <h3 class="skills-col-title">Services &amp; Inquiries</h3>
      <div class="service-list">
        ${SERVICES_DATA.map(
          (item) => `
          <div class="service-item">
            <div class="service-item-info">
              <h4 class="service-item-name">${item.name}</h4>
              <p class="service-item-desc">${item.description}</p>
            </div>
            <div class="service-item-action">
              <span class="service-price">${item.pricing}</span>
              <button
                type="button"
                class="service-inquire-btn"
                data-inquire-service="${item.name}"
              >
                <span>Inquire</span>
                <i data-lucide="arrow-right" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        `
        ).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('[data-inquire-service]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-inquire-service');
      if (serviceName) preselectServiceAndScroll(serviceName);
    });
  });
}

function hydrateSocialLinks() {
  const list = document.getElementById('social-links-list');
  if (!list) return;

  list.innerHTML = SITE_CONFIG.contact.socials
    .map(
      (s) => `
      <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="social-channel-row">
        <span class="social-channel-left">
          <i data-lucide="${s.icon}" aria-hidden="true"></i>
          <span>${s.label}</span>
        </span>
        <span class="social-channel-handle">
          <span>${s.handle}</span>
          <i data-lucide="arrow-up-right" aria-hidden="true"></i>
        </span>
      </a>
    `
    )
    .join('');
}

function initNavigationAndScrollTop() {
  const header = document.getElementById('site-header');
  const hero = document.getElementById('hero');
  const scrollTopBtn = document.getElementById('scroll-top-btn');
  const footerScrollTop = document.getElementById('footer-scroll-top');

  const updateHeaderState = () => {
    const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0;
    const scrolledPastHero = heroBottom <= 88;
    if (header) {
      header.classList.toggle('over-hero', !scrolledPastHero);
      header.classList.toggle('is-scrolled', scrolledPastHero);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 420);
    }
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = ['about', 'projects', 'advertising', 'skills', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const activeId = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('data-section') === activeId);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        scrollToTarget(target);
      }
    });
  });

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  scrollTopBtn?.addEventListener('click', scrollTop);
  footerScrollTop?.addEventListener('click', scrollTop);

  const mobileMenu = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('mobile-menu-toggle');
  const closeBtn = document.getElementById('mobile-menu-close');

  const setDrawer = (open, { restoreFocus = true } = {}) => {
    if (!mobileMenu) return;
    mobileMenu.classList.toggle('is-open', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    openBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      closeBtn?.focus();
    } else if (restoreFocus) {
      openBtn?.focus();
    }
  };

  openBtn?.addEventListener('click', () => setDrawer(true));
  closeBtn?.addEventListener('click', () => setDrawer(false));

  mobileMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false, { restoreFocus: false }));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu?.classList.contains('is-open')) {
      setDrawer(false);
    }
  });
}

function bootstrap() {
  initTheme();
  hydrateIdentityAndHero();
  hydrateAboutAndStats();
  initShowreel();
  initProjectsSection();
  initAdvertisingSection();
  hydrateSkillsAndServices();
  hydrateSocialLinks();
  initContactSection();
  initNavigationAndScrollTop();

  createIcons({ icons });
  initAnimations();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
