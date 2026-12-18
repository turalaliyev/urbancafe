import { LANGS, useI18n } from '../../i18n/LanguageContext.jsx';

// EN / AZ / RU pill switch. `className` lets the header and mobile menu place it differently.
export default function LanguageSwitch({ className = '' }) {
  const { lang, setLang, t } = useI18n();

  return (
    <div className={`lang-switch ${className}`} role="radiogroup" aria-label={t('lang_label')}>
      {LANGS.map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            type="button"
            role="radio"
            aria-checked={active}
            title={l.name}
            lang={l.code}
            className={`lang-btn ${active ? 'is-active' : ''}`}
            onClick={() => setLang(l.code)}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}
