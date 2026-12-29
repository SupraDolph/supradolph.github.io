(() => {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-color-scheme: dark)');

  if (root.hasAttribute('mode')) return;

  try {
    const saved = sessionStorage.getItem('mode');
    if (saved === 'dark' || saved === 'light') root.setAttribute('mode', saved);
  } catch {
    // The theme can still be changed when browser storage is disabled.
  }

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const isDark = () => (root.getAttribute('mode') || (preference.matches ? 'dark' : 'light')) === 'dark';
    const updateButton = () => toggle.setAttribute('aria-pressed', String(isDark()));

    toggle.addEventListener('click', () => {
      const mode = isDark() ? 'light' : 'dark';
      root.setAttribute('mode', mode);
      try {
        sessionStorage.setItem('mode', mode);
      } catch {
        // The current page still reflects the chosen theme.
      }
      updateButton();
    });

    preference.addEventListener('change', updateButton);
    updateButton();
  });
})();
