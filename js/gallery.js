/**
 * FEATURED VIDEO SHOWREEL & ADVERTISING SPECIALIZATION (META ADS + EDITABLE GOOGLE ADS)
 */

import { SHOWREEL_DATA, ADVERTISING_DATA } from './portfolio-data.js';
import { openVideoLightbox } from './projects.js';
import { createIcons, icons } from 'lucide';

export function initShowreel() {
  const trigger = document.getElementById('showreel-trigger');
  const titleEl = document.getElementById('showreel-title');
  const summaryEl = document.getElementById('showreel-summary');
  const previewVideo = document.getElementById('showreel-preview-video');
  const badgeEl = document.getElementById('showreel-duration-badge');
  const muteBtn = document.getElementById('showreel-mute-btn');

  if (titleEl) titleEl.textContent = SHOWREEL_DATA.title;
  if (summaryEl) summaryEl.textContent = SHOWREEL_DATA.description;
  if (previewVideo && SHOWREEL_DATA.videoUrl) {
    previewVideo.muted = true;
    previewVideo.autoplay = true;
    previewVideo.loop = true;
    previewVideo.playsInline = true;
    previewVideo.src = SHOWREEL_DATA.videoUrl;

    const ensurePlay = () => {
      if (previewVideo.paused) {
        previewVideo.play().catch(() => {});
      }
    };

    previewVideo.addEventListener('loadedmetadata', () => {
      if (badgeEl && Number.isFinite(previewVideo.duration)) {
        const mins = Math.floor(previewVideo.duration / 60);
        const secs = Math.floor(previewVideo.duration % 60);
        badgeEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
      }
      ensurePlay();
    });
    previewVideo.addEventListener('canplay', ensurePlay);

    if ('IntersectionObserver' in window) {
      const reelObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              ensurePlay();
            } else if (!previewVideo.paused) {
              previewVideo.pause();
            }
          });
        },
        { threshold: 0.15 }
      );
      reelObserver.observe(previewVideo);
    } else {
      ensurePlay();
    }
  }

  if (muteBtn && previewVideo) {
    muteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      previewVideo.muted = !previewVideo.muted;
      if (previewVideo.paused) {
        previewVideo.play().catch(() => {});
      }
      const isMuted = previewVideo.muted;
      muteBtn.setAttribute('aria-label', isMuted ? 'Unmute featured reel' : 'Mute featured reel');
      muteBtn.setAttribute('title', isMuted ? 'Unmute featured reel' : 'Mute featured reel');
      muteBtn.innerHTML = `<i data-lucide="${isMuted ? 'volume-x' : 'volume-2'}" aria-hidden="true"></i>`;
      createIcons({ icons, root: muteBtn });
    });
  }

  if (trigger) {
    const launch = () => openVideoLightbox(SHOWREEL_DATA);
    trigger.addEventListener('click', launch);
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        launch();
      }
    });
  }
}

export function initAdvertisingSection() {
  const grid = document.getElementById('ads-specialization-grid');
  if (!grid) return;

  const { metaAds, googleAds } = ADVERTISING_DATA;

  grid.innerHTML = `
    <article class="ads-spec-panel">
      <span class="ads-spec-status">${metaAds.status}</span>
      <h3 class="ads-spec-heading">${metaAds.title}</h3>
      <p class="ads-spec-summary">${metaAds.summary}</p>
      <ul class="ads-focus-list">
        ${metaAds.focusAreas.map((item) => `<li>${item}</li>`).join('')}
      </ul>
    </article>

    <article class="ads-spec-panel ads-spec-panel-muted">
      <span class="ads-spec-status">${googleAds.status}</span>
      <h3 class="ads-spec-heading">${googleAds.title}</h3>
      <p class="ads-spec-summary">${googleAds.summary}</p>
      <ul class="ads-focus-list">
        <li>Add verified campaign titles, objectives, budgets, and results inside <code>ADVERTISING_DATA.googleAds.campaigns</code></li>
        <li>No Google Ads metrics or claims are fabricated here</li>
      </ul>
    </article>
  `;
}
