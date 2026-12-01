(() => {
  const rail = document.querySelector('[data-product-rail]');
  const section = rail.closest('.home-product-rail');
  const copy = {
    en:['Pause carousel','Play carousel'], de:['Karussell anhalten','Karussell starten'],
    fr:['Mettre en pause','Lancer le carrousel'], es:['Pausar carrusel','Iniciar carrusel'],
    it:['Pausa carosello','Avvia carosello'], pt:['Pausar carrossel','Iniciar carrossel'],
    nl:['Carrousel pauzeren','Carrousel starten'], pl:['Wstrzymaj karuzelę','Uruchom karuzelę'],
    sv:['Pausa karusellen','Starta karusellen'], ru:['Приостановить карусель','Запустить карусель'],
    uk:['Призупинити карусель','Запустити карусель'], tr:['Karuseli duraklat','Karuseli başlat'],
    ar:['أوقف العرض مؤقتًا','شغّل العرض'], he:['השהיית הקרוסלה','הפעלת הקרוסלה'],
    ja:['スライドを一時停止','スライドを再生'], ko:['자동 슬라이드 일시정지','자동 슬라이드 재생'],
    vi:['Tạm dừng cuộn','Chạy trình chiếu'], th:['พักการเลื่อน','เริ่มการเลื่อน'],
    id:['Jeda karusel','Putar karusel'], ms:['Jeda karusel','Mainkan karusel'],
    hi:['कैरोसेल रोकें','कैरोसेल चलाएँ'], 'zh-cn':['暂停自动轮播','开启自动轮播'],
  }[document.documentElement.lang.toLowerCase()];
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'rail-control';
  section.querySelector('.rail-head').append(button);
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !motion.matches;
  let inView = false;
  let timer;
  let resumeAfter = 0;

  function advance() {
    if (document.hidden || rail.matches(':hover, :focus-within') || Date.now() < resumeAfter) return;
    const max = rail.scrollWidth - rail.clientWidth;
    if (max < 2) return;
    const [first, second] = rail.children;
    const step = Math.abs(second.offsetLeft - first.offsetLeft);
    const multiplier = getComputedStyle(rail).direction === 'rtl' ? -1 : 1;
    const position = Math.abs(rail.scrollLeft);
    rail.scrollTo({left: position >= max - 3 ? 0 : Math.min(max, position + step) * multiplier,
      behavior: motion.matches ? 'instant' : 'smooth'});
  }

  function sync() {
    clearInterval(timer);
    button.textContent = copy[playing ? 0 : 1];
    if (playing && inView) timer = setInterval(advance, 3000);
  }

  button.addEventListener('click', () => { playing = !playing; sync(); });
  for (const type of ['pointerdown', 'wheel', 'keydown']) {
    rail.addEventListener(type, () => { resumeAfter = Date.now() + 5000; }, {passive: true});
  }
  motion.addEventListener('change', () => { playing = !motion.matches; sync(); });
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; sync(); }).observe(rail);
  sync();
})();
