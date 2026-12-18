import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { strings } from './strings.js';

export const LANGS = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'az', label: 'AZ', name: 'Azərbaycan' },
  { code: 'ru', label: 'RU', name: 'Русский' },
];

const STORAGE_KEY = 'urbancafe-lang';
const LanguageContext = createContext(null);

// Localised data is stored as { en, az, ru } objects. Strings without a
// translation fall back to English.
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'en' in value) {
    return value[lang] ?? value.en;
  }
  return value;
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && strings[saved]) return saved;
    } catch {
      /* storage unavailable: use default */
    }
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage unavailable: language still applies for this visit */
    }
  }, [lang]);

  const t = useCallback(
    (key, vars) => {
      let text = strings[lang]?.[key] ?? strings.en[key] ?? key;
      if (vars) {
        for (const name of Object.keys(vars)) text = text.replaceAll(`{${name}}`, vars[name]);
      }
      return text;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, L: (v) => pick(v, lang) }), [lang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside LanguageProvider');
  return ctx;
}
