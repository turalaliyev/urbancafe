import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/LanguageContext.jsx';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <section className="section not-found">
      <div className="container center">
        <p className="script">{t('nf_script')}</p>
        <h1 className="display huge">404</h1>
        <Link className="btn" to="/">{t('nf_back')}</Link>
      </div>
    </section>
  );
}
