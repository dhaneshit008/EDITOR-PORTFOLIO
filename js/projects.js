/**
 * RECENT WORKS GALLERY & MP4 CINEMA LIGHTBOX PLAYER
 * Preserves all 5 original video assets (/assets/video 1.mp4 - video 5.mp4)
 * with live video previews, fullscreen playback, timeline scrubbing,
 * mute/unmute, and keyboard controls (Space, M, ArrowLeft, ArrowRight, Esc).
 */

import { RECENT_WORKS_DATA } from './portfolio-data.js';
import { createIcons, icons } from 'lucide';

let currentWorkIndex = 0;
let lastFocusedElement = null;

function formatTimecode(totalSeconds) {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return '00:00';
  const sec = Math.floor(totalSeconds);
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function renderProjectsGrid() {
  const grid = document.getElementById('projects-grid');
  const countEl = document.getElementById('project-count');
  if (!grid) return;

  if (countEl) {
    countEl.textContent = `${RECENT_WORKS_DATA.length} Original Video Works`;
  }

  grid.innerHTML = RECENT_WORKS_DATA.map((work, idx) => {
    const isFirstReel = idx === 0;
    return `
      <article class="project-card${isFirstReel ? ' is-autoplaying' : ''}" data-project-id="${work.id}">
        <div class="project-thumb-wrap">
          <button
            type="button"
            class="project-thumb-btn"
            data-watch-index="${idx}"
            aria-label="Play ${work.title}"
          >
            <video
              class="project-preview-video"
              src="${isFirstReel ? work.videoUrl : `${work.videoUrl}#t=0.5`}"
              muted
              loop
              playsinline
              ${isFirstReel ? 'autoplay preload="auto" data-autoplay="true"' : 'preload="metadata"'}
            ></video>
            <div class="project-thumb-scrim" aria-hidden="true"></div>
            <span class="project-duration-overlay tabular-nums">${work.duration || work.index}</span>
            <span class="project-play-badge">
              <i data-lucide="play" aria-hidden="true"></i>
              <span>Watch</span>
            </span>
          </button>
          ${
            isFirstReel
              ? `<button
                  type="button"
                  class="project-inline-mute-btn"
                  aria-label="Unmute Reel 01"
                  title="Unmute Reel 01"
                >
                  <i data-lucide="volume-x" aria-hidden="true"></i>
                </button>`
              : ''
          }
        </div>
        <div class="project-body">
          <p class="project-meta-line">
            <span>Reel ${work.index}</span>
            <span class="meta-sep" aria-hidden="true">&middot;</span>
            <span class="tabular-nums">${work.duration || ''}</span>
          </p>
          <h3 class="project-title">${work.title}</h3>
          <div class="project-tools">
            <span>${work.tools.join(' · ')}</span>
            <button
              type="button"
              class="project-watch-link"
              data-watch-index="${idx}"
            >
              <span>Play</span>
              <i data-lucide="arrow-up-right" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  createIcons({ icons, root: grid });

  // Built-in autoplay on Reel 01 + hover/focus live preview on cards 2-5
  grid.querySelectorAll('.project-card').forEach((card) => {
    const vid = card.querySelector('video.project-preview-video');
    if (!vid) return;

    const isAutoplayReel = vid.dataset.autoplay === 'true';

    if (isAutoplayReel) {
      const startAutoplay = () => {
        if (vid.paused) {
          vid.play().catch(() => {});
        }
      };
      vid.addEventListener('canplay', startAutoplay);

      if ('IntersectionObserver' in window) {
        const videoObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                startAutoplay();
              } else if (!vid.paused) {
                vid.pause();
              }
            });
          },
          { threshold: 0.25 }
        );
        videoObserver.observe(vid);
      } else {
        startAutoplay();
      }

      const muteBtn = card.querySelector('.project-inline-mute-btn');
      muteBtn?.addEventListener('click', (e) => {
        e.stopPropagation();
        vid.muted = !vid.muted;
        startAutoplay();
        const isMuted = vid.muted;
        muteBtn.setAttribute('aria-label', isMuted ? 'Unmute Reel 01' : 'Mute Reel 01');
        muteBtn.setAttribute('title', isMuted ? 'Unmute Reel 01' : 'Mute Reel 01');
        muteBtn.innerHTML = `<i data-lucide="${isMuted ? 'volume-x' : 'volume-2'}" aria-hidden="true"></i>`;
        createIcons({ icons, root: muteBtn });
      });
    } else {
      card.addEventListener('mouseenter', () => {
        vid.play().catch(() => {});
      });
      card.addEventListener('mouseleave', () => {
        vid.pause();
      });
    }
  });

  // Mobile horizontal carousel controls + active indicator
  const statusEl = document.getElementById('projects-carousel-status');
  const prevBtn = document.getElementById('projects-prev-btn');
  const nextBtn = document.getElementById('projects-next-btn');
  const cards = Array.from(grid.querySelectorAll('.project-card'));

  const updateCarouselStatus = () => {
    if (!statusEl || cards.length === 0) return;
    const gridRect = grid.getBoundingClientRect();
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((c, idx) => {
      const dist = Math.abs(c.getBoundingClientRect().left - gridRect.left);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });
    statusEl.textContent = `${closestIdx + 1} / ${cards.length}`;
  };

  grid.addEventListener('scroll', updateCarouselStatus, { passive: true });

  const scrollCarouselBy = (direction) => {
    const firstCard = cards[0];
    const step = firstCard ? firstCard.getBoundingClientRect().width + 14 : 240;
    grid.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  prevBtn?.addEventListener('click', () => scrollCarouselBy(-1));
  nextBtn?.addEventListener('click', () => scrollCarouselBy(1));

  grid.querySelectorAll('[data-watch-index]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const idx = Number(trigger.getAttribute('data-watch-index'));
      openVideoLightboxByIndex(idx);
    });
  });
}

/* ==========================================================================
   VIDEO LIGHTBOX PLAYER
   ========================================================================== */

function updatePlayPauseIcon(isPlaying) {
  const playBtn = document.getElementById('vc-play-btn');
  if (!playBtn) return;
  playBtn.innerHTML = `<i data-lucide="${isPlaying ? 'pause' : 'play'}" aria-hidden="true"></i>`;
  createIcons({ icons, root: playBtn });
}

function updateMuteIcon(isMuted) {
  const muteBtn = document.getElementById('vc-mute-btn');
  if (!muteBtn) return;
  muteBtn.innerHTML = `<i data-lucide="${isMuted ? 'volume-x' : 'volume-2'}" aria-hidden="true"></i>`;
  createIcons({ icons, root: muteBtn });
}

function loadItemIntoLightbox(item) {
  const titleEl = document.getElementById('lightbox-title');
  const metaEl = document.getElementById('lightbox-meta');
  const descEl = document.getElementById('lightbox-description');
  const toolsEl = document.getElementById('lightbox-tools');
  const videoEl = document.getElementById('lightbox-video-el');
  const currentEl = document.getElementById('vc-current-time');
  const durationEl = document.getElementById('vc-duration-time');
  const seekEl = document.getElementById('vc-seek');

  if (!videoEl || !item) return;

  if (titleEl) titleEl.textContent = item.title;
  if (metaEl) metaEl.textContent = `${item.category || 'Recent Works'} · ${item.index || 'Featured'}`;
  if (descEl) descEl.textContent = item.description || item.note || '';
  if (toolsEl) toolsEl.textContent = item.tools ? `Tools: ${item.tools.join(' · ')}` : '';

  if (currentEl) currentEl.textContent = '00:00';
  if (durationEl) durationEl.textContent = '00:00';
  if (seekEl) seekEl.value = '0';

  videoEl.src = item.videoUrl;
  videoEl.currentTime = 0;
  videoEl.muted = false;
  updateMuteIcon(false);

  videoEl
    .play()
    .then(() => updatePlayPauseIcon(true))
    .catch(() => {
      // Fallback if autoplay with sound is blocked by browser policy
      videoEl.muted = true;
      updateMuteIcon(true);
      videoEl.play().then(() => updatePlayPauseIcon(true)).catch(() => updatePlayPauseIcon(false));
    });
}

export function openVideoLightbox(item) {
  const modal = document.getElementById('video-lightbox');
  if (!modal || !item) return;

  const matchedIdx = RECENT_WORKS_DATA.findIndex((w) => w.videoUrl === item.videoUrl);
  currentWorkIndex = matchedIdx >= 0 ? matchedIdx : 0;

  lastFocusedElement = document.activeElement;
  loadItemIntoLightbox(item);

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lightbox-close')?.focus();
}

export function openVideoLightboxByIndex(index) {
  const total = RECENT_WORKS_DATA.length;
  if (total === 0) return;
  currentWorkIndex = ((index % total) + total) % total;
  const item = RECENT_WORKS_DATA[currentWorkIndex];
  const modal = document.getElementById('video-lightbox');
  if (!modal) return;

  if (modal.hidden) {
    lastFocusedElement = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lightbox-close')?.focus();
  }
  loadItemIntoLightbox(item);
}

export function closeVideoLightbox() {
  const modal = document.getElementById('video-lightbox');
  const videoEl = document.getElementById('lightbox-video-el');
  if (!modal || modal.hidden) return;

  if (videoEl) {
    videoEl.pause();
    videoEl.removeAttribute('src');
    videoEl.load();
  }

  modal.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
    lastFocusedElement.focus();
  }
}

function initLightboxControls() {
  const modal = document.getElementById('video-lightbox');
  const closeBtn = document.getElementById('lightbox-close');
  const prevWorkBtn = document.getElementById('lightbox-prev');
  const nextWorkBtn = document.getElementById('lightbox-next');
  const stage = document.getElementById('lightbox-stage');
  const videoEl = document.getElementById('lightbox-video-el');
  const playBtn = document.getElementById('vc-play-btn');
  const seekEl = document.getElementById('vc-seek');
  const muteBtn = document.getElementById('vc-mute-btn');
  const fsBtn = document.getElementById('vc-fullscreen-btn');
  const currentEl = document.getElementById('vc-current-time');
  const durationEl = document.getElementById('vc-duration-time');

  closeBtn?.addEventListener('click', closeVideoLightbox);
  prevWorkBtn?.addEventListener('click', () => openVideoLightboxByIndex(currentWorkIndex - 1));
  nextWorkBtn?.addEventListener('click', () => openVideoLightboxByIndex(currentWorkIndex + 1));

  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeVideoLightbox();
  });

  const togglePlay = () => {
    if (!videoEl) return;
    if (videoEl.paused) {
      videoEl.play().then(() => updatePlayPauseIcon(true)).catch(() => {});
    } else {
      videoEl.pause();
      updatePlayPauseIcon(false);
    }
  };

  playBtn?.addEventListener('click', togglePlay);
  videoEl?.addEventListener('click', togglePlay);

  seekEl?.addEventListener('input', () => {
    if (!videoEl || !videoEl.duration) return;
    videoEl.currentTime = (Number(seekEl.value) / 100) * videoEl.duration;
  });

  muteBtn?.addEventListener('click', () => {
    if (!videoEl) return;
    videoEl.muted = !videoEl.muted;
    updateMuteIcon(videoEl.muted);
  });

  fsBtn?.addEventListener('click', () => {
    if (!stage) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (stage.requestFullscreen) {
      stage.requestFullscreen().catch(() => {});
    }
  });

  videoEl?.addEventListener('loadedmetadata', () => {
    if (durationEl) durationEl.textContent = formatTimecode(videoEl.duration);
  });
  videoEl?.addEventListener('timeupdate', () => {
    if (currentEl) currentEl.textContent = formatTimecode(videoEl.currentTime);
    if (seekEl && videoEl.duration) {
      seekEl.value = String((videoEl.currentTime / videoEl.duration) * 100);
    }
  });
  videoEl?.addEventListener('play', () => updatePlayPauseIcon(true));
  videoEl?.addEventListener('pause', () => updatePlayPauseIcon(false));

  // Keyboard shortcuts when lightbox is open (Space, M, Left, Right, Escape)
  document.addEventListener('keydown', (e) => {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') {
      closeVideoLightbox();
    } else if (e.code === 'Space' && document.activeElement?.tagName !== 'BUTTON') {
      e.preventDefault();
      togglePlay();
    } else if (e.key.toLowerCase() === 'm' && videoEl) {
      videoEl.muted = !videoEl.muted;
      updateMuteIcon(videoEl.muted);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      openVideoLightboxByIndex(currentWorkIndex - 1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      openVideoLightboxByIndex(currentWorkIndex + 1);
    }
  });
}

export function initProjectsSection() {
  renderProjectsGrid();
  initLightboxControls();
}
