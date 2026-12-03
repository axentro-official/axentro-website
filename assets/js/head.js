/* Runs in <head> before first paint: applies saved theme (and language on dynamic-language pages) to avoid a flash. */
(function () {
  var d = document.documentElement, ls = null;
  try { ls = window.localStorage; } catch (e) {}
  var get = function (k) { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } };
  var dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  d.setAttribute('data-theme', get('theme') || (dark ? 'dark' : 'light'));
  if (location.hash) d.classList.add('ax-hash'); // deep links: render everything so the jump is exact
  if (d.hasAttribute('data-dynamic-lang')) {
    var lang = get('lang') === 'en' ? 'en' : 'ar';
    d.setAttribute('lang', lang);
    d.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
  }
})();
