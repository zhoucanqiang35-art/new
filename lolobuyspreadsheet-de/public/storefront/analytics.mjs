const productionHosts = new Set(['lolobuyspreadsheet.de', 'www.lolobuyspreadsheet.de']);
const measurementId = 'G-38CLMHHS35';

if (productionHosts.has(location.hostname)) {
  window.dataLayer ??= [];
  window.gtag ??= function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  window.gtag('config', measurementId, { allow_google_signals: false });

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);
}
