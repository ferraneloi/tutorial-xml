import ca from '../i18n/ca.json';
import es from '../i18n/es.json';

export type Lang = 'ca' | 'es';

const translations: Record<Lang, typeof ca> = { ca, es };

export function getLang(): Lang {
  if (typeof window === 'undefined') return 'ca';
  const stored = localStorage.getItem('xml_lang');
  if (stored === 'ca' || stored === 'es') return stored;
  try {
    const p = JSON.parse(localStorage.getItem('xml_progress') || '{}');
    if (p.lang === 'ca' || p.lang === 'es') return p.lang;
  } catch { /* ignore */ }
  return 'ca';
}

export function setLang(lang: Lang): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('xml_lang', lang);
    try {
      const p = JSON.parse(localStorage.getItem('xml_progress') || '{}');
      p.lang = lang;
      localStorage.setItem('xml_progress', JSON.stringify(p));
    } catch { /* ignore */ }
    document.documentElement.setAttribute('lang', lang);
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  }
}

export function t(lang: Lang, key: string): string {
  const keys = key.split('.');
  let val: unknown = translations[lang];
  for (const k of keys) {
    if (val && typeof val === 'object' && k in (val as Record<string, unknown>)) {
      val = (val as Record<string, unknown>)[k];
    } else {
      val = translations['ca'];
      for (const k2 of keys) {
        if (val && typeof val === 'object' && k2 in (val as Record<string, unknown>)) {
          val = (val as Record<string, unknown>)[k2];
        } else {
          return key;
        }
      }
      break;
    }
  }
  return typeof val === 'string' ? val : key;
}

export function getTranslations(lang: Lang) {
  return translations[lang] || translations.ca;
}
