(() => {
  if (!['usfanssss.com', 'www.usfanssss.com'].includes(location.hostname)) return;

  const measurementId = 'G-H4Q0E5YVV3';
  const pageLocation = location.origin + location.pathname;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', measurementId, {page_location: pageLocation});

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(script);
})();
