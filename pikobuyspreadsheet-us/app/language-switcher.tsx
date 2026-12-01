"use client";

import { useEffect, useRef, useState } from 'react';
import { currencies, isLanguage, languages, localeList, prefix, type Language } from './catalog-language';

export function useCurrency() {
  const [value, setValue] = useState('USD');
  useEffect(() => {
    function sync() {
      const saved = localStorage.getItem('pikobuy-currency') || 'USD';
      setValue(currencies.includes(saved) ? saved : 'USD');
    }
    sync();
    window.addEventListener('pikobuy-currency', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('pikobuy-currency', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return value;
}

export default function LanguageSwitcher({ current, label, currencyLabel }: { current: Language; label: string; currencyLabel: string }) {
  const [menu, setMenu] = useState<'language' | 'currency' | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const languageButton = useRef<HTMLButtonElement>(null);
  const currencyButton = useRef<HTMLButtonElement>(null);
  const currency = useCurrency();
  useEffect(() => {
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
  }, [current]);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setMenu(null);
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  function changeLanguage(next: Language) {
    const url = new URL(location.href);
    const segments = url.pathname.split('/').slice(1);
    if (isLanguage(segments[0])) segments.shift();
    const suffix = segments.join('/').replace(/\/+$/, '');
    url.pathname = (prefix(next) + (suffix ? '/' + suffix : '')) || '/';
    location.assign(url.href);
  }
  function changeCurrency(next: string) {
    localStorage.setItem('pikobuy-currency', next);
    window.dispatchEvent(new Event('pikobuy-currency'));
    setMenu(null);
    currencyButton.current?.focus();
  }
  let currencyNames: Intl.DisplayNames | undefined;
  try { currencyNames = new Intl.DisplayNames([current], {type:'currency'}); } catch {}
  return <div ref={root} className="site-preferences" onKeyDown={event => {
    if (event.key === 'Escape' && menu) {
      (menu === 'language' ? languageButton : currencyButton).current?.focus();
      setMenu(null);
    }
  }}>
    <button type="button" ref={languageButton} aria-label={label} aria-expanded={menu === 'language'} aria-controls="language-box" onClick={() => setMenu(menu === 'language' ? null : 'language')}>{current.toUpperCase()} <span aria-hidden="true">⌄</span></button>
    <button type="button" ref={currencyButton} aria-label={currencyLabel} aria-expanded={menu === 'currency'} aria-controls="currency-box" onClick={() => setMenu(menu === 'currency' ? null : 'currency')}>{currency} <span aria-hidden="true">⌄</span></button>
    {menu === 'language' && <div id="language-box" className="preference-grid" role="group" aria-label={label}>
      {localeList.map(code => <button key={code} lang={code} type="button" aria-pressed={code === current} onClick={() => changeLanguage(code)}>{languages[code]}</button>)}
    </div>}
    {menu === 'currency' && <div id="currency-box" className="preference-grid" role="group" aria-label={currencyLabel}>
      {currencies.map(code => <button key={code} type="button" title={currencyNames?.of(code)} aria-pressed={code === currency} onClick={() => changeCurrency(code)}>{code}</button>)}
    </div>}
  </div>;
}
