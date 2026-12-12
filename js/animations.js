/**
 * MOTION SYSTEM: PRELOADER, CUSTOM CURSOR, LENIS SMOOTH SCROLL & GSAP SCROLLTRIGGER
 * Respects prefers-reduced-motion, avoids layout shifts, and never blocks content access.
 */

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToTarget(targetSelector) {
  const el =
    typeof targetSelector === 'string' ? document.querySelector(targetSelector) : targetSelector;
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset: -64 });
  } else {
    el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

const INTRO_SESSION_KEY = 'abu-intro-seen';

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_SESSION_KEY, '1');
  } catch {
    // Ignore sessionStorage errors in restricted browsing modes
  }
}

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;

  const alreadySeen = (() => {
    try {
      return sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  })();

  if (
    prefersReducedMotion() ||
    alreadySeen ||
    document.documentElement.classList.contains('intro-bypass')
  ) {
    preloader.classList.add('is-done');
    preloader.setAttribute('aria-hidden', 'true');
    return;
  }

  const spotlight = document.getElementById('preloader-spotlight');
  const emblem = document.getElementById('preloader-emblem');
  const words = document.querySelectorAll('#preloader-wordmark .word-part');
  const sweep = document.getElementById('preloader-light-sweep');
  const rule = document.getElementById('preloader-rule');
  const roleTag = document.getElementById('preloader-role-tag');
  const skipBtn = document.getElementById('preloader-skip-btn');

  let dismissed = false;

  const finishIntro = (immediate = false) => {
    if (dismissed) return;
    dismissed = true;
    markIntroSeen();
    document.removeEventListener('keydown', onKeyDown);

    gsap.to(preloader, {
      opacity: 0,
      scale: 1.02,
      duration: immediate ? 0.28 : 0.6,
      ease: 'power2.inOut',
      onStart: () => {
        animateHeroEntrance();
      },
      onComplete: () => {
        preloader.classList.add('is-done');
        preloader.setAttribute('aria-hidden', 'true');
      },
    });
  };

  // Initial states before 0.0s
  gsap.set(spotlight, { opacity: 0, scale: 0.65 });
  gsap.set(words, { yPercent: 115, opacity: 0 });
  gsap.set(rule, { scaleX: 0 });
  gsap.set(emblem, { opacity: 0, y: 10 });
  gsap.set(roleTag, { opacity: 0, y: 8 });
  gsap.set(sweep, { xPercent: -150, opacity: 0 });

  const tl = gsap.timeline({
    onComplete: () => {
      markIntroSeen();
      document.removeEventListener('keydown', onKeyDown);
      preloader.classList.add('is-done');
      preloader.setAttribute('aria-hidden', 'true');
    },
  });

  // 0.0 - 0.7s: Black screen with subtle spotlight reveal
  tl.to(
    spotlight,
    {
      opacity: 1,
      scale: 1,
      duration: 0.7,
      ease: 'power2.out',
    },
    0
  );

  // 0.7 - 1.5s: ABU SIDDIQ typography smooth masking reveal + hairline rule
  tl.to(
    words,
    {
      yPercent: 0,
      opacity: 1,
      duration: 0.72,
      stagger: 0.12,
      ease: 'power3.out',
    },
    0.7
  ).to(
    rule,
    {
      scaleX: 1,
      duration: 0.65,
      ease: 'power2.out',
    },
    0.9
  );

  // 1.5 - 2.4s: Specular light sweep passes across logo + minimal mark & role reveal
  tl.to(
    sweep,
    {
      xPercent: 320,
      opacity: 1,
      duration: 0.88,
      ease: 'power2.inOut',
    },
    1.5
  )
    .to(
      sweep,
      {
        opacity: 0,
        duration: 0.2,
      },
      2.2
    )
    .to(
      emblem,
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        ease: 'power2.out',
      },
      1.58
    )
    .to(
      roleTag,
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out',
      },
      1.72
    );

  // 2.4 - 3.0s: Logo transitions smoothly into portfolio hero
  tl.to(
    preloader,
    {
      opacity: 0,
      scale: 1.025,
      duration: 0.6,
      ease: 'power2.inOut',
      onStart: () => {
        dismissed = true;
        animateHeroEntrance();
      },
    },
    2.4
  );

  const dismissEarly = () => {
    tl.kill();
    finishIntro(true);
  };

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      dismissEarly();
    }
  }

  skipBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    dismissEarly();
  });

  preloader.addEventListener('click', dismissEarly);
  document.addEventListener('keydown', onKeyDown);
}

function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  const label = document.getElementById('cursor-label');
  if (!cursor) return;

  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFinePointer || prefersReducedMotion()) {
    return;
  }

  cursor.classList.add('is-active');

  let mouseX = -100;
  let mouseY = -100;
  let posX = -100;
  let posY = -100;

  window.addEventListener(
    'mousemove',
    (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    },
    { passive: true }
  );

  const render = () => {
    posX += (mouseX - posX) * 0.22;
    posY += (mouseY - posY) * 0.22;
    cursor.style.transform = `translate3d(${posX - cursor.offsetWidth / 2}px, ${
      posY - cursor.offsetHeight / 2
    }px, 0)`;
    requestAnimationFrame(render);
  };
  requestAnimationFrame(render);

  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    const mediaTarget = target.closest('.showreel-player-frame, .project-thumb-btn');
    const interactiveTarget = target.closest('a, button, select, input, textarea, [role="slider"]');

    if (mediaTarget) {
      cursor.classList.add('is-media');
      cursor.classList.remove('is-hovering');
      if (label) label.textContent = 'Play';
    } else if (interactiveTarget) {
      cursor.classList.add('is-hovering');
      cursor.classList.remove('is-media');
      if (label) label.textContent = '';
    } else {
      cursor.classList.remove('is-hovering', 'is-media');
      if (label) label.textContent = '';
    }
  });
}

function isCompactMobile() {
  return window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
}

function initSmoothScroll() {
  if (prefersReducedMotion() || isCompactMobile()) return;

  lenisInstance = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.2,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  gsap.ticker.add((time) => {
    lenisInstance?.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

let heroEntered = false;

function animateHeroEntrance() {
  if (heroEntered || prefersReducedMotion()) return;
  heroEntered = true;
  const mobile = isCompactMobile();
  gsap.from('.hero-kicker, .hero-headline, .hero-role-cycle, .hero-subtext, .hero-ctas', {
    y: mobile ? 14 : 22,
    opacity: 0,
    duration: mobile ? 0.52 : 0.72,
    stagger: mobile ? 0.06 : 0.08,
    ease: 'power3.out',
    clearProps: 'transform,opacity',
  });
}

function initScrollAnimations() {
  if (prefersReducedMotion()) return;

  const mobile = isCompactMobile();

  const alreadyBypassed = (() => {
    try {
      return (
        document.documentElement.classList.contains('intro-bypass') ||
        sessionStorage.getItem(INTRO_SESSION_KEY) === '1'
      );
    } catch {
      return false;
    }
  })();

  if (alreadyBypassed) {
    animateHeroEntrance();
  }

  // Subtle Desktop Hero Silhouette Parallax (Desktop > 960px only)
  if (window.innerWidth > 960) {
    gsap.to('.hero-silhouette-stage', {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  // Section Reveals
  document.querySelectorAll('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: mobile ? 12 : 24,
      opacity: 0,
      duration: mobile ? 0.45 : 0.65,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: mobile ? 'top 92%' : 'top 88%',
        once: true,
      },
    });
  });
}

export function initAnimations() {
  initPreloader();
  initCustomCursor();
  initSmoothScroll();
  initScrollAnimations();
}
