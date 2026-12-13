/* Free Still Pimpin Book 1 sign-up box.
   Mechanism: Payhip embed button for the existing $0 product 9QzZv. The visitor enters their email in Payhip's
   checkout overlay; Payhip records the claim in the store's Customers list (the one list). Without JS the
   link opens the same Payhip product page. */
(function () {
  var PRODUCT = '9QzZv';
  var BASE = 'https://payhip.com/b/' + PRODUCT;
  function url(where) {
    return BASE + '?utm_source=sumnubooks&utm_medium=site&utm_campaign=still-pimpin&utm_content=email-box-' + where;
  }
  function mount(host) {
    if (!host || host.getAttribute('data-mounted')) return;
    var where = host.getAttribute('data-free-signup') || 'site';
    host.setAttribute('data-mounted', '1');
    host.innerHTML =
      '<p class="free-signup__eyebrow">Free audiobook</p>' +
      '<h2 class="free-signup__title">Get Still Pimpin Book 1 free</h2>' +
      '<p class="free-signup__text">Enter your email and the full audiobook is yours to download, about 10 hours. You will also get news about the Still Pimpin Saga.</p>' +
      '<a class="free-signup__btn payhip-buy-button" data-theme="none" data-product="' + PRODUCT + '" href="' + url(where) + '" target="_blank" rel="noopener">Get Book 1 free</a>' +
      '<p class="free-signup__fine">Free download, no payment needed. Adult fiction, 18+. Unsubscribe anytime.</p>';
    watch(host);
  }
  // Load Payhip's script only when the box is about to be seen (keeps the home page fast).
  function watch(host) {
    if (!('IntersectionObserver' in window)) { loadPayhip(); return; }
    var io = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) { io.disconnect(); loadPayhip(); return; }
      }
    }, { rootMargin: '600px 0px' });
    io.observe(host);
  }
  var loaded = false;
  function loadPayhip() {
    if (loaded) return;
    loaded = true;
    var s = document.createElement('script');
    s.src = 'https://payhip.com/payhip.js';
    s.async = true;
    // payhip.js runs its setup on window load. If it arrives after that, run the setup ourselves.
    s.onload = function () {
      setTimeout(function () {
        if (window.Payhip && !window.PayhipSetupFinished && document.readyState === 'complete') window.Payhip.Setup();
      }, 1500);
    };
    document.head.appendChild(s);
  }
  function init() {
    var hosts = document.querySelectorAll('[data-free-signup]');
    for (var i = 0; i < hosts.length; i++) mount(hosts[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
