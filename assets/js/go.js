/* old address -> new address, keeping any ?query and #hash (used by the redirect stubs) */
(function () {
  var to = document.documentElement.getAttribute('data-to');
  if (to) location.replace(to + location.search + location.hash);
})();
