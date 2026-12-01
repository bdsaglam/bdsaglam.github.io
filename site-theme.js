// For the hand-written pages: follow the theme chosen with the Quarto navbar
// switch (its localStorage key), or the system setting when none was chosen.
// Load it in <head>, before the styles, so the page never flashes light.
(() => {
  const system = matchMedia('(prefers-color-scheme: dark)');
  const apply = () => {
    let saved = null;
    try { saved = localStorage.getItem('quarto-color-scheme'); } catch { /* storage blocked: system setting */ }
    const dark = saved === null ? system.matches : saved === 'alternate';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  };
  apply();
  system.addEventListener('change', apply);
  addEventListener('storage', apply);
  addEventListener('pageshow', apply);
})();
