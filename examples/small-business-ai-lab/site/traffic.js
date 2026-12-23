// Count visits to the public lessons only. No form, click or scroll tracking.
(() => {
  const origin = 'https://ai-with-martin.vercel.app';
  if (location.origin !== origin || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  const page = location.pathname;
  if (!/^\/(?:index\.html|(?:bake|change|flowers|coffee|groom|pottery|case|lesson|library|basics)\.html)?$/.test(page)) return;

  // The provider reads document.referrer separately from beforeSend. Skip
  // external referrals carrying a path, credentials or query instead of forwarding them.
  if (document.referrer) {
    const from = new URL(document.referrer);
    if (from.origin !== origin && from.href !== from.origin + '/') return;
  }
  const url = origin + (page === '/index.html' ? '/' : page);
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', event => event.type === 'pageview' ? { type: 'pageview', url } : null);
  const script = document.createElement('script');
  script.src = '/_vercel/insights/script.js';
  document.head.append(script);
})();
