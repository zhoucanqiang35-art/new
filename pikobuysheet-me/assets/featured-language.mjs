const labels = {
  en: ['Featured products', 'Pause automatic scrolling', 'Resume automatic scrolling'],
  de: ['Ausgewählte Produkte', 'Automatisches Scrollen pausieren', 'Automatisches Scrollen fortsetzen'],
  fr: ['Produits à découvrir', 'Mettre le défilement automatique en pause', 'Reprendre le défilement automatique'],
  es: ['Productos destacados', 'Pausar el desplazamiento automático', 'Reanudar el desplazamiento automático'],
  it: ['Prodotti in evidenza', 'Metti in pausa lo scorrimento automatico', 'Riprendi lo scorrimento automatico'],
  pt: ['Produtos em destaque', 'Pausar a rolagem automática', 'Retomar a rolagem automática'],
  nl: ['Uitgelichte producten', 'Automatisch scrollen pauzeren', 'Automatisch scrollen hervatten'],
  pl: ['Polecane produkty', 'Wstrzymaj automatyczne przewijanie', 'Wznów automatyczne przewijanie'],
  zh: ['精选商品', '暂停自动滚动', '继续自动滚动'],
  ja: ['おすすめ商品', '自動スクロールを停止', '自動スクロールを再開'],
  ko: ['추천 상품', '자동 스크롤 일시 정지', '자동 스크롤 다시 시작'],
  ar: ['منتجات مختارة', 'إيقاف التمرير التلقائي مؤقتًا', 'استئناف التمرير التلقائي'],
  ru: ['Избранные товары', 'Приостановить автопрокрутку', 'Возобновить автопрокрутку'],
  tr: ['Öne çıkan ürünler', 'Otomatik kaydırmayı duraklat', 'Otomatik kaydırmayı sürdür'],
  sv: ['Utvalda produkter', 'Pausa automatisk rullning', 'Återuppta automatisk rullning'],
  da: ['Udvalgte produkter', 'Sæt automatisk rulning på pause', 'Genoptag automatisk rulning'],
  no: ['Utvalgte produkter', 'Stans automatisk rulling midlertidig', 'Gjenoppta automatisk rulling'],
  fi: ['Poimintoja tuotteista', 'Keskeytä automaattinen vieritys', 'Jatka automaattista vieritystä'],
  cs: ['Vybrané produkty', 'Pozastavit automatické posouvání', 'Pokračovat v automatickém posouvání'],
  ro: ['Produse recomandate', 'Pune derularea automată pe pauză', 'Reia derularea automată'],
  hu: ['Kiemelt termékek', 'Automatikus görgetés szüneteltetése', 'Automatikus görgetés folytatása'],
  el: ['Επιλεγμένα προϊόντα', 'Παύση αυτόματης κύλισης', 'Συνέχιση αυτόματης κύλισης'],
};

export function featuredLabels(language) {
  return labels[language];
}
