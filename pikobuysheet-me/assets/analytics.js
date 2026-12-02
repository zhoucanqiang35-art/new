(() => {
  if (!['pikobuysheet.me', 'www.pikobuysheet.me'].includes(location.hostname)) return;

  const stream = 'G-SD41DSHDH7';
  const url = 'https://www.googletagmanager.com/gtag/js?id=' + stream;
  // Cloudflare Zaraz owns page views when it is present for this domain.
  if (window.zaraz || document.querySelector('script[src*="/cdn-cgi/zaraz/"]')) return;
  if (document.querySelector('script[src="' + url + '"]')) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', stream, {anonymize_ip: true});

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = url;
  document.head.append(tag);
})();
