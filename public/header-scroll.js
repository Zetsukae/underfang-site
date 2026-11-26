const navigationPreferenceKey = 'underfang-navigation-auto-hide';
const navigationPreference = localStorage.getItem(navigationPreferenceKey);
const navigationAutoHideEnabled = navigationPreference !== 'false';
const root = document.documentElement;

function updateNavigationPreference(enabled) {
  root.toggleAttribute('data-nav-animation-disabled', !enabled);
  if (!enabled) root.removeAttribute('data-nav-hidden');

  document.querySelectorAll('[data-navigation-toggle]').forEach((button) => {
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute(
      'aria-label',
      enabled ? 'Disable sidebar auto-hide' : 'Enable sidebar auto-hide',
    );
    button.title = enabled ? 'Disable sidebar auto-hide' : 'Enable sidebar auto-hide';
  });
}

function createNavigationToggle() {
  const button = document.createElement('button');
  button.className = 'sl-flex';
  button.dataset.navigationToggle = '';
  button.type = 'button';
  button.innerHTML = `
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"></path>
      <circle cx="12" cy="12" r="3"></circle>
      <path class="navigation-auto-hide-slash" d="m4 20 16-16"></path>
    </svg>
  `;
  button.addEventListener('click', () => {
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    localStorage.setItem(navigationPreferenceKey, String(enabled));
    updateNavigationPreference(enabled);
  });
  return button;
}

function initializeNavigationToggles() {
  document.querySelectorAll('starlight-vintage-theme-select').forEach((themeControl) => {
    if (themeControl.parentElement?.querySelector('[data-navigation-toggle]')) return;
    themeControl.insertAdjacentElement('afterend', createNavigationToggle());
  });
}

initializeNavigationToggles();
updateNavigationPreference(navigationAutoHideEnabled);

function initializeNavigationScroll() {
  if (!root.hasAttribute('data-has-toc')) return;

  const scrollThreshold = 8;
  let lastScrollY = window.scrollY;

  window.addEventListener(
    'scroll',
    () => {
      const currentScrollY = Math.max(0, window.scrollY);

      if (root.hasAttribute('data-nav-animation-disabled')) {
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY === 0) {
        root.removeAttribute('data-nav-hidden');
        lastScrollY = currentScrollY;
        return;
      }

      const scrollDelta = currentScrollY - lastScrollY;
      if (Math.abs(scrollDelta) < scrollThreshold) return;

      root.toggleAttribute('data-nav-hidden', scrollDelta > 0);
      lastScrollY = currentScrollY;
    },
    { passive: true },
  );
}

initializeNavigationScroll();