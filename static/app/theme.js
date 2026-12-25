// Loaded before the first paint so the page never flashes the wrong theme.
(() => {
  let theme;
  try { theme = JSON.parse(localStorage.getItem('fetena.v1')).prefs.theme; } catch { /* first visit */ }
  if (theme !== 'dark' && theme !== 'light') theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
})();
