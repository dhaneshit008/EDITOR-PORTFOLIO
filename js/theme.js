/**
 * LIGHT / DARK THEME CONTROLLER
 * Syncs <html data-theme="...">, localStorage persistence, button labels,
 * and notifies Chart.js visualizations via a custom 'themechange' event.
 */

const THEME_STORAGE_KEY = 'portfolio-theme';

export function getCurrentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function updateThemeLabels(theme) {
  const textTargets = document.querySelectorAll('.theme-toggle-text');
  textTargets.forEach((el) => {
    el.textContent = theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme';
  });

  const triggers = document.querySelectorAll('.theme-toggle-trigger');
  triggers.forEach((btn) => {
    btn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  });
}

export function applyTheme(theme) {
  const normalized = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', normalized);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
  updateThemeLabels(normalized);
  window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: normalized } }));
}

export function initTheme() {
  const initial = getCurrentTheme();
  updateThemeLabels(initial);

  const triggers = document.querySelectorAll('.theme-toggle-trigger');
  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  });
}
