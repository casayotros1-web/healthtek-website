// Keep identical in both sites. Runs synchronously before the first paint.
(() => {
  const key = 'healthtek.appearance.v1';
  const valid = value => ['light', 'dark', 'system'].includes(value);
  const media = matchMedia('(prefers-color-scheme: dark)');
  const read = (fallback = 'system') => { try { const value = localStorage.getItem(key); return valid(value) ? value : 'system'; } catch { return fallback; } };
  const save = value => { try { localStorage.setItem(key, value); } catch { /* Session-only when storage is unavailable. */ } };
  let preference = read();
  const incoming = new URL(location.href).searchParams.get('appearance');
  if (valid(incoming)) {
    preference = incoming;
    save(preference);
    const clean = new URL(location.href);
    clean.searchParams.delete('appearance');
    try { history.replaceState(history.state, '', clean); } catch { /* Restricted history. */ }
  }
  function links() {
    document.querySelectorAll('a[data-appearance-link]').forEach(link => {
      const url = new URL(link.href, location.href);
      if (url.protocol === 'http:' || url.protocol === 'https:') {
        url.searchParams.set('appearance', preference);
        link.href = url.href;
      }
    });
  }
  function apply() {
    const resolved = preference === 'system' ? (media.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.appearance = preference;
    document.documentElement.style.colorScheme = resolved;
    links();
    document.querySelectorAll('[data-appearance-radio]').forEach(radio => { radio.checked = radio.value === preference; });
    window.dispatchEvent(new Event('appearancechange'));
  }
  window.healthtekAppearance = {
    get: () => preference,
    set: value => { if (valid(value)) { preference = value; save(value); apply(); } }
  };
  apply();
  media.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.storageArea === localStorage && (event.key === key || event.key === null)) { preference = read(preference); apply(); }
  });
  window.addEventListener('pageshow', () => { preference = read(preference); apply(); });
  document.addEventListener('change', event => {
    if (event.target.matches('[data-appearance-radio]')) window.healthtekAppearance.set(event.target.value);
  });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    // React inserts its links after DOMContentLoaded; observe only child insertion.
    new MutationObserver(links).observe(document.body, { childList: true, subtree: true });
  });
})();