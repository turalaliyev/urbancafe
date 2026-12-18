import { useState } from 'react';
import { IMG, brand, locations } from '../data/siteData.js';
import { useI18n } from '../i18n/LanguageContext.jsx';
import PageHero from '../components/ui/PageHero.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';

export default function Contact() {
  const { t, L } = useI18n();
  const [sent, setSent] = useState(false);

  // No backend yet. The form only shows a confirmation until Supabase is connected.
  const onSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <PageHero
        eyebrow={t('con_eyebrow')}
        title={t('con_title')}
        script={t('con_script')}
        image={IMG.terrace}
        alt="Urban Café terrace"
      />

      <section className="section">
        <div className="container split">
          <Reveal>
            <SectionHeading title={t('con_call_title')} />
            <ul className="contact-list">
              {locations.map((l) => (
                <li key={l.id}>
                  <strong>{l.name}</strong>
                  <a href={`tel:${l.phone.replace(/\s/g, '')}`}>{l.displayPhone}</a>
                  <span className="muted">{L(l.address)}</span>
                </li>
              ))}
              <li>
                <strong>{t('con_hours')}</strong>
                <span>{brand.hours}, {t('con_daily').toLowerCase()}</span>
              </li>
              <li>
                <strong>Instagram</strong>
                <a href={brand.instagram} target="_blank" rel="noreferrer">{brand.handle}</a>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionHeading title={t('con_send_title')} script={t('con_send_script')} />
            {sent ? (
              <p className="lead">{t('f_thanks')}</p>
            ) : (
              <form className="form" onSubmit={onSubmit}>
                <label>
                  {t('f_name')}
                  <input required name="name" type="text" placeholder={t('f_name_ph')} />
                </label>
                <label>
                  {t('f_contact')}
                  <input required name="contact" type="text" placeholder={t('f_contact_ph')} />
                </label>
                <label>
                  {t('f_message')}
                  <textarea required name="message" rows={5} placeholder={t('f_message_ph')} />
                </label>
                <button className="btn" type="submit">{t('f_send')}</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
